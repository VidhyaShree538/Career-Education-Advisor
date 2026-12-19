import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { users, profiles, savedDegrees, savedCareers } from './schema.ts';
import { UserProfile } from '../types.ts';

export async function getOrCreateUser(uid: string, email: string, displayName?: string) {
  try {
    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: displayName || null,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          displayName: displayName || null,
          updatedAt: new Date(),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database query getOrCreateUser failed:', error);
    throw new Error('Failed to synchronize user account.', { cause: error });
  }
}

export async function getProfileByUserId(userId: number) {
  try {
    const results = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return results[0] || null;
  } catch (error) {
    console.error('Database query getProfileByUserId failed:', error);
    throw new Error('Failed to retrieve user profile.', { cause: error });
  }
}

export async function upsertUserProfile(userId: number, profileData: Partial<UserProfile>) {
  try {
    const existing = await db.select().from(profiles).where(eq(profiles.userId, userId));
    
    if (existing.length > 0) {
      const updated = await db
        .update(profiles)
        .set({
          userType: profileData.user_type || existing[0].userType,
          name: profileData.name ?? existing[0].name,
          stream: profileData.stream ?? existing[0].stream,
          educationLevel: profileData.education_level ?? existing[0].educationLevel,
          currentRole: profileData.current_role ?? existing[0].currentRole,
          skills: profileData.skills ?? existing[0].skills,
          interests: profileData.interests ?? existing[0].interests,
          budget: profileData.constraints?.budget ?? existing[0].budget,
          location: profileData.constraints?.location ?? existing[0].location,
          timeline: profileData.constraints?.timeline ?? existing[0].timeline,
          workMode: profileData.constraints?.work_mode_preference ?? existing[0].workMode,
          riasecScores: (profileData.riasec_scores as unknown as Record<string, number>) ?? existing[0].riasecScores,
          updatedAt: new Date(),
        })
        .where(eq(profiles.userId, userId))
        .returning();
      return updated[0];
    } else {
      const inserted = await db
        .insert(profiles)
        .values({
          userId,
          userType: profileData.user_type || 'school_student',
          name: profileData.name || null,
          stream: profileData.stream || null,
          educationLevel: profileData.education_level || null,
          currentRole: profileData.current_role || null,
          skills: profileData.skills || [],
          interests: profileData.interests || [],
          budget: profileData.constraints?.budget || null,
          location: profileData.constraints?.location || null,
          timeline: profileData.constraints?.timeline || null,
          workMode: profileData.constraints?.work_mode_preference || null,
          riasecScores: (profileData.riasec_scores as unknown as Record<string, number>) || {},
          updatedAt: new Date(),
        })
        .returning();
      return inserted[0];
    }
  } catch (error) {
    console.error('Database query upsertUserProfile failed:', error);
    throw new Error('Failed to save profile.', { cause: error });
  }
}

export async function getSavedDegrees(userId: number) {
  try {
    return await db.select().from(savedDegrees).where(eq(savedDegrees.userId, userId));
  } catch (error) {
    console.error('Database query getSavedDegrees failed:', error);
    throw new Error('Failed to load saved degrees.', { cause: error });
  }
}

export async function saveDegree(userId: number, degreeId: string, degreeTitle: string, branchName?: string) {
  try {
    const inserted = await db
      .insert(savedDegrees)
      .values({
        userId,
        degreeId,
        degreeTitle,
        branchName: branchName || null,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Database query saveDegree failed:', error);
    throw new Error('Failed to save degree bookmark.', { cause: error });
  }
}
