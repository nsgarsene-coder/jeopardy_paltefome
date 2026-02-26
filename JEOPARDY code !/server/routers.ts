import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { getDb } from "./db";
import { events, players, questions, gameState } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  events: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return await db.select().from(events).orderBy(events.dayNumber);
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const result = await db.select().from(events).where(eq(events.id, input.id)).limit(1);
        return result[0] || null;
      }),

    create: protectedProcedure
      .input(z.object({
        dayNumber: z.number(),
        title: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const result = await db.insert(events).values(input);
        return { id: 1 };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "in_progress", "completed"]),
        currentRound: z.enum(["round1", "round2", "final"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        await db.update(events).set(updateData).where(eq(events.id, id));
        return { success: true };
      }),
  }),

  players: router({
    list: publicProcedure
      .input(z.object({ eventId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        return await db.select().from(players).where(eq(players.eventId, input.eventId)).orderBy(players.position);
      }),

    create: protectedProcedure
      .input(z.object({
        eventId: z.number(),
        name: z.string(),
        position: z.number(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const result = await db.insert(players).values(input);
        return { id: 1 };
      }),

    updateScore: protectedProcedure
      .input(z.object({
        id: z.number(),
        score: z.number(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.update(players).set({ score: input.score }).where(eq(players.id, input.id));
        return { success: true };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.delete(players).where(eq(players.id, input.id));
        return { success: true };
      }),
  }),

  questions: router({
    list: publicProcedure
      .input(z.object({
        eventId: z.number(),
        round: z.enum(["round1", "round2", "final"]).optional(),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        
        if (input.round) {
          return await db.select().from(questions)
            .where(and(eq(questions.eventId, input.eventId), eq(questions.round, input.round)));
        }
        
        return await db.select().from(questions).where(eq(questions.eventId, input.eventId));
      }),

    create: protectedProcedure
      .input(z.object({
        eventId: z.number(),
        round: z.enum(["round1", "round2", "final"]),
        category: z.string(),
        value: z.number(),
        question: z.string(),
        answer: z.string(),
        isDailyDouble: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const result = await db.insert(questions).values(input);
        return { id: 1 };
      }),

    markAnswered: protectedProcedure
      .input(z.object({
        id: z.number(),
        answeredBy: z.number(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.update(questions).set({
          isAnswered: true,
          answeredBy: input.answeredBy,
        }).where(eq(questions.id, input.id));
        return { success: true };
      }),
  }),

  gameState: router({
    get: publicProcedure
      .input(z.object({ eventId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const result = await db.select().from(gameState).where(eq(gameState.eventId, input.eventId)).limit(1);
        return result[0] || null;
      }),

    update: protectedProcedure
      .input(z.object({
        eventId: z.number(),
        currentQuestionId: z.number().optional(),
        isQuestionRevealed: z.boolean().optional(),
        isAnswerRevealed: z.boolean().optional(),
        timerActive: z.boolean().optional(),
        timerRemaining: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const { eventId, ...updateData } = input;
        const existing = await db.select().from(gameState).where(eq(gameState.eventId, eventId)).limit(1);
        
        if (existing.length === 0) {
          await db.insert(gameState).values({ eventId, ...updateData });
        } else {
          await db.update(gameState).set(updateData).where(eq(gameState.eventId, eventId));
        }
        
        return { success: true };
      }),

    reset: protectedProcedure
      .input(z.object({ eventId: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.update(gameState).set({
          currentQuestionId: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
          timerActive: false,
          timerRemaining: 10,
        }).where(eq(gameState.eventId, input.eventId));
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
