import fs from 'fs';
import { drizzle } from 'drizzle-orm/mysql2';
import { questions, events } from '../drizzle/schema.js';

const db = drizzle(process.env.DATABASE_URL);

// Lire le fichier des questions
const content = fs.readFileSync('/home/ubuntu/Jeopardy_244_Questions_Final.md', 'utf-8');

// Parser le contenu
const lines = content.split('\n');
const questionsData = [];

let currentDay = null;
let currentRound = null;
let currentCategory = null;
let currentValue = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  // Détecter le jour
  if (line.match(/^## JOUR (\d+)/)) {
    currentDay = parseInt(line.match(/^## JOUR (\d+)/)[1]);
    continue;
  }
  
  // Détecter la manche
  if (line.includes('Manche 1')) {
    currentRound = 'round1';
    continue;
  } else if (line.includes('Manche 2')) {
    currentRound = 'round2';
    continue;
  } else if (line.includes('Final Jeopardy')) {
    currentRound = 'final';
    continue;
  }
  
  // Détecter la catégorie
  if (line.match(/^#### Thème : (.+)/)) {
    currentCategory = line.match(/^#### Thème : (.+)/)[1];
    continue;
  }
  
  // Détecter une question
  if (line.match(/^\d+\.\s+\*\*(\d+)\s+\$\s+:\*\*\s+(.+)/)) {
    const match = line.match(/^\d+\.\s+\*\*(\d+)\s+\$\s+:\*\*\s+(.+)/);
    currentValue = parseInt(match[1]);
    const questionText = match[2];
    
    // Lire la ligne suivante pour la réponse
    const nextLine = lines[i + 1]?.trim();
    if (nextLine && nextLine.match(/^-\s+\*\*Réponse\s+:\*\*\s+(.+)/)) {
      const answer = nextLine.match(/^-\s+\*\*Réponse\s+:\*\*\s+(.+)/)[1];
      
      questionsData.push({
        day: currentDay,
        round: currentRound,
        category: currentCategory,
        value: currentValue,
        question: questionText,
        answer: answer,
      });
    }
  }
}

console.log(`Parsed ${questionsData.length} questions`);

// Insérer dans la base de données
try {
  // Supprimer les anciennes données
  await db.delete(questions);
  await db.delete(events);
  
  // Créer les 4 événements
  const eventIds = {};
  for (let day = 1; day <= 4; day++) {
    const result = await db.insert(events).values({
      dayNumber: day,
      title: `Jour ${day}`,
    });
    eventIds[day] = result[0].insertId;
  }
  
  console.log('Created 4 events');
  
  // Insérer les questions
  for (const q of questionsData) {
    await db.insert(questions).values({
      eventId: eventIds[q.day],
      round: q.round,
      category: q.category,
      value: q.value,
      question: q.question,
      answer: q.answer,
    });
  }
  
  console.log(`Successfully imported ${questionsData.length} questions into database`);
} catch (error) {
  console.error('Error importing questions:', error);
  process.exit(1);
}

process.exit(0);
