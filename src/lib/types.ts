// Luna App - Type Definitions

export type CyclePhase = "menstrual" | "follicular" | "ovulatory" | "luteal";

export type FlowIntensity = "none" | "light" | "medium" | "heavy" | "spotting";

export type MoodType = "happy" | "sad" | "anxious" | "irritable" | "energetic" | "calm" | "stressed";

export type SymptomType = 
  | "cramps" 
  | "headache" 
  | "bloating" 
  | "acne" 
  | "breast_tenderness" 
  | "fatigue" 
  | "nausea"
  | "back_pain"
  | "food_cravings";

// Profile Entity
export interface Profile {
  id: string;
  name: string;
  email: string;
  dateOfBirth: Date;
  averageCycleLength: number;
  averagePeriodLength: number;
  goal: "track" | "conceive" | "avoid_pregnancy" | "health";
  isPremium: boolean;
  partnerConnected: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Cycle Entity
export interface Cycle {
  id: string;
  profileId: string;
  startDate: Date;
  endDate?: Date;
  lengthDays: number;
  periodLengthDays: number;
  ovulationDate?: Date;
  isActive: boolean;
  createdAt: Date;
}

// DailyLog Entity
export interface DailyLog {
  id: string;
  profileId: string;
  cycleId: string;
  date: Date;
  flow: FlowIntensity;
  moods: MoodType[];
  symptoms: SymptomType[];
  notes?: string;
  basalTemperature?: number;
  hadIntercourse: boolean;
  sleepHours?: number;
  exerciseMinutes?: number;
  waterIntake?: number;
  energyLevel: 1 | 2 | 3 | 4 | 5;
  createdAt: Date;
}

// Insight Entity
export interface Insight {
  id: string;
  profileId: string;
  type: "pattern" | "prediction" | "tip" | "alert";
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  relatedData?: {
    symptoms?: SymptomType[];
    moods?: MoodType[];
    cycleDay?: number;
  };
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

// Helper Types
export interface CycleDay {
  date: Date;
  dayNumber: number;
  phase: CyclePhase;
  isFertile: boolean;
  isPeriod: boolean;
  isToday: boolean;
  hasLog: boolean;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label: string;
}
