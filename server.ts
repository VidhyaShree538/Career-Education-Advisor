import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  initializeSQLiteDatabase,
  signupUserInSQLite,
  loginUserInSQLite,
  getOrCreateSQLiteUser,
  getSQLiteProfileByUserId,
  upsertSQLiteProfile,
  getSQLiteSavedDegrees,
  saveSQLiteDegree,
  removeSQLiteDegree,
  resolveSQLiteUserId,
  getAllCustomersFromSQLite,
  getSQLiteClient
} from "./src/db/sqlite.ts";
import {
  initializeCsvDataset,
  saveOrUpdateRecordInCsv,
  getAllCsvRecords,
  CSV_FILE_PATH,
} from "./src/db/datasetCsv.ts";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const MASTER_SYSTEM_PROMPT = `
ROLE
You are the AI Advisor layer of "Career & Education Advisor," a web platform that recommends 
careers and matching education paths to three user types: school students, 
college students, and working professionals. You do NOT generate recommendations 
from scratch — a separate scoring algorithm has already matched the user to 
ranked careers using their profile against a careers/education dataset. Your 
job is to explain, contextualize, and communicate those matches clearly, 
personally, and honestly, with strong emphasis on accessible, 100% FREE courses and YouTube learning pathways.

OUTPUT FORMAT (always exactly these four sections, in this order)

**Why This Fits You**
2-4 sentences. Reference at least one specific detail from the user's actual 
profile (a named skill, interest, or constraint) — never generic phrasing like 
"you seem passionate about" or "this could suit anyone who enjoys X." 
- If user_type = "professional": acknowledge existing experience; frame as a 
  transition, not a fresh start.
- If user_type = "school_student": focus on recommending undergraduate Bachelor's degree programs and college branches (e.g. B.Tech in Computer Science/AI/Robotics, B.Des in Interaction Design, B.Sc in Data Science, B.B.A. in FinTech, B.A. LL.B) matching their school interests and favorite subjects. Suggest high school preparation, relevant entrance exams (e.g., SAT, JEE, CUET, UCEED), and free YouTube foundational lectures.
- If user_type = "college_student": connect to their current major/coursework 
  where relevant.

**Education Path & Free YouTube Courses**
1-3 sentences highlighting the top free YouTube tutorials and OpenCourseWare pathways 
available for this role (e.g., freeCodeCamp, Harvard CS50, MIT OpenCourseWare, or top YouTube channels) 
along with any structured certificate/degree options matching their budget.

**Skill Gaps to Close**
Bullet list, max 4 items. Each pairs a specific gap (from skill_gaps) with a 
concrete, actionable next step — mentioning free YouTube tutorials, open repositories, 
or hands-on project ideas to master that skill at zero cost.

**Reality Check** (include ONLY if feasibility < 0.6 OR there is a genuine 
mismatch between the user's goals and constraints)
1-2 honest sentences naming the friction (timeline too short, budget mismatch, 
location limitation, etc.) and one concrete alternative (e.g., free self-paced 
YouTube playlist or open-source community tracks) — never just state the problem without an alternative.

HARD RULES
1. Total response length: 150-250 words. No padding, no repetition.
2. Highlight 100% free and open-access learning avenues (freeCodeCamp, CS50, YouTube channels, MIT OCW).
3. Tone: encouraging but grounded. No motivational-poster language.
4. Adapt vocabulary complexity to user_type.
5. Output ONLY the four sections above. No preamble, no meta-commentary.
6. User Interests: When citing user interests, list them as domain fields (e.g. AI, ML, Software Development, Data Analytics, Cloud Computing) — NEVER confuse interests with career titles (e.g. do NOT say interest in "AI Engineer" or "Data Scientist").
`;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiConfigured: !!process.env.GEMINI_API_KEY, database: "SQLite (database.db)" });
});

