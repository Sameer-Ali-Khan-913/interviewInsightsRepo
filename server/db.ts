import fs from 'fs';
import path from 'path';
import { InterviewExperience, User } from '../src/types';
import { SEED_EXPERIENCES, SEED_USERS } from '../src/data/seedData';

const DB_FILE = path.join(process.cwd(), 'data_store.json');

interface DbSchema {
  users: User[];
  experiences: InterviewExperience[];
}

function loadDb(): DbSchema {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.experiences) && Array.isArray(data.users)) {
        // If data in store is smaller than current seed data, sync seed experiences into it
        if (data.experiences.length < SEED_EXPERIENCES.length) {
          const existingIds = new Set(data.experiences.map((e: InterviewExperience) => e.id));
          for (const seedExp of SEED_EXPERIENCES) {
            if (!existingIds.has(seedExp.id)) {
              data.experiences.push(seedExp);
            }
          }
          saveDb(data);
        }
        return data;
      }
    }
  } catch (err) {
    console.error('Error loading DB file, re-initializing with seed data:', err);
  }

  // Fallback to seed data
  const initialDb: DbSchema = {
    users: [...SEED_USERS],
    experiences: [...SEED_EXPERIENCES]
  };
  saveDb(initialDb);
  return initialDb;
}

function saveDb(db: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving DB file:', err);
  }
}

export const db = {
  getUsers: (): User[] => {
    return loadDb().users;
  },

  addUser: (user: User): User => {
    const current = loadDb();
    current.users.push(user);
    saveDb(current);
    return user;
  },

  getExperiences: (): InterviewExperience[] => {
    return loadDb().experiences;
  },

  getExperienceById: (id: string): InterviewExperience | undefined => {
    return loadDb().experiences.find((exp) => exp.id === id);
  },

  addExperience: (exp: InterviewExperience): InterviewExperience => {
    const current = loadDb();
    current.experiences.unshift(exp);
    saveDb(current);
    return exp;
  },

  incrementHelpful: (id: string): InterviewExperience | null => {
    const current = loadDb();
    const item = current.experiences.find((e) => e.id === id);
    if (item) {
      item.helpfulCount = (item.helpfulCount || 0) + 1;
      saveDb(current);
      return item;
    }
    return null;
  }
};
