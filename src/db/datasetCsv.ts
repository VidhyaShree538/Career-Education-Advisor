import fs from 'fs';
import path from 'path';
import { getSQLiteClient } from './sqlite.ts';

export const CSV_FILE_PATH = path.resolve(process.cwd(), 'dataset.csv');

export const CSV_COLUMNS = [
  'user_id',
  'name',
  'email',
  'user_type',
  'age',
  'stream',
  'education_level',
  'current_role',
  'skills',
  'interests',
  'budget',
  'location',
  'timeline',
  'work_mode',
  'riasec_scores',
  'updated_at'
] as const;

export interface CsvDatasetRecord {
  user_id: string | number;
  name?: string | null;
  email?: string | null;
  user_type?: string | null;
  userType?: string | null;
  age?: number | string | null;
  stream?: string | null;
  education_level?: string | null;
  educationLevel?: string | null;
  current_role?: string | null;
  currentRole?: string | null;
  skills?: string[] | string | null;
  interests?: string[] | string | null;
  budget?: string | null;
  location?: string | null;
  timeline?: string | null;
  work_mode?: string | null;
  workMode?: string | null;
  constraints?: {
    budget?: string;
    location?: string;
    timeline?: string;
    work_mode_preference?: string;
  };
  riasec_scores?: Record<string, any> | string | null;
  riasecScores?: Record<string, any> | string | null;
  updated_at?: string | null;
}