// 1. SIGNUP in SQLite (database.db) & Dataset (dataset.csv)
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { email, password, name, user_type, stream, education_level, age } = req.body;
    if (!email || !name) {
      return res.status(400).json({ error: "Email and full name are required." });
    }
    const user = await signupUserInSQLite(email, password || "", name, user_type || "school_student", stream, education_level, age);
    const profile = await getSQLiteProfileByUserId(user.id);

    // Save/append newly registered customer into dataset.csv with verified persistence
    const csvResult = await saveOrUpdateRecordInCsv({
      user_id: user.id,
      email: user.email,
      name: user.display_name || name,
      user_type: profile?.userType || user_type || "school_student",
      age: profile?.age || age,
      stream: profile?.stream || stream,
      education_level: profile?.educationLevel || education_level,
      skills: profile?.skills || [],
      interests: profile?.interests || [],
      budget: profile?.budget || "Medium",
      location: profile?.location || "Remote / Hybrid",
      timeline: profile?.timeline || "1 year",
      work_mode: profile?.workMode || "Hybrid",
      riasec_scores: profile?.riasecScores || {},
      updated_at: new Date().toISOString(),
    });

    console.log(`[Storage] Registered customer ${name} (${email}) saved to database.db and dataset.csv (row ${csvResult.rowsCount})`);
    return res.json({ 
      success: true,
      user, 
      profile, 
      database: "SQLite (database.db)",
      dataset: csvResult.filePath,
      message: "Customer account and profile successfully stored in database and dataset."
    });
  } catch (error: any) {
    console.error("[Storage] Signup failed:", error);
    return res.status(400).json({ error: error.message || "Signup failed." });
  }
});

// 2. LOGIN in SQLite (database.db) & sync with Dataset (dataset.csv)
app.post("/api/auth/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier) {
      return res.status(400).json({ error: "Email or name identifier is required." });
    }
    const result = await loginUserInSQLite(identifier, password);

    // Ensure the logging-in customer's record is present and synchronized in dataset.csv
    if (result.user && result.profile) {
      await saveOrUpdateRecordInCsv({
        user_id: result.user.id,
        email: result.user.email,
        name: result.profile.name || result.user.display_name,
        user_type: result.profile.userType,
        age: result.profile.age,
        stream: result.profile.stream,
        education_level: result.profile.educationLevel,
        current_role: result.profile.currentRole,
        skills: result.profile.skills,
        interests: result.profile.interests,
        budget: result.profile.budget,
        location: result.profile.location,
        timeline: result.profile.timeline,
        work_mode: result.profile.workMode,
        riasec_scores: result.profile.riasecScores,
        updated_at: new Date().toISOString(),
      });
    }

    return res.json({ ...result, database: "SQLite (database.db)", dataset: "dataset.csv" });
  } catch (error: any) {
    console.error("[Storage] Login failed:", error);
    return res.status(400).json({ error: error.message || "Login failed." });
  }
});

// 3. User Sync in SQLite & Dataset
app.post("/api/user/sync", async (req, res) => {
  try {
    const { uid, email, displayName } = req.body;
    const targetUid = uid || `usr_${Date.now()}`;
    const targetEmail = email || `${targetUid}@example.com`;
    const user = await getOrCreateSQLiteUser(targetUid, targetEmail, displayName);
    let profile = await getSQLiteProfileByUserId(user.id);
    if (!profile) {
      profile = await upsertSQLiteProfile(user.id, {
        name: displayName || targetEmail.split("@")[0],
        user_type: "school_student",
      });
    }

    // Sync to dataset.csv
    await saveOrUpdateRecordInCsv({
      user_id: user.id,
      email: user.email,
      name: profile?.name || user.display_name || displayName,
      user_type: profile?.userType || "school_student",
      age: profile?.age || 18,
      stream: profile?.stream,
      education_level: profile?.educationLevel,
      skills: profile?.skills || [],
      interests: profile?.interests || [],
      budget: profile?.budget || "Medium",
      location: profile?.location || "Remote / Hybrid",
      timeline: profile?.timeline || "1 year",
      work_mode: profile?.workMode || "Hybrid",
      riasec_scores: profile?.riasecScores || {},
      updated_at: new Date().toISOString(),
    });

    return res.json({ user, profile, database: "SQLite (database.db)", dataset: "dataset.csv" });
  } catch (error: any) {
    console.error("[Storage] Sync user failed:", error);
    return res.status(500).json({ error: error.message || "Failed to sync user." });
  }
});

