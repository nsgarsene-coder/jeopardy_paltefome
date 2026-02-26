import { drizzle } from 'drizzle-orm/mysql2';
import { questions, events } from '../drizzle/schema.js';
import { eq, and } from 'drizzle-orm';

const db = drizzle(process.env.DATABASE_URL);

async function addDailyDoubles() {
  try {
    // Récupérer tous les événements
    const allEvents = await db.select().from(events);
    
    for (const event of allEvents) {
      console.log(`\nTraitement de l'événement: Jour ${event.dayNumber}`);
      
      // Manche 1 : 1 Daily Double
      const round1Questions = await db.select()
        .from(questions)
        .where(and(
          eq(questions.eventId, event.id),
          eq(questions.round, 'round1')
        ));
      
      if (round1Questions.length > 0) {
        // Choisir une question aléatoire (pas dans la première ligne - valeur 200)
        const eligibleQuestions = round1Questions.filter(q => q.value !== 200);
        if (eligibleQuestions.length > 0) {
          const randomIndex = Math.floor(Math.random() * eligibleQuestions.length);
          const ddQuestion = eligibleQuestions[randomIndex];
          
          await db.update(questions)
            .set({ isDailyDouble: true })
            .where(eq(questions.id, ddQuestion.id));
          
          console.log(`  - Manche 1: Daily Double ajouté (${ddQuestion.category}, ${ddQuestion.value}€)`);
        }
      }
      
      // Manche 2 : 2 Daily Doubles
      const round2Questions = await db.select()
        .from(questions)
        .where(and(
          eq(questions.eventId, event.id),
          eq(questions.round, 'round2')
        ));
      
      if (round2Questions.length > 0) {
        // Choisir 2 questions aléatoires (pas dans la première ligne - valeur 400)
        const eligibleQuestions = round2Questions.filter(q => q.value !== 400);
        if (eligibleQuestions.length >= 2) {
          // Mélanger et prendre les 2 premières
          const shuffled = [...eligibleQuestions].sort(() => Math.random() - 0.5);
          const dd1 = shuffled[0];
          const dd2 = shuffled[1];
          
          await db.update(questions)
            .set({ isDailyDouble: true })
            .where(eq(questions.id, dd1.id));
          
          await db.update(questions)
            .set({ isDailyDouble: true })
            .where(eq(questions.id, dd2.id));
          
          console.log(`  - Manche 2: Daily Double 1 ajouté (${dd1.category}, ${dd1.value}€)`);
          console.log(`  - Manche 2: Daily Double 2 ajouté (${dd2.category}, ${dd2.value}€)`);
        }
      }
    }
    
    console.log('\n✅ Daily Doubles ajoutés avec succès pour tous les événements');
  } catch (error) {
    console.error('❌ Erreur lors de l\'ajout des Daily Doubles:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

addDailyDoubles();
