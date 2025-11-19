"use client";

import { Insight } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Sparkles, TrendingUp, Lightbulb, AlertCircle } from "lucide-react";

const mockInsights: Insight[] = [
  {
    id: "1",
    userId: "user1",
    type: "pattern",
    title: "Padrão identificado",
    description: "Você costuma ter dor de cabeça 2 dias antes da menstruação. Considere se hidratar mais nesses dias.",
    confidence: 85,
    relatedPhase: "luteal",
    createdAt: new Date(),
    isRead: false
  },
  {
    id: "2",
    userId: "user1",
    type: "prediction",
    title: "Previsão de energia",
    description: "Nos próximos 3 dias você terá mais energia. Ótimo momento para exercícios intensos!",
    confidence: 92,
    relatedPhase: "follicular",
    createdAt: new Date(),
    isRead: false
  },
  {
    id: "3",
    userId: "user1",
    type: "tip",
    title: "Dica personalizada",
    description: "Seu humor melhora quando você dorme mais de 7 horas. Tente manter essa rotina.",
    confidence: 78,
    createdAt: new Date(),
    isRead: true
  }
];

const insightConfig = {
  pattern: {
    icon: TrendingUp,
    color: "from-blue-400 to-cyan-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    textColor: "text-blue-600 dark:text-blue-400"
  },
  prediction: {
    icon: Sparkles,
    color: "from-purple-400 to-pink-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    textColor: "text-purple-600 dark:text-purple-400"
  },
  tip: {
    icon: Lightbulb,
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/20",
    textColor: "text-amber-600 dark:text-amber-400"
  },
  alert: {
    icon: AlertCircle,
    color: "from-red-400 to-pink-500",
    bgColor: "bg-red-50 dark:bg-red-950/20",
    textColor: "text-red-600 dark:text-red-400"
  }
};

export function InsightsPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Seus Insights</h2>
          <p className="text-sm text-muted-foreground">Descobertas personalizadas sobre você</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium">
          <Sparkles className="w-4 h-4" />
          IA Ativa
        </div>
      </div>

      <div className="space-y-4">
        {mockInsights.map(insight => {
          const config = insightConfig[insight.type];
          const Icon = config.icon;

          return (
            <Card
              key={insight.id}
              className={`p-5 transition-all hover:shadow-lg ${
                !insight.isRead ? "border-2 border-purple-200 dark:border-purple-900" : ""
              }`}
            >
              <div className="flex gap-4">
                <div className={`p-3 rounded-xl ${config.bgColor} h-fit`}>
                  <Icon className={`w-5 h-5 ${config.textColor}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold">{insight.title}</h3>
                    {!insight.isRead && (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400">
                        Novo
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <div className="w-full max-w-[100px] h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${config.color}`}
                          style={{ width: `${insight.confidence}%` }}
                        />
                      </div>
                      <span>{insight.confidence}% confiança</span>
                    </div>
                    {insight.relatedPhase && (
                      <span className="capitalize">Fase {insight.relatedPhase}</span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
