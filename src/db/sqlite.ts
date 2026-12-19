import { createClient, type Client } from '@libsql/client';
import path from 'path';
import type { UserProfile } from '../types.ts';
import { purgeDefaultUsersFromCsv } from './datasetCsv.ts';

// SQLite database file path: database.db in project root
const dbPath = path.resolve(process.cwd(), 'database.db');
let client: Client | null = null;

export function getSQLiteClient(): Client {
  if (!client) {
    client = createClient({
      url: `file:${dbPath}`,
    });
    console.log(`[SQLite] Connected to local SQLite database at: ${dbPath}`);
  }
  return client;
}

// Resolve user ID whether client passed integer ID, uid string, email, or display_name
export async function resolveSQLiteUserId(identifier: string | number | undefined | null): Promise<number> {
  if (!identifier) return 1;
  const db = getSQLiteClient();
  const idStr = String(identifier).trim();

  // 1. If purely numeric, check if user exists by integer id
  if (/^\d+$/.test(idStr)) {
    const num = parseInt(idStr, 10);
    const res = await db.execute({
      sql: 'SELECT id FROM users WHERE id = ? LIMIT 1',
      args: [num],
    });
    if (res.rows.length > 0) {
      return num;
    }
  }

  // 2. Check if user exists by uid
  const byUid = await db.execute({
    sql: 'SELECT id FROM users WHERE uid = ? LIMIT 1',
    args: [idStr],
  });
  if (byUid.rows.length > 0) {
    return Number(byUid.rows[0].id);
  }

  // 3. Check if user exists by email or display_name
  const byEmail = await db.execute({
    sql: 'SELECT id FROM users WHERE LOWER(email) = ? OR LOWER(display_name) = ? LIMIT 1',
    args: [idStr.toLowerCase(), idStr.toLowerCase()],
  });
  if (byEmail.rows.length > 0) {
    return Number(byEmail.rows[0].id);
  }

  // 4. Auto-create user record so customer details are never lost
  const uid = idStr.startsWith('usr_') ? idStr : `usr_${idStr}`;
  const cleanEmail = idStr.includes('@') ? idStr.toLowerCase() : `${idStr.toLowerCase()}@user.local`;
  const displayName = idStr.includes('@') ? idStr.split('@')[0] : idStr;

  const insert = await db.execute({
    sql: 'INSERT INTO users (uid, email, display_name) VALUES (?, ?, ?)',
    args: [uid, cleanEmail, displayName],
  });

  const newId = Number(insert.lastInsertRowid);
  await db.execute({
    sql: `INSERT INTO profiles (
      user_id, user_type, name, age, stream, education_level,
      skills, interests, budget, location, timeline, work_mode, riasec_scores
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      newId,
      'school_student',
      displayName,
      17,
      'Science (PCM)',
      'High School (11th/12th)',
      JSON.stringify([]),
      JSON.stringify([]),
      'Medium',
      'Remote / Hybrid',
      '1 year',
      'Hybrid',
      JSON.stringify({ R: 5, I: 6, A: 5, S: 5, E: 5, C: 5 }),
    ],
  });

  console.log(`[SQLite] Auto-created user record (ID: ${newId}, UID: ${uid}, Email: ${cleanEmail}) in database.db`);
  return newId;
}

// Initialize tables in database.db
export async function initializeSQLiteDatabase(): Promise<void> {
  const db = getSQLiteClient();

  // Enable foreign keys
  await db.execute('PRAGMA foreign_keys = ON;');

  // 1. Users table (supports both email/password signup/login and OAuth)
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uid TEXT UNIQUE NOT NULL,
      email TEXT NOT NULL,
      password_hash TEXT,
      display_name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 2. Profiles table
  await db.execute(`
    CREATE TABLE IF NOT EXISTS profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      user_type TEXT NOT NULL DEFAULT 'school_student',
      name TEXT,
      age INTEGER,
      stream TEXT,
      education_level TEXT,
      current_role TEXT,
      skills TEXT DEFAULT '[]',
      interests TEXT DEFAULT '[]',
      budget TEXT,
      location TEXT,
      timeline TEXT,
      work_mode TEXT,
      riasec_scores TEXT DEFAULT '{}',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // Safely ensure 'age' column exists in profiles table for migrations
  try {
    await db.execute('ALTER TABLE profiles ADD COLUMN age INTEGER;');
  } catch {
    // Column already exists
  }

  // 3. Saved Degrees table
  await db.execute(`
    CREATE TABLE IF NOT EXISTS saved_degrees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      degree_id TEXT NOT NULL,
      degree_title TEXT NOT NULL,
      branch_name TEXT,
      notes TEXT,
      saved_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // 4. Saved Careers table
  await db.execute(`
    CREATE TABLE IF NOT EXISTS saved_careers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      career_id TEXT NOT NULL,
      career_title TEXT NOT NULL,
      match_score INTEGER,
      notes TEXT,
      saved_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  console.log('[SQLite] database.db tables verified / initialized successfully.');
  await purgeDefaultUsersFromDatabase();
}

// User Signup in SQLite
export async function signupUserInSQLite(
  email: string, 
  passwordHash: string, 
  name: string, 
  userType: string = 'school_student',
  stream?: string,
  educationLevel?: string,
  age?: number
) {
  const db = getSQLiteClient();
  const cleanEmail = email.toLowerCase().trim();
  const cleanName = name.trim();
  
  // Check if user already exists
  const existing = await db.execute({
    sql: 'SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1',
    args: [cleanEmail],
  });

  if (existing.rows.length > 0) {
    throw new Error('An account with this email address already exists. Please log in.');
  }

  const uid = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const userResult = await db.execute({
    sql: 'INSERT INTO users (uid, email, password_hash, display_name) VALUES (?, ?, ?, ?)',
    args: [uid, cleanEmail, passwordHash || null, cleanName],
  });

  const userId = Number(userResult.lastInsertRowid);
  const targetStream = stream || (userType === 'school_student' ? 'Science (PCM)' : null);
  const targetEducation = educationLevel || (userType === 'school_student' ? 'High School (11th/12th)' : "Bachelor's Degree");
  const targetAge = age || (userType === 'school_student' ? 17 : (userType === 'college_student' ? 20 : 26));

  // Create initial customer profile in profiles table
  await db.execute({
    sql: `INSERT INTO profiles (
      user_id, user_type, name, age, stream, education_level,
      skills, interests, budget, location, timeline, work_mode, riasec_scores
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      userId,
      userType,
      cleanName,
      targetAge,
      targetStream,
      targetEducation,
      JSON.stringify([]),
      JSON.stringify([]),
      'Medium',
      'Remote / Hybrid',
      '1 year',
      'Hybrid',
      JSON.stringify({ R: 5, I: 6, A: 5, S: 5, E: 5, C: 5 }),
    ],
  });

  console.log(`[SQLite] Customer registered in database.db: ${cleanName} (${cleanEmail}, Age: ${targetAge}) -> User ID: ${userId}`);

  return {
    id: userId,
    uid,
    email: cleanEmail,
    display_name: cleanName,
  };
}

// User Login in SQLite
export async function loginUserInSQLite(identifier: string, passwordAttempt?: string) {
  const db = getSQLiteClient();
  const cleanId = identifier.trim().toLowerCase();

  // Find user by email or display_name
  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE LOWER(email) = ? OR LOWER(display_name) = ? LIMIT 1',
    args: [cleanId, cleanId],
  });

  if (result.rows.length === 0) {
    throw new Error(`No registered customer account found for "${identifier.trim()}". Please sign up to create your account.`);
  }

  const userRow = result.rows[0];
  const userId = Number(userRow.id);

  // If password was provided and user has a password, verify (or accept in dev)
  if (userRow.password_hash && passwordAttempt && userRow.password_hash !== passwordAttempt) {
    throw new Error('Incorrect password. Please verify your credentials.');
  }

  const profile = await getSQLiteProfileByUserId(userId);
  return {
    user: {
      id: userId,
      uid: String(userRow.uid),
      email: String(userRow.email),
      display_name: userRow.display_name ? String(userRow.display_name) : null,
    },
    profile,
  };
}

// Get or Create User for Google/OAuth
export async function getOrCreateSQLiteUser(uid: string, email: string, displayName?: string) {
  const db = getSQLiteClient();
  const cleanEmail = email.toLowerCase().trim();

  const existing = await db.execute({
    sql: 'SELECT * FROM users WHERE uid = ? OR email = ? LIMIT 1',
    args: [uid, cleanEmail],
  });

  if (existing.rows.length > 0) {
    const row = existing.rows[0];
    const userId = Number(row.id);
    if (displayName && !row.display_name) {
      await db.execute({
        sql: 'UPDATE users SET display_name = ? WHERE id = ?',
        args: [displayName, userId],
      });
    }
    return {
      id: userId,
      uid: String(row.uid),
      email: String(row.email),
      display_name: row.display_name ? String(row.display_name) : displayName || null,
    };
  }

  const insertResult = await db.execute({
    sql: 'INSERT INTO users (uid, email, display_name) VALUES (?, ?, ?)',
    args: [uid, cleanEmail, displayName || null],
  });

  const newId = Number(insertResult.lastInsertRowid);
  return {
    id: newId,
    uid,
    email: cleanEmail,
    display_name: displayName || null,
  };
}

// Get profile by User ID from SQLite
export async function getSQLiteProfileByUserId(userId: number) {
  const db = getSQLiteClient();
  const res = await db.execute({
    sql: 'SELECT * FROM profiles WHERE user_id = ? LIMIT 1',
    args: [userId],
  });

  if (res.rows.length > 0) {
    const row = res.rows[0];
    return {
      id: Number(row.id),
      userId: Number(row.user_id),
      userType: String(row.user_type || 'school_student'),
      name: row.name ? String(row.name) : undefined,
      age: row.age !== undefined && row.age !== null ? Number(row.age) : undefined,
      stream: row.stream ? String(row.stream) : undefined,
      educationLevel: row.education_level ? String(row.education_level) : undefined,
      currentRole: row.current_role ? String(row.current_role) : null,
      skills: typeof row.skills === 'string' ? JSON.parse(row.skills) : [],
      interests: typeof row.interests === 'string' ? JSON.parse(row.interests) : [],
      budget: row.budget ? String(row.budget) : 'Medium',
      location: row.location ? String(row.location) : 'Remote / Hybrid',
      timeline: row.timeline ? String(row.timeline) : '1 year',
      workMode: row.work_mode ? String(row.work_mode) : 'Hybrid',
      riasecScores: typeof row.riasec_scores === 'string' ? JSON.parse(row.riasec_scores) : {},
      updatedAt: row.updated_at,
    };
  }
  return null;
}

// Upsert profile in SQLite (preserves existing skills/interests on partial updates)
export async function upsertSQLiteProfile(userId: number, profileData: Partial<UserProfile>) {
  const db = getSQLiteClient();
  const existing = await getSQLiteProfileByUserId(userId);

  // Sync users table display_name if name is updated
  if (profileData.name) {
    await db.execute({
      sql: 'UPDATE users SET display_name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      args: [profileData.name.trim(), userId],
    });
  }

  // Preserve existing skills and interests if partial update omits them
  const skillsJson = profileData.skills !== undefined
    ? JSON.stringify(profileData.skills)
    : (existing ? JSON.stringify(existing.skills || []) : '[]');

  const interestsJson = profileData.interests !== undefined
    ? JSON.stringify(profileData.interests)
    : (existing ? JSON.stringify(existing.interests || []) : '[]');

  const riasecJson = profileData.riasec_scores !== undefined
    ? JSON.stringify(profileData.riasec_scores)
    : (existing ? JSON.stringify(existing.riasecScores || {}) : '{}');

  const targetBudget = (profileData as any).budget ?? profileData.constraints?.budget ?? existing?.budget ?? 'Medium';
  const targetLocation = (profileData as any).location ?? profileData.constraints?.location ?? existing?.location ?? 'Remote / Hybrid';
  const targetTimeline = (profileData as any).timeline ?? profileData.constraints?.timeline ?? existing?.timeline ?? '1 year';
  const targetWorkMode = (profileData as any).workMode ?? (profileData as any).work_mode ?? profileData.constraints?.work_mode_preference ?? existing?.workMode ?? 'Hybrid';
  const targetAge = profileData.age ?? existing?.age ?? (profileData.user_type === 'school_student' ? 17 : 21);

  if (existing) {
    await db.execute({
      sql: `UPDATE profiles SET
        user_type = ?,
        name = ?,
        age = ?,
        stream = ?,
        education_level = ?,
        current_role = ?,
        skills = ?,
        interests = ?,
        budget = ?,
        location = ?,
        timeline = ?,
        work_mode = ?,
        riasec_scores = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?`,
      args: [
        profileData.user_type || existing.userType,
        profileData.name ?? existing.name ?? null,
        targetAge,
        profileData.stream ?? existing.stream ?? null,
        profileData.education_level ?? existing.educationLevel ?? null,
        profileData.current_role ?? existing.currentRole ?? null,
        skillsJson,
        interestsJson,
        targetBudget,
        targetLocation,
        targetTimeline,
        targetWorkMode,
        riasecJson,
        userId,
      ],
    });
  } else {
    await db.execute({
      sql: `INSERT INTO profiles (
        user_id, user_type, name, age, stream, education_level, current_role,
        skills, interests, budget, location, timeline, work_mode, riasec_scores
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        userId,
        profileData.user_type || 'school_student',
        profileData.name || null,
        targetAge,
        profileData.stream || null,
        profileData.education_level || null,
        profileData.current_role || null,
        skillsJson,
        interestsJson,
        targetBudget,
        targetLocation,
        targetTimeline,
        targetWorkMode,
        riasecJson,
      ],
    });
  }

  return await getSQLiteProfileByUserId(userId);
}

// Get saved degrees from SQLite
export async function getSQLiteSavedDegrees(userId: number) {
  const db = getSQLiteClient();
  const res = await db.execute({
    sql: 'SELECT * FROM saved_degrees WHERE user_id = ? ORDER BY saved_at DESC',
    args: [userId],
  });

  return res.rows.map(row => ({
    id: Number(row.id),
    userId: Number(row.user_id),
    degreeId: String(row.degree_id),
    degreeTitle: String(row.degree_title),
    branchName: row.branch_name ? String(row.branch_name) : null,
    notes: row.notes ? String(row.notes) : null,
    savedAt: row.saved_at,
  }));
}

// Save degree bookmark in SQLite
export async function saveSQLiteDegree(userId: number, degreeId: string, degreeTitle: string, branchName?: string, notes?: string) {
  const db = getSQLiteClient();

  // Avoid duplicate bookmarks for the exact same degree and branch
  const existing = await db.execute({
    sql: 'SELECT id FROM saved_degrees WHERE user_id = ? AND degree_id = ? AND (branch_name = ? OR (branch_name IS NULL AND ? IS NULL)) LIMIT 1',
    args: [userId, degreeId, branchName || null, branchName || null],
  });

  if (existing.rows.length > 0) {
    return {
      id: Number(existing.rows[0].id),
      userId,
      degreeId,
      degreeTitle,
      branchName: branchName || null,
      notes: notes || null,
      alreadySaved: true,
    };
  }

  const res = await db.execute({
    sql: 'INSERT INTO saved_degrees (user_id, degree_id, degree_title, branch_name, notes) VALUES (?, ?, ?, ?, ?)',
    args: [userId, degreeId, degreeTitle, branchName || null, notes || null],
  });

  return {
    id: Number(res.lastInsertRowid),
    userId,
    degreeId,
    degreeTitle,
    branchName: branchName || null,
    notes: notes || null,
  };
}

// Remove saved degree bookmark
export async function removeSQLiteDegree(userId: number, degreeId: string) {
  const db = getSQLiteClient();
  await db.execute({
    sql: 'DELETE FROM saved_degrees WHERE user_id = ? AND degree_id = ?',
    args: [userId, degreeId],
  });
  return { success: true };
}

// Get all registered customers and their full profile details from SQLite (database.db)
export async function getAllCustomersFromSQLite() {
  const db = getSQLiteClient();
  const res = await db.execute(`
    SELECT 
      u.id as user_id,
      u.uid,
      u.email,
      u.display_name,
      u.created_at,
      p.id as profile_id,
      p.user_type,
      p.name,
      p.age,
      p.stream,
      p.education_level,
      p.current_role,
      p.skills,
      p.interests,
      p.budget,
      p.location,
      p.timeline,
      p.work_mode,
      p.updated_at as profile_updated_at,
      (SELECT COUNT(*) FROM saved_degrees sd WHERE sd.user_id = u.id) as saved_degrees_count,
      (SELECT COUNT(*) FROM saved_careers sc WHERE sc.user_id = u.id) as saved_careers_count
    FROM users u
    LEFT JOIN profiles p ON p.user_id = u.id
    ORDER BY u.id DESC
  `);

  return res.rows.map(row => ({
    userId: Number(row.user_id),
    uid: String(row.uid),
    email: String(row.email),
    displayName: row.display_name ? String(row.display_name) : null,
    name: row.name ? String(row.name) : (row.display_name ? String(row.display_name) : 'User'),
    age: row.age ? Number(row.age) : undefined,
    userType: String(row.user_type || 'school_student'),
    stream: row.stream ? String(row.stream) : 'All Streams',
    educationLevel: row.education_level ? String(row.education_level) : 'High School',
    currentRole: row.current_role ? String(row.current_role) : null,
    skills: typeof row.skills === 'string' ? JSON.parse(row.skills) : [],
    interests: typeof row.interests === 'string' ? JSON.parse(row.interests) : [],
    budget: row.budget ? String(row.budget) : 'Medium',
    location: row.location ? String(row.location) : 'Remote / Hybrid',
    timeline: row.timeline ? String(row.timeline) : '1 year',
    workMode: row.work_mode ? String(row.work_mode) : 'Hybrid',
    savedDegreesCount: Number(row.saved_degrees_count || 0),
    savedCareersCount: Number(row.saved_careers_count || 0),
    createdAt: row.created_at,
    updatedAt: row.profile_updated_at || row.created_at,
  }));
}

// Purge all default, dummy and sample users so database only contains genuine logged-in users
export async function purgeDefaultUsersFromDatabase(): Promise<void> {
  const db = getSQLiteClient();
  const defaultEmails = [
    'student1@test.com',
    'ananya.patel@student.edu',
    'vikram.verma@college.edu',
    'priya.nair@techfirm.com',
    'aarav@gmail.com',
    'tanvi@school.edu'
  ];

  for (const email of defaultEmails) {
    const userRes = await db.execute({
      sql: 'SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1',
      args: [email.toLowerCase()],
    });
    if (userRes.rows.length > 0) {
      const uId = Number(userRes.rows[0].id);
      await db.execute({ sql: 'DELETE FROM saved_degrees WHERE user_id = ?', args: [uId] });
      await db.execute({ sql: 'DELETE FROM saved_careers WHERE user_id = ?', args: [uId] });
      await db.execute({ sql: 'DELETE FROM profiles WHERE user_id = ?', args: [uId] });
      await db.execute({ sql: 'DELETE FROM users WHERE id = ?', args: [uId] });
      console.log(`[SQLite] Purged default user record: ${email} (ID: ${uId})`);
    }
  }

  // Also purge any accidental dummy accounts with test domains
  const dummyUsers = await db.execute("SELECT id, email FROM users WHERE LOWER(email) LIKE '%@example.com' OR LOWER(email) LIKE '%@test.com'");
  for (const row of dummyUsers.rows) {
    const dummyId = Number(row.id);
    await db.execute({ sql: 'DELETE FROM saved_degrees WHERE user_id = ?', args: [dummyId] });
    await db.execute({ sql: 'DELETE FROM saved_careers WHERE user_id = ?', args: [dummyId] });
    await db.execute({ sql: 'DELETE FROM profiles WHERE user_id = ?', args: [dummyId] });
    await db.execute({ sql: 'DELETE FROM users WHERE id = ?', args: [dummyId] });
    console.log(`[SQLite] Purged dummy user: ${row.email} (ID: ${dummyId})`);
  }

  // Purge defaults from dataset.csv as well
  purgeDefaultUsersFromCsv(defaultEmails);

  // Ensure any real logged-in user has their full profile structure intact
  const realUsers = await db.execute('SELECT id, display_name FROM users');
  for (const row of realUsers.rows) {
    const uId = Number(row.id);
    const existingProf = await getSQLiteProfileByUserId(uId);
    if (existingProf) {
      if (!existingProf.stream || !existingProf.educationLevel || !existingProf.age) {
        await upsertSQLiteProfile(uId, {
          name: existingProf.name || String(row.display_name || 'Learner'),
          age: existingProf.age || 18,
          stream: existingProf.stream || 'Science (PCM)',
          education_level: existingProf.educationLevel || 'High School (11th/12th)',
          user_type: (existingProf.userType as any) || 'school_student',
        });
      }
    } else {
      await upsertSQLiteProfile(uId, {
        name: String(row.display_name || 'Learner'),
        age: 18,
        stream: 'Science (PCM)',
        education_level: 'High School (11th/12th)',
        user_type: 'school_student',
      });
    }
  }
}
