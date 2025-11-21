import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, WeeklyPlan } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

const exerciseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    sets: { type: Type.STRING },
    reps: { type: Type.STRING },
    rest: { type: Type.STRING, description: "Specific rest time (e.g. '90s', '2-3 mins')" },
    notes: { type: Type.STRING },
  },
  required: ["name"],
};

const sessionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    type: { type: Type.STRING, enum: ["Strength", "Run", "Cardio", "Rest", "Hybrid", "Mobility"] },
    title: { type: Type.STRING },
    durationMinutes: { type: Type.INTEGER },
    rpe: { type: Type.INTEGER },
    description: { type: Type.STRING },
    pacing: { type: Type.STRING, description: "Target pace (e.g. '5:30/km', 'Easy conversation') or 'N/A' for non-cardio" },
    targetZone: { type: Type.STRING, description: "Heart Rate Zone (e.g. 'Zone 2 (135-145bpm)') or 'N/A'" },
    exercises: { 
      type: Type.ARRAY,
      items: exerciseSchema
    },
  },
  required: ["type", "title", "durationMinutes", "rpe", "description", "exercises", "pacing", "targetZone"],
};

const dayPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    dayName: { type: Type.STRING },
    focus: { type: Type.STRING },
    sessions: {
      type: Type.ARRAY,
      items: sessionSchema,
    },
  },
  required: ["dayName", "focus", "sessions"],
};

const weeklyPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    nutritionTip: { type: Type.STRING },
    schedule: {
      type: Type.ARRAY,
      items: dayPlanSchema,
    },
  },
  required: ["overview", "nutritionTip", "schedule"],
};

export const generateWeeklyPlan = async (profile: UserProfile): Promise<WeeklyPlan> => {
  const trainingDays = profile.daysPerWeek;
  const restDays = 7 - trainingDays;

  const prompt = `
    Create a highly detailed 7-day hybrid training program for a user with the following profile:
    - Name: ${profile.name}
    - Fitness Level: ${profile.level}
    - Primary Goal: ${profile.goal}
    - Equipment Access: ${profile.equipment}
    - Running Experience: ${profile.runExperience}
    - Strength Experience: ${profile.strengthExperience}

    **CRITICAL SCHEDULING CONSTRAINT:**
    - The user has specified a training frequency of **${trainingDays} days per week**.
    - You MUST schedule exactly **${restDays} days as "Rest"** (Type: "Rest") or purely light recovery/mobility.
    - Do NOT schedule intense workouts (Strength, Run, Hybrid, Cardio) on the rest days. Mark them clearly as type "Rest".

    The plan must balance running/cardiovascular work with strength training effectively, considering the "interference effect" and recovery.

    CRITICAL DETAILS REQUIRED:
    1. **Strength Sessions**: List specific exercises, sets, reps, and **PRECISE REST TIMES** (e.g., "90s", "2 mins"). Do not leave rest blank.
    2. **Run/Cardio Sessions**: You MUST specify the **PACING** (e.g., "5:30/km" or "Easy conversational") and **TARGET HR ZONE** (e.g., "Zone 2", "Threshold 160bpm") in their respective fields.
    
    IMPORTANT: Ensure the JSON structure is strictly followed.
  `;

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: weeklyPlanSchema,
        systemInstruction: "You are a world-class Hybrid Athlete Coach. You prioritize specific, actionable data: exact rest periods for lifting, and clear heart rate/pace targets for running. You STRICTLY adhere to the user's available training days count.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as WeeklyPlan;
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};

export const updatePlanWithFeedback = async (currentPlan: WeeklyPlan, feedback: string): Promise<WeeklyPlan> => {
    const prompt = `
      Current Plan Overview: ${currentPlan.overview}
      User Feedback/Request: "${feedback}"
      
      Please modify the existing weekly plan based STRICTLY on this feedback. Keep the structure identical.
      If the user asks to change a specific day, only modify that day and adjust surrounding days for recovery if needed.
      
      CRITICAL: Preserve or update all pacing, heart rate zones, and rest times. Do not lose this data.
    `;
  
    try {
      const response = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: weeklyPlanSchema,
          systemInstruction: "You are modifying a workout plan based on user requests. Ensure technical details like rest timers and heart rate zones are maintained.",
        },
      });
  
      const text = response.text;
      if (!text) throw new Error("No response from AI");
      
      return JSON.parse(text) as WeeklyPlan;
    } catch (error) {
      console.error("Error updating plan:", error);
      throw error;
    }
  };