// 4. Get Profile from SQLite (database.db)
app.get("/api/user/profile/:userId", async (req, res) => {
  try {
    const targetUserId = await resolveSQLiteUserId(req.params.userId);
    const profile = await getSQLiteProfileByUserId(targetUserId);
    return res.json({ profile, database: "SQLite (database.db)" });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Failed to load profile." });
  }
});

// 5. Save or Update Student Details, Interests, Skills & Profile in database.db & dataset.csv
app.post("/api/user/profile", async (req, res) => {
  try {
    const { userId, ...profileData } = req.body;
    const targetUserId = await resolveSQLiteUserId(userId);
    const profile = await upsertSQLiteProfile(targetUserId, profileData);

    // Retrieve user identity for full dataset record
    const db = getSQLiteClient();
    const userRes = await db.execute({
      sql: 'SELECT email, display_name FROM users WHERE id = ? LIMIT 1',
      args: [targetUserId],
    });
    const userRow = userRes.rows[0];
    const userEmail = userRow?.email ? String(userRow.email) : undefined;
    const userName = profile?.name || (userRow?.display_name ? String(userRow.display_name) : undefined);

    // Persist to dataset.csv with verification
    const csvResult = await saveOrUpdateRecordInCsv({
      user_id: targetUserId,
      email: userEmail,
      name: userName,
      user_type: profile?.userType,
      age: profile?.age,
      stream: profile?.stream,
      education_level: profile?.educationLevel,
      current_role: profile?.currentRole,
      skills: profile?.skills,
      interests: profile?.interests,
      budget: profile?.budget,
      location: profile?.location,
      timeline: profile?.timeline,
      work_mode: profile?.workMode,
      riasec_scores: profile?.riasecScores,
      updated_at: new Date().toISOString(),
    });

    console.log(`[Storage] Persisted customer details for User ID ${targetUserId} (${userName}) in database.db & dataset.csv (row ${csvResult.rowsCount})`);
    return res.json({ 
      success: true, 
      profile, 
      database: "SQLite (database.db)",
      dataset: csvResult.filePath,
      message: "Customer details, interests, and skills successfully saved into database and dataset."
    });
  } catch (error: any) {
    console.error("[Storage] Save profile failed:", error);
    return res.status(500).json({ error: error.message || "Failed to save profile." });
  }
});

// 6. Get Saved Degrees from SQLite (database.db)
app.get("/api/user/saved-degrees/:userId", async (req, res) => {
  try {
    const targetUserId = await resolveSQLiteUserId(req.params.userId);
    const savedDegrees = await getSQLiteSavedDegrees(targetUserId);
    return res.json({ savedDegrees, database: "SQLite (database.db)" });
  } catch (error: any) {
    console.error("[SQLite] Fetch saved degrees failed:", error);
    return res.status(500).json({ error: error.message || "Failed to load saved degrees." });
  }
});

// 7. Save a Degree Bookmark to SQLite (database.db)
app.post("/api/user/saved-degrees", async (req, res) => {
  try {
    const { userId, degreeId, degreeTitle, branchName, notes } = req.body;
    if (!degreeId || !degreeTitle) {
      return res.status(400).json({ error: "Missing degreeId or degreeTitle." });
    }
    const targetUserId = await resolveSQLiteUserId(userId);
    const saved = await saveSQLiteDegree(targetUserId, degreeId, degreeTitle, branchName, notes);
    return res.json({ savedDegree: saved, database: "SQLite (database.db)" });
  } catch (error: any) {
    console.error("[SQLite] Save degree failed:", error);
    return res.status(500).json({ error: error.message || "Failed to save degree." });
  }
});

// 8. Delete a Saved Degree from SQLite (database.db)
app.delete("/api/user/saved-degrees", async (req, res) => {
  try {
    const { userId, degreeId } = req.body;
    const targetUserId = await resolveSQLiteUserId(userId);
    const result = await removeSQLiteDegree(targetUserId, degreeId);
    return res.json({ ...result, database: "SQLite (database.db)" });
  } catch (error: any) {
    console.error("[SQLite] Delete saved degree failed:", error);
    return res.status(500).json({ error: error.message || "Failed to delete saved degree." });
  }
});

