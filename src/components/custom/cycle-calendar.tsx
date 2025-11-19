"use client";

import { CyclePhase } from "@/lib/types";
import { Calendar, Droplet, Heart, Sparkles, Sun } from "lucide-react";

interface CycleCalendarProps {
  currentDay: number;
  totalDays: number;
  phase: CyclePhase;
  nextPeriodDate: Date;
}

const phaseConfig = {
  menstrual: {
    name: "Menstrual",
    color: "from-red-400 to-pink-500",
    gradientStart: "#f87171",
    gradientEnd: "#ec4899",
    icon: Droplet,
    description: "Período menstrual",
    bgColor: "bg-red-50 dark:bg-red-950/20",
    textColor: "text-red-600 dark:text-red-400"
  },
  follicular: {
    name: "Folicular",
    color: "from-pink-400 to-purple-500",
    gradientStart: "#f472b6",
    gradientEnd: "#a855f7",
    icon: Sparkles,
    description: "Energia crescente",
    bgColor: "bg-pink-50 dark:bg-pink-950/20",
    textColor: "text-pink-600 dark:text-pink-400"
  },
  ovulatory: {
    name: "Ovulatória",
    color: "from-purple-400 to-blue-500",
    gradientStart: "#c084fc",
    gradientEnd: "#3b82f6",
    icon: Heart,
    description: "Período fértil",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    textColor: "text-purple-600 dark:text-purple-400"
  },
  luteal: {
    name: "Lútea",
    color: "from-blue-400 to-indigo-500",
    gradientStart: "#60a5fa",
    gradientEnd: "#6366f1",
    icon: Sun,
    description: "Preparação para próximo ciclo",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    textColor: "text-blue-600 dark:text-blue-400"
  }
};

export function CycleCalendar({ currentDay, totalDays, phase, nextPeriodDate }: CycleCalendarProps) {
  const config = phaseConfig[phase];
  const Icon = config.icon;
  const progress = (currentDay / totalDays) * 100;
  
  const daysUntilPeriod = Math.ceil((nextPeriodDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="w-full space-y-6">
      {/* Círculo do Ciclo */}
      <div className="relative flex items-center justify-center">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80">
          {/* Círculo de fundo */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-gray-200 dark:text-gray-800"
            />
            {/* Círculo de progresso com gradiente */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={`url(#gradient-${phase})`}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${progress * 2.827} ${282.7 - progress * 2.827}`}
              className="transition-all duration-500"
            />
            <defs>
              <linearGradient id={`gradient-${phase}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={config.gradientStart} />
                <stop offset="100%" stopColor={config.gradientEnd} />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Conteúdo central */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`p-4 rounded-full ${config.bgColor} mb-3`}>
              <Icon className={`w-8 h-8 ${config.textColor}`} />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Dia do ciclo</p>
              <p className={`text-4xl font-bold bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                {currentDay}
              </p>
              <p className="text-sm text-muted-foreground">de {totalDays}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Informações da Fase */}
      <div className={`p-6 rounded-2xl ${config.bgColor} border border-gray-200 dark:border-gray-800`}>
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2 rounded-lg bg-white dark:bg-gray-900`}>
            <Icon className={`w-5 h-5 ${config.textColor}`} />
          </div>
          <div>
            <h3 className={`font-semibold ${config.textColor}`}>Fase {config.name}</h3>
            <p className="text-sm text-muted-foreground">{config.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            Próxima menstruação em <span className="font-semibold text-foreground">{daysUntilPeriod} dias</span>
          </span>
        </div>
      </div>

      {/* Legenda das Fases */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Object.entries(phaseConfig).map(([key, value]) => {
          const PhaseIcon = value.icon;
          const isActive = key === phase;
          
          return (
            <div
              key={key}
              className={`p-3 rounded-xl border transition-all ${
                isActive
                  ? `${value.bgColor} border-current ${value.textColor}`
                  : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800'
              }`}
            >
              <PhaseIcon className={`w-4 h-4 mb-2 ${isActive ? value.textColor : 'text-muted-foreground'}`} />
              <p className={`text-xs font-medium ${isActive ? value.textColor : 'text-muted-foreground'}`}>
                {value.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
