import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Events table - represents each day of the Jeopardy competition (Day 1, 2, 3, 4)
 */
export const events = mysqlTable("events", {
  id: int("id").autoincrement().primaryKey(),
  dayNumber: int("dayNumber").notNull(), // 1, 2, 3, or 4
  title: varchar("title", { length: 255 }).notNull(),
  status: mysqlEnum("status", ["pending", "in_progress", "completed"]).default("pending").notNull(),
  currentRound: mysqlEnum("currentRound", ["round1", "round2", "final"]).default("round1"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

/**
 * Players table - stores the 3 players for each event
 */
export const players = mysqlTable("players", {
  id: int("id").autoincrement().primaryKey(),
  eventId: int("eventId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  score: int("score").default(0).notNull(),
  position: int("position").notNull(), // 1, 2, or 3
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Player = typeof players.$inferSelect;
export type InsertPlayer = typeof players.$inferInsert;

/**
 * Questions table - stores all 244 questions for the 4 events
 */
export const questions = mysqlTable("questions", {
  id: int("id").autoincrement().primaryKey(),
  eventId: int("eventId").notNull(), // Which event (day) this question belongs to
  round: mysqlEnum("round", ["round1", "round2", "final"]).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  value: int("value").notNull(), // 200, 400, 600, 800, 1000 for round1; 400, 800, 1200, 1600, 2000 for round2
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  isDailyDouble: boolean("isDailyDouble").default(false).notNull(),
  isAnswered: boolean("isAnswered").default(false).notNull(),
  answeredBy: int("answeredBy"), // player ID who answered
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = typeof questions.$inferInsert;

/**
 * Game State table - tracks the current state of each event
 */
export const gameState = mysqlTable("gameState", {
  id: int("id").autoincrement().primaryKey(),
  eventId: int("eventId").notNull().unique(),
  currentQuestionId: int("currentQuestionId"),
  isQuestionRevealed: boolean("isQuestionRevealed").default(false).notNull(),
  isAnswerRevealed: boolean("isAnswerRevealed").default(false).notNull(),
  timerActive: boolean("timerActive").default(false).notNull(),
  timerRemaining: int("timerRemaining").default(10).notNull(), // seconds
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GameState = typeof gameState.$inferSelect;
export type InsertGameState = typeof gameState.$inferInsert;