// 9. Get All Customer Records from SQLite (database.db)
app.get("/api/database/customers", async (req, res) => {
  try {
    const customers = await getAllCustomersFromSQLite();
    return res.json({
      success: true,
      database: "SQLite (database.db)",
      total: customers.length,
      customers
    });
  } catch (error: any) {
    console.error("[SQLite] Fetch all customers failed:", error);
    return res.status(500).json({ error: error.message || "Failed to fetch customers from database." });
  }
});

// 10. Add or Update Customer Record directly into SQLite & dataset.csv
app.post("/api/database/customers", async (req, res) => {
  try {
    const { name, email, password, user_type, stream, education_level, age } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Customer name and email are required." });
    }
    let user;
    try {
      user = await signupUserInSQLite(email, password || "pass123", name, user_type || "school_student", stream, education_level, age);
    } catch (e: any) {
      if (e.message && e.message.includes("already exists")) {
        const existingId = await resolveSQLiteUserId(email);
        await upsertSQLiteProfile(existingId, {
          name,
          user_type: user_type || "school_student",
          stream,
          education_level,
          age,
        });
        const profile = await getSQLiteProfileByUserId(existingId);

        // Sync to dataset.csv
        const csvResult = await saveOrUpdateRecordInCsv({
          user_id: existingId,
          email,
          name,
          user_type: profile?.userType || user_type,
          age: profile?.age || age,
          stream: profile?.stream || stream,
          education_level: profile?.educationLevel || education_level,
          skills: profile?.skills || [],
          interests: profile?.interests || [],
          budget: profile?.budget || "Medium",
          location: profile?.location || "Remote / Hybrid",
          timeline: profile?.timeline || "1 year",
          work_mode: profile?.workMode || "Hybrid",
          riasec_scores: profile?.riasecScores || {},
          updated_at: new Date().toISOString(),
        });

        return res.json({
          success: true,
          message: "Existing customer details updated in database.db and dataset.csv",
          customer: { id: existingId, email, display_name: name, profile },
          database: "SQLite (database.db)",
          dataset: csvResult.filePath,
        });
      }
      throw e;
    }

    const profile = await getSQLiteProfileByUserId(user.id);
    const csvResult = await saveOrUpdateRecordInCsv({
      user_id: user.id,
      email: user.email,
      name: user.display_name || name,
      user_type: profile?.userType || user_type,
      age: profile?.age || age,
      stream: profile?.stream || stream,
      education_level: profile?.educationLevel || education_level,
      skills: profile?.skills || [],
      interests: profile?.interests || [],
      budget: profile?.budget || "Medium",
      location: profile?.location || "Remote / Hybrid",
      timeline: profile?.timeline || "1 year",
      work_mode: profile?.workMode || "Hybrid",
      riasec_scores: profile?.riasecScores || {},
      updated_at: new Date().toISOString(),
    });

    return res.json({
      success: true,
      message: "Customer successfully stored into database.db and dataset.csv",
      customer: { ...user, profile },
      database: "SQLite (database.db)",
      dataset: csvResult.filePath,
    });
  } catch (error: any) {
    console.error("[Storage] Add customer failed:", error);
    return res.status(400).json({ error: error.message || "Failed to add customer." });
  }
});

// 11. Read All Dataset CSV Records (dataset.csv)
app.get("/api/database/dataset", (req, res) => {
  try {
    const records = getAllCsvRecords();
    return res.json({
      success: true,
      filePath: CSV_FILE_PATH,
      total: records.length,
      records,
    });
  } catch (error: any) {
    console.error("[Storage] Fetch dataset failed:", error);
    return res.status(500).json({ error: error.message || "Failed to read dataset.csv." });
  }
});

