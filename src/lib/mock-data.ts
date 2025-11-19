// Mock data for Luna App demonstration

import { Profile, Cycle, DailyLog, Insight } from "./types";

export const mockProfile: Profile = {
  id: "user-1",
  name: "Maria Silva",
  email: "maria@example.com",
  dateOfBirth: new Date("1995-03-15"),
  averageCycleLength: 28,
  averagePeriodLength: 5,
  goal: "track",
  isPremium: false,
  partnerConnected: false,
  createdAt: new Date("2024-01-01"),
  updatedAt: new Date(),
};

export const mockCurrentCycle: Cycle = {
  id: "cycle-1",
  profileId: "user-1",
  startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
  lengthDays: 28,
  periodLengthDays: 5,
  ovulationDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
  isActive: true,
  createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
};

export const mockDailyLogs: DailyLog[] = [
  {
    id: "log-1",
    profileId: "user-1",
    cycleId: "cycle-1",
    date: new Date(),
    flow: "none",
    moods: ["energetic", "happy"],
    symptoms: [],
    notes: "Feeling great today!",
    hadIntercourse: false,
    sleepHours: 8,
    exerciseMinutes: 30,
    waterIntake: 2000,
    energyLevel: 5,
    createdAt: new Date(),
  },
  {
    id: "log-2",
    profileId: "user-1",
    cycleId: "cycle-1",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    flow: "none",
    moods: ["calm"],
    symptoms: ["bloating"],
    hadIntercourse: false,
    sleepHours: 7,
    exerciseMinutes: 0,
    waterIntake: 1500,
    energyLevel: 4,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
];

export const mockInsights: Insight[] = [
  {
    id: "insight-1",
    profileId: "user-1",
    type: "prediction",
    title: "Período Fértil Detectado",
    description: "Você está no seu período fértil! Este é o melhor momento para concepção se esse é seu objetivo.",
    priority: "high",
    relatedData: {
      cycleDay: 14,
    },
    isRead: false,
    createdAt: new Date(),
  },
  {
    id: "insight-2",
    profileId: "user-1",
    type: "pattern",
    title: "Padrão de Energia Identificado",
    description: "Você tende a ter mais energia nos dias 12-16 do seu ciclo. Aproveite para atividades mais intensas!",
    priority: "medium",
    relatedData: {
      cycleDay: 14,
    },
    isRead: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "insight-3",
    profileId: "user-1",
    type: "tip",
    title: "Hidratação é Importante",
    description: "Notamos que você bebeu menos água ontem. Mantenha-se hidratada para reduzir inchaço e melhorar seu bem-estar!",
    priority: "low",
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "insight-4",
    profileId: "user-1",
    type: "alert",
    title: "Próxima Menstruação em 14 Dias",
    description: "Sua próxima menstruação está prevista para começar em aproximadamente 14 dias.",
    priority: "medium",
    relatedData: {
      cycleDay: 14,
    },
    isRead: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

// Helper function to calculate cycle phase
export function getCyclePhase(dayNumber: number, cycleLength: number = 28): "menstrual" | "follicular" | "ovulatory" | "luteal" {
  if (dayNumber <= 5) return "menstrual";
  if (dayNumber <= 13) return "follicular";
  if (dayNumber <= 16) return "ovulatory";
  return "luteal";
}

// Helper function to check if day is fertile
export function isFertileDay(dayNumber: number): boolean {
  return dayNumber >= 10 && dayNumber <= 17;
}
