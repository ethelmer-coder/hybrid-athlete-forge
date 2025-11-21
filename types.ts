export enum FitnessLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
  Elite = 'Elite',
}

export enum Goal {
  GeneralFitness = 'General Fitness',
  MarathonAndStrength = 'Marathon + Strength',
  HyroxTrain = 'Hyrox/CrossFit Style',
  MuscleGainRunMaintenance = 'Muscle Gain + Run Maintenance',
  FatLoss = 'Fat Loss',
}

export interface UserProfile {
  name: string;
  level: FitnessLevel;
  goal: Goal;
  daysPerWeek: number;
  equipment: string;
  runExperience: string;
  strengthExperience: string;
}

export interface Exercise {
  name: string;
  sets?: string | number;
  reps?: string | number;
  rest?: string;
  notes?: string;
}

export type WorkoutType = 'Strength' | 'Run' | 'Cardio' | 'Rest' | 'Hybrid' | 'Mobility';

export interface WorkoutSession {
  id: string;
  type: WorkoutType;
  title: string;
  durationMinutes: number;
  rpe: number; // Rate of Perceived Exertion (1-10)
  description: string;
  exercises: Exercise[];
  pacing?: string;
  targetZone?: string;
}

export interface DayPlan {
  dayName: string; // e.g., "Monday"
  focus: string; // e.g., "Lower Body Strength + Zone 2 Run"
  sessions: WorkoutSession[];
}

export interface WeeklyPlan {
  overview: string;
  nutritionTip: string;
  schedule: DayPlan[];
}

export type AppView = 'dashboard' | 'progress' | 'settings';