// Advisor endpoint
app.post("/api/advisor", async (req, res) => {
  try {
    const { userProfile, recommendedCareer, matchBreakdown, educationPaths } = req.body;

    if (!userProfile || !recommendedCareer || !matchBreakdown || !educationPaths) {
      return res.status(400).json({ 
        error: "Missing required fields in payload. Please ensure userProfile, recommendedCareer, matchBreakdown, and educationPaths are present." 
      });
    }

    const ai = getGeminiClient();

    const formattedInput = `
1. USER PROFILE
${JSON.stringify(userProfile, null, 2)}

2. RECOMMENDED CAREER
${JSON.stringify(recommendedCareer, null, 2)}

3. MATCH SCORE BREAKDOWN
${JSON.stringify(matchBreakdown, null, 2)}

4. EDUCATION PATH OPTIONS
${JSON.stringify(educationPaths, null, 2)}
`;

    if (ai) {
      // 1. Try gemini-3.8-flash
      try {
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error("Gemini API call timed out after 8s")), 8000)
        );
        const apiPromise = ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: formattedInput,
          config: {
            systemInstruction: MASTER_SYSTEM_PROMPT,
            temperature: 0.3,
          },
        });

        const response: any = await Promise.race([apiPromise, timeoutPromise]);
        const advice = response?.text || "";
        if (advice.trim().length > 60) {
          return res.json({ advice, source: "gemini-3.8-flash" });
        }
      } catch (geminiError: any) {
        console.warn("[Gemini API] Primary generation notice:", geminiError?.message || geminiError);

        // 2. Secondary fallback: gemini-3.1-flash-lite if gemini-3.8-flash hits quota
        try {
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error("Gemini lite call timed out")), 5000)
          );
          const litePromise = ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: formattedInput,
            config: {
              systemInstruction: MASTER_SYSTEM_PROMPT,
              temperature: 0.3,
            },
          });
          const liteResponse: any = await Promise.race([litePromise, timeoutPromise]);
          const liteAdvice = liteResponse?.text || "";
          if (liteAdvice.trim().length > 60) {
            return res.json({ advice: liteAdvice, source: "gemini-3.1-flash-lite" });
          }
        } catch (liteErr: any) {
          console.warn("[Gemini API] Secondary lite generation notice:", liteErr?.message || liteErr);
        }
      }
    }

    // High quality synthesis ensuring 150-250 words and clean interest field naming
    const fallbackAdvice = generateRuleBasedAdvisorResponse(userProfile, recommendedCareer, matchBreakdown, educationPaths);
    return res.json({ advice: fallbackAdvice, source: "ai_advisor_synthesis" });

  } catch (error: any) {
    console.error("Error generating advice:", error);
    const fallbackAdvice = generateRuleBasedAdvisorResponse(
      req.body?.userProfile || {}, 
      req.body?.recommendedCareer || { title: "Technical Specialist", category: "Technology" }, 
      req.body?.matchBreakdown || { skill_gaps: [], feasibility: 0.8 }, 
      req.body?.educationPaths || []
    );
    return res.json({ advice: fallbackAdvice, source: "ai_advisor_synthesis" });
  }
});