// RFC 4180 standard CSV field escaping
export function escapeCsvField(value: any): string {
  if (value === null || value === undefined) return '';
  let str = String(value);
  if (typeof value === 'object') {
    str = JSON.stringify(value);
  }
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

// Parse CSV line respecting quotes
export function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

// Initialize dataset.csv if missing and sync real records from database.db
export async function initializeCsvDataset(): Promise<void> {
  try {
    if (!fs.existsSync(CSV_FILE_PATH)) {
      console.log(`[CSV Dataset] Creating initial dataset file at: ${CSV_FILE_PATH}`);
      const headerLine = CSV_COLUMNS.join(',') + '\n';
      fs.writeFileSync(CSV_FILE_PATH, headerLine, 'utf8');
    }

    // Sync records from database.db to ensure dataset.csv is complete and persistent
    const db = getSQLiteClient();
    const rows = await db.execute(`
      SELECT 
        u.id as user_id,
        u.email,
        u.display_name,
        p.name,
        p.age,
        p.user_type,
        p.stream,
        p.education_level,
        p.current_role,
        p.skills,
        p.interests,
        p.budget,
        p.location,
        p.timeline,
        p.work_mode,
        p.riasec_scores,
        p.updated_at
      FROM users u
      LEFT JOIN profiles p ON p.user_id = u.id
      ORDER BY u.id ASC
    `);

    for (const r of rows.rows) {
      const skillsVal = typeof r.skills === 'string' ? JSON.parse(r.skills || '[]') : r.skills;
      const interestsVal = typeof r.interests === 'string' ? JSON.parse(r.interests || '[]') : r.interests;
      const riasecVal = typeof r.riasec_scores === 'string' ? JSON.parse(r.riasec_scores || '{}') : r.riasec_scores;

      await saveOrUpdateRecordInCsv({
        user_id: Number(r.user_id),
        email: r.email ? String(r.email) : null,
        name: r.name ? String(r.name) : (r.display_name ? String(r.display_name) : null),
        age: r.age ? Number(r.age) : 18,
        user_type: r.user_type ? String(r.user_type) : 'school_student',
        stream: r.stream ? String(r.stream) : 'Science (PCM)',
        education_level: r.education_level ? String(r.education_level) : 'High School (11th/12th)',
        current_role: r.current_role ? String(r.current_role) : null,
        skills: Array.isArray(skillsVal) ? skillsVal : String(skillsVal || ''),
        interests: Array.isArray(interestsVal) ? interestsVal : String(interestsVal || ''),
        budget: r.budget ? String(r.budget) : 'Medium',
        location: r.location ? String(r.location) : 'Remote / Hybrid',
        timeline: r.timeline ? String(r.timeline) : '1 year',
        work_mode: r.work_mode ? String(r.work_mode) : 'Hybrid',
        riasec_scores: riasecVal,
        updated_at: r.updated_at ? String(r.updated_at) : new Date().toISOString(),
      });
    }
  } catch (err: any) {
    console.error('[CSV Dataset] Initialization error:', err.message);
  }
}

// Purge any default or mock emails from dataset.csv
export function purgeDefaultUsersFromCsv(defaultEmails: string[]): void {
  if (!fs.existsSync(CSV_FILE_PATH)) return;

  const content = fs.readFileSync(CSV_FILE_PATH, 'utf8');
  const lines = content.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return;

  const normalizedDefaults = new Set(defaultEmails.map(e => e.trim().toLowerCase()));
  const retainedLines: string[] = [lines[0]];

  for (let i = 1; i < lines.length; i++) {
    const parsed = parseCsvLine(lines[i]);
    const rowEmail = (parsed[2] || '').trim().toLowerCase();
    if (!normalizedDefaults.has(rowEmail) && !rowEmail.endsWith('@example.com') && !rowEmail.endsWith('@test.com')) {
      retainedLines.push(lines[i]);
    }
  }

  fs.writeFileSync(CSV_FILE_PATH, retainedLines.join('\n') + '\n', 'utf8');
}

// Save or append newly submitted valid record into dataset.csv
export async function saveOrUpdateRecordInCsv(record: CsvDatasetRecord): Promise<{ success: boolean; filePath: string; rowsCount: number }> {
  if (!fs.existsSync(CSV_FILE_PATH)) {
    const headerLine = CSV_COLUMNS.join(',') + '\n';
    fs.writeFileSync(CSV_FILE_PATH, headerLine, 'utf8');
  }

  const fileContent = fs.readFileSync(CSV_FILE_PATH, 'utf8');
  const lines = fileContent.split(/\r?\n/).filter(line => line.trim().length > 0);

  if (lines.length === 0) {
    lines.push(CSV_COLUMNS.join(','));
  }

  const targetIdStr = String(record.user_id || '').trim();
  const targetEmailStr = record.email ? String(record.email).trim().toLowerCase() : '';

  // Format array fields appropriately (semicolon separated)
  let formattedSkills = '';
  if (Array.isArray(record.skills)) {
    formattedSkills = record.skills.join('; ');
  } else if (record.skills !== undefined && record.skills !== null) {
    formattedSkills = String(record.skills);
  }

  let formattedInterests = '';
  if (Array.isArray(record.interests)) {
    formattedInterests = record.interests.join('; ');
  } else if (record.interests !== undefined && record.interests !== null) {
    formattedInterests = String(record.interests);
  }

  const riasecObj = record.riasec_scores || record.riasecScores;
  const formattedRiasec = typeof riasecObj === 'object' && riasecObj !== null
    ? JSON.stringify(riasecObj)
    : (riasecObj ? String(riasecObj) : '{}');

  const nowIso = record.updated_at || new Date().toISOString();

  let existingIndex = -1;
  let existingRowData: Record<string, string> = {};

  // Check if a row with same user_id or email already exists
  for (let i = 1; i < lines.length; i++) {
    const parsed = parseCsvLine(lines[i]);
    const rowId = parsed[0]?.trim();
    const rowEmail = parsed[2]?.trim().toLowerCase();

    if ((targetIdStr && rowId === targetIdStr) || (targetEmailStr && rowEmail === targetEmailStr)) {
      existingIndex = i;
      CSV_COLUMNS.forEach((col, idx) => {
        existingRowData[col] = parsed[idx] || '';
      });
      break;
    }
  }

  // Extract nested or alternate field names cleanly
  const extractedUserType = record.user_type || record.userType || existingRowData.user_type || 'school_student';
  const extractedStream = record.stream !== undefined && record.stream !== null 
    ? String(record.stream) 
    : (existingRowData.stream || (extractedUserType === 'school_student' ? 'Science (PCM)' : ''));
  const extractedEducation = record.education_level || record.educationLevel || existingRowData.education_level || 'High School (11th/12th)';
  const extractedCurrentRole = record.current_role !== undefined && record.current_role !== null 
    ? String(record.current_role) 
    : (record.currentRole !== undefined && record.currentRole !== null ? String(record.currentRole) : (existingRowData.current_role || ''));
  const extractedBudget = record.budget || record.constraints?.budget || existingRowData.budget || 'Medium';
  const extractedLocation = record.location || record.constraints?.location || existingRowData.location || 'Remote / Hybrid';
  const extractedTimeline = record.timeline || record.constraints?.timeline || existingRowData.timeline || '1 year';
  const extractedWorkMode = record.work_mode || record.workMode || record.constraints?.work_mode_preference || existingRowData.work_mode || 'Hybrid';
  const extractedAge = record.age !== undefined && record.age !== null 
    ? String(record.age) 
    : (existingRowData.age || (extractedUserType === 'school_student' ? '17' : '21'));

  // Merge submitted fields while preserving existing values
  const mergedRow: Record<string, string> = {
    user_id: targetIdStr || existingRowData.user_id || '1',
    name: record.name !== undefined && record.name !== null ? String(record.name) : (existingRowData.name || ''),
    email: targetEmailStr || existingRowData.email || '',
    user_type: extractedUserType,
    age: extractedAge,
    stream: extractedStream,
    education_level: extractedEducation,
    current_role: extractedCurrentRole,
    skills: formattedSkills !== '' ? formattedSkills : (existingRowData.skills || ''),
    interests: formattedInterests !== '' ? formattedInterests : (existingRowData.interests || ''),
    budget: extractedBudget,
    location: extractedLocation,
    timeline: extractedTimeline,
    work_mode: extractedWorkMode,
    riasec_scores: formattedRiasec !== '{}' ? formattedRiasec : (existingRowData.riasec_scores || '{}'),
    updated_at: nowIso,
  };

  const newCsvLine = CSV_COLUMNS.map(col => escapeCsvField(mergedRow[col])).join(',');

  if (existingIndex > 0) {
    // Update existing row preserving other rows
    lines[existingIndex] = newCsvLine;
  } else {
    // Append new valid row to dataset
    lines.push(newCsvLine);
  }

  // Write back preserving all rows
  fs.writeFileSync(CSV_FILE_PATH, lines.join('\n') + '\n', 'utf8');

  // Verify write succeeded by reading back file contents
  const verifyContent = fs.readFileSync(CSV_FILE_PATH, 'utf8');
  const found = verifyContent.includes(targetIdStr) || (targetEmailStr && verifyContent.includes(targetEmailStr));
  if (!found) {
    throw new Error(`Storage Verification Failed: record for user ${targetIdStr || targetEmailStr} was not written to ${CSV_FILE_PATH}`);
  }

  console.log(`[CSV Dataset] Successfully persisted record in ${CSV_FILE_PATH} (Total records: ${lines.length - 1})`);
  return { 
    success: true, 
    filePath: CSV_FILE_PATH,
    rowsCount: lines.length - 1 
  };
}

// Fetch all rows from dataset.csv
export function getAllCsvRecords(): Array<Record<string, string>> {
  if (!fs.existsSync(CSV_FILE_PATH)) {
    return [];
  }
  const content = fs.readFileSync(CSV_FILE_PATH, 'utf8');
  const lines = content.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  const headers = parseCsvLine(lines[0]);
  const records: Array<Record<string, string>> = [];

  for (let i = 1; i < lines.length; i++) {
    const vals = parseCsvLine(lines[i]);
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = vals[idx] || '';
    });
    records.push(obj);
  }

  return records;
}
