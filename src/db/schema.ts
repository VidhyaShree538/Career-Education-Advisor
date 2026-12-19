import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp, jsonb } from 'drizzle-orm/pg-core';

// 1. Users table (linked to Firebase Auth UID)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  displayName: text('display_name'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// 2. Student & Career Profiles
export const profiles = pgTable('profiles', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  userType: text('user_type').notNull(), // 'school_student' | 'college_student' | 'professional'
  name: text('name'),
  stream: text('stream'), // e.g. 'Science (PCM)', 'Commerce with Math'
  educationLevel: text('education_level'),
  currentRole: text('current_role'),
  skills: jsonb('skills').$type<string[]>().default([]),
  interests: jsonb('interests').$type<string[]>().default([]),
  budget: text('budget'),
  location: text('location'),
  timeline: text('timeline'),
  workMode: text('work_mode'),
  riasecScores: jsonb('riasec_scores').$type<Record<string, number>>(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// 3. Saved Degrees and Branches (for School / College students)
export const savedDegrees = pgTable('saved_degrees', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  degreeId: text('degree_id').notNull(),
  degreeTitle: text('degree_title').notNull(),
  branchName: text('branch_name'),
  notes: text('notes'),
  savedAt: timestamp('saved_at').defaultNow(),
});

// 4. Saved Careers (for College / Professionals)
export const savedCareers = pgTable('saved_careers', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  careerId: text('career_id').notNull(),
  careerTitle: text('career_title').notNull(),
  matchScore: integer('match_score'),
  notes: text('notes'),
  savedAt: timestamp('saved_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
  savedDegrees: many(savedDegrees),
  savedCareers: many(savedCareers),
}));

export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));

export const savedDegreesRelations = relations(savedDegrees, ({ one }) => ({
  user: one(users, {
    fields: [savedDegrees.userId],
    references: [users.id],
  }),
}));

export const savedCareersRelations = relations(savedCareers, ({ one }) => ({
  user: one(users, {
    fields: [savedCareers.userId],
    references: [users.id],
  }),
}));