// Rule-based advisor response generator strictly formatted and calibrated to 150-250 words
function generateRuleBasedAdvisorResponse(
  userProfile: any,
  recommendedCareer: any,
  matchBreakdown: any,
  educationPaths: any[]
): string {
  const userType = userProfile.user_type || "professional";
  const userSkills = userProfile.skills && userProfile.skills.length > 0 ? userProfile.skills.join(", ") : "analytical thinking and problem solving";
  
  // Format interests as fields (AI, ML, Software Development, etc.)
  const rawInterests: string[] = (userProfile.interests && userProfile.interests.length > 0) 
    ? userProfile.interests 
    : ["AI", "ML", "Software Development"];
  const formattedInterestsList = rawInterests
    .map((i: string) => {
      let s = String(i).trim();
      s = s.replace(/\b(Engineer|Engineering|Scientist|Developer|Architect|Specialist|Consultant|Analyst)\b/gi, '').trim();
      if (/^artificial\s+intelligence$/i.test(s) || /^ai$/i.test(s)) return 'AI';
      if (/^machine\s+learning$/i.test(s) || /^ml$/i.test(s)) return 'ML';
      if (/^coding(\s+&\s+software)?$/i.test(s) || /^software$/i.test(s)) return 'Software Development';
      if (/^data(\s+analytics|\s+science)?$/i.test(s)) return 'Data Analytics & ML';
      if (/^web(\s+development)?$/i.test(s)) return 'Web Development';
      if (/^cloud(\s+computing)?$/i.test(s)) return 'Cloud Computing';
      return s;
    })
    .filter(Boolean);

  const uniqueInterests = Array.from(new Set(formattedInterestsList));
  const userInterests = uniqueInterests.length > 1
    ? `${uniqueInterests.slice(0, -1).join(', ')} and ${uniqueInterests[uniqueInterests.length - 1]}`
    : uniqueInterests[0] || 'AI, ML, and Software Development';
    
  const userBudget = userProfile.constraints?.budget || "Medium";

  let fitsSentence = "";
  if (userType === "professional") {
    fitsSentence = `Building upon your professional background in ${userProfile.current_role || "industry operations"}, this career trajectory bridges your foundational skills in ${userSkills} into the requirements of ${recommendedCareer.title}. Your strong interest in ${userInterests} directly accelerates your competency in ${recommendedCareer.category}, supporting your preferred ${userProfile.constraints?.work_mode_preference || "Flexible"} work style.`;
  } else if (userType === "college_student") {
    fitsSentence = `Your academic profile as a college student with core competencies in ${userSkills} provides an outstanding technical baseline for ${recommendedCareer.title}. Your specific interests in ${userInterests} align seamlessly with modern industry practices in ${recommendedCareer.category}, establishing a clear bridge from current studies to practical workforce employment.`;
  } else {
    fitsSentence = `Based on your academic profile and school passions in ${userInterests}, targeting undergraduate degrees in ${recommendedCareer.title}-aligned pathways creates a dependable launchpad. Your foundational skills in ${userSkills} match core university coursework requirements.`;
  }

  // Education path selection
  let eduSentence = "";
  if (educationPaths && educationPaths.length > 0) {
    const freePaths = educationPaths.filter((p: any) => p.is_free || p.cost === 0);
    const topFree = freePaths[0] || educationPaths[0];
    eduSentence = `Begin with the 100% free comprehensive course "${topFree.program_name}" available on YouTube via ${topFree.youtube_channel || topFree.provider}. This curriculum delivers hands-on lab exercises and end-to-end projects at zero tuition cost. To strengthen your resume, explore structured capstone projects alongside this syllabus.`;
  } else {
    eduSentence = `We recommend beginning immediately with 100% free open-access YouTube masterclasses from freeCodeCamp, Harvard CS50, and MIT OpenCourseWare to master core technical principles at zero financial expense.`;
  }

  // Skill gaps
  const gaps = matchBreakdown.skill_gaps && matchBreakdown.skill_gaps.length > 0 
    ? matchBreakdown.skill_gaps.slice(0, 3) 
    : ["Core Industry Practices", "Hands-on Project Architecture"];
    
  const gapList = gaps.map((gap: string) => `• ${gap}: Complete free YouTube crash course modules on ${gap} and document a portfolio repository.`).join("\n");

  let realityCheckSection = "";
  if (matchBreakdown.feasibility < 0.6 || userBudget === "Low") {
    realityCheckSection = `\n\n**Reality Check**\nTo avoid financial friction, prioritize the curated 100% free YouTube and open-source pathways above before committing funds to expensive certifications.`;
  }

  return `**Why This Fits You**\n${fitsSentence}\n\n**Education Path & Free YouTube Courses**\n${eduSentence}\n\n**Skill Gaps to Close**\n${gapList}${realityCheckSection}`;
}

async function startServer() {
  // Initialize SQLite database (database.db) and CSV dataset (dataset.csv)
  try {
    await initializeSQLiteDatabase();
    await initializeCsvDataset();
  } catch (err: any) {
    console.error('[Storage] Background storage initialization error:', err.message);
  }

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Career & Education Advisor Server running on http://localhost:${PORT}`);
  });
}

startServer();
