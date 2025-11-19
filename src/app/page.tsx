"use client";

import { useState } from "react";
import { Moon, Calendar, BookOpen, Sparkles, MessageCircle, Heart, Settings, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockProfile, mockCurrentCycle, mockInsights, getCyclePhase, isFertileDay } from "@/lib/mock-data";

export default function LunaApp() {
  const [activeTab, setActiveTab] = useState("home");

  // Calculate current cycle day
  const today = new Date();
  const cycleStartDate = mockCurrentCycle.startDate;
  const daysSinceStart = Math.floor((today.getTime() - cycleStartDate.getTime()) / (1000 * 60 * 60 * 24));
  const currentDay = daysSinceStart + 1;
  const currentPhase = getCyclePhase(currentDay);
  const isCurrentlyFertile = isFertileDay(currentDay);
  const daysUntilPeriod = mockCurrentCycle.lengthDays - currentDay;

  // Phase information
  const phaseInfo = {
    menstrual: { name: "Menstrual", emoji: "🩸", color: "from-red-400 to-pink-500", description: "Período menstrual" },
    follicular: { name: "Folicular", emoji: "🌱", color: "from-pink-400 to-purple-400", description: "Fase de crescimento" },
    ovulatory: { name: "Ovulatória", emoji: "✨", color: "from-purple-400 to-blue-400", description: "Período fértil" },
    luteal: { name: "Lútea", emoji: "🌙", color: "from-blue-400 to-cyan-400", description: "Fase pré-menstrual" },
  };

  const currentPhaseInfo = phaseInfo[currentPhase];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-pink-950/20">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-gray-950/80 border-b border-purple-100 dark:border-purple-900/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl luna-gradient animate-pulse-glow">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold luna-gradient-text">Luna</h1>
                <p className="text-xs text-muted-foreground">Seu ciclo, sua saúde</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab Navigation */}
          <TabsList className="grid w-full grid-cols-5 mb-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm h-auto p-1">
            <TabsTrigger value="home" className="data-[state=active]:luna-gradient data-[state=active]:text-white flex-col gap-1 py-2">
              <Calendar className="w-4 h-4" />
              <span className="text-xs">Início</span>
            </TabsTrigger>
            <TabsTrigger value="log" className="data-[state=active]:luna-gradient data-[state=active]:text-white flex-col gap-1 py-2">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs">Registrar</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="data-[state=active]:luna-gradient data-[state=active]:text-white flex-col gap-1 py-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs">Insights</span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:luna-gradient data-[state=active]:text-white flex-col gap-1 py-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Análises</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="data-[state=active]:luna-gradient data-[state=active]:text-white flex-col gap-1 py-2">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">Chat</span>
            </TabsTrigger>
          </TabsList>

          {/* HOME TAB */}
          <TabsContent value="home" className="space-y-6 mt-0">
            {/* Welcome Card */}
            <Card className={`border-0 bg-gradient-to-br ${currentPhaseInfo.color} text-white shadow-2xl`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">Olá, {mockProfile.name.split(" ")[0]}! 👋</CardTitle>
                    <CardDescription className="text-white/90">
                      Como você está se sentindo hoje?
                    </CardDescription>
                  </div>
                  <div className="text-4xl">{currentPhaseInfo.emoji}</div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="text-sm font-medium">Fase {currentPhaseInfo.name}</span>
                  </div>
                  {isCurrentlyFertile && (
                    <Badge className="bg-white/20 text-white border-white/30">
                      🌟 Período Fértil
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Cycle Overview */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Card className="luna-card border-0">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-1">Dia do Ciclo</p>
                  <p className="text-3xl font-bold luna-gradient-text">{currentDay}</p>
                  <p className="text-xs text-muted-foreground mt-1">de {mockCurrentCycle.lengthDays} dias</p>
                </CardContent>
              </Card>

              <Card className="luna-card border-0">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-1">Próxima em</p>
                  <p className="text-3xl font-bold text-pink-500">{daysUntilPeriod}</p>
                  <p className="text-xs text-muted-foreground mt-1">dias</p>
                </CardContent>
              </Card>

              <Card className="luna-card border-0">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-1">Registros</p>
                  <p className="text-3xl font-bold text-blue-500">23</p>
                  <p className="text-xs text-muted-foreground mt-1">este mês</p>
                </CardContent>
              </Card>

              <Card className="luna-card border-0">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-1">Insights</p>
                  <p className="text-3xl font-bold text-purple-500">{mockInsights.filter(i => !i.isRead).length}</p>
                  <p className="text-xs text-muted-foreground mt-1">novos</p>
                </CardContent>
              </Card>
            </div>

            {/* Calendar Visual */}
            <Card className="luna-card border-0">
              <CardHeader>
                <CardTitle>Calendário do Ciclo</CardTitle>
                <CardDescription>Visualize seu ciclo menstrual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 28 }, (_, i) => {
                    const day = i + 1;
                    const phase = getCyclePhase(day);
                    const isFertile = isFertileDay(day);
                    const isToday = day === currentDay;
                    const phaseColor = phaseInfo[phase].color;

                    return (
                      <div
                        key={day}
                        className={`
                          aspect-square rounded-lg flex items-center justify-center text-sm font-medium
                          transition-all duration-200 hover:scale-110
                          ${isToday 
                            ? `bg-gradient-to-br ${phaseColor} text-white shadow-lg ring-2 ring-purple-500 ring-offset-2` 
                            : isFertile
                            ? "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                          }
                        `}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-red-400 to-pink-500" />
                    <span>Menstrual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-pink-400 to-purple-400" />
                    <span>Folicular</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-purple-400 to-blue-400" />
                    <span>Ovulatória</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-400 to-cyan-400" />
                    <span>Lútea</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Button
                onClick={() => setActiveTab("log")}
                className="h-16 luna-button-primary"
                size="lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Registrar Hoje
              </Button>
              <Button
                onClick={() => setActiveTab("chat")}
                variant="outline"
                className="h-16 border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-950/20"
                size="lg"
              >
                <MessageCircle className="w-5 h-5 mr-2 text-purple-500" />
                Conversar com Luna
              </Button>
            </div>

            {/* Modo Casal CTA */}
            <Card className="luna-card border-0 bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-950/20 dark:to-purple-950/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">Modo Casal</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Compartilhe informações com seu parceiro e recebam dicas juntos
                    </p>
                    <Button size="sm" className="luna-button-primary">
                      Ativar Modo Casal
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LOG TAB */}
          <TabsContent value="log" className="space-y-6 mt-0">
            <Card className="luna-card border-0">
              <CardHeader>
                <CardTitle>Registro de Hoje</CardTitle>
                <CardDescription>
                  {today.toLocaleDateString("pt-BR", { 
                    weekday: "long", 
                    year: "numeric", 
                    month: "long", 
                    day: "numeric" 
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Fluxo Menstrual</label>
                  <div className="grid grid-cols-5 gap-2">
                    {["Nenhum", "Leve", "Médio", "Intenso", "Escape"].map((flow) => (
                      <Button
                        key={flow}
                        variant="outline"
                        className="h-auto py-3 flex-col gap-1"
                      >
                        <span className="text-lg">💧</span>
                        <span className="text-xs">{flow}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Como você está se sentindo?</label>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {[
                      { emoji: "😊", label: "Feliz" },
                      { emoji: "😢", label: "Triste" },
                      { emoji: "😰", label: "Ansiosa" },
                      { emoji: "😤", label: "Irritada" },
                      { emoji: "⚡", label: "Energética" },
                      { emoji: "😌", label: "Calma" },
                      { emoji: "😫", label: "Estressada" },
                    ].map((mood) => (
                      <Button
                        key={mood.label}
                        variant="outline"
                        className="h-auto py-3 flex-col gap-1"
                      >
                        <span className="text-2xl">{mood.emoji}</span>
                        <span className="text-xs">{mood.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Sintomas</label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      "Cólica",
                      "Dor de Cabeça",
                      "Inchaço",
                      "Acne",
                      "Sensibilidade nos Seios",
                      "Fadiga",
                      "Náusea",
                      "Dor nas Costas",
                      "Desejos Alimentares",
                    ].map((symptom) => (
                      <Button
                        key={symptom}
                        variant="outline"
                        className="justify-start"
                      >
                        {symptom}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Sono (horas)</label>
                    <input
                      type="number"
                      placeholder="8"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Exercício (min)</label>
                    <input
                      type="number"
                      placeholder="30"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Água (ml)</label>
                    <input
                      type="number"
                      placeholder="2000"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Notas (opcional)</label>
                  <textarea
                    placeholder="Como foi seu dia? Algo importante aconteceu?"
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg border border-input bg-background resize-none"
                  />
                </div>

                <Button className="w-full luna-button-primary" size="lg">
                  Salvar Registro
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* INSIGHTS TAB */}
          <TabsContent value="insights" className="space-y-6 mt-0">
            <Card className="luna-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Seus Insights Personalizados
                </CardTitle>
                <CardDescription>
                  Descobertas da IA sobre seu ciclo e saúde
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockInsights.map((insight) => (
                  <Card
                    key={insight.id}
                    className={`
                      border-l-4 transition-all hover:shadow-md
                      ${insight.priority === "high" ? "border-l-red-500 bg-red-50 dark:bg-red-950/20" : ""}
                      ${insight.priority === "medium" ? "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20" : ""}
                      ${insight.priority === "low" ? "border-l-blue-500 bg-blue-50 dark:bg-blue-950/20" : ""}
                      ${insight.isRead ? "opacity-60" : ""}
                    `}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {insight.type === "pattern" && "📊 Padrão"}
                              {insight.type === "prediction" && "🔮 Previsão"}
                              {insight.type === "tip" && "💡 Dica"}
                              {insight.type === "alert" && "⚠️ Alerta"}
                            </Badge>
                            {!insight.isRead && (
                              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                            )}
                          </div>
                          <h4 className="font-semibold mb-1">{insight.title}</h4>
                          <p className="text-sm text-muted-foreground">{insight.description}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(insight.createdAt).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Premium CTA */}
            <Card className="border-0 bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-2xl">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">Desbloqueie Insights Avançados</h3>
                    <p className="text-amber-100 mb-4">
                      Previsões hormonais, análises profundas, modo casal e muito mais!
                    </p>
                    <Button className="bg-white text-orange-500 hover:bg-orange-50">
                      Assinar Premium - R$ 19,90/mês
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ANALYSIS TAB */}
          <TabsContent value="analysis" className="space-y-6 mt-0">
            <Card className="luna-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Análises e Gráficos
                </CardTitle>
                <CardDescription>
                  Visualize padrões e tendências do seu ciclo
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Chart Placeholder */}
                <div>
                  <h4 className="font-semibold mb-3">Variação de Humor</h4>
                  <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Gráfico de humor ao longo do ciclo</p>
                  </div>
                </div>

                {/* Energy Chart Placeholder */}
                <div>
                  <h4 className="font-semibold mb-3">Níveis de Energia</h4>
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Gráfico de energia ao longo do ciclo</p>
                  </div>
                </div>

                {/* Symptoms Frequency */}
                <div>
                  <h4 className="font-semibold mb-3">Sintomas Mais Frequentes</h4>
                  <div className="space-y-3">
                    {[
                      { name: "Cólica", count: 12, color: "bg-red-500" },
                      { name: "Fadiga", count: 8, color: "bg-blue-500" },
                      { name: "Inchaço", count: 6, color: "bg-purple-500" },
                      { name: "Dor de Cabeça", count: 4, color: "bg-pink-500" },
                    ].map((symptom) => (
                      <div key={symptom.name}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">{symptom.name}</span>
                          <span className="text-sm text-muted-foreground">{symptom.count}x</span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${symptom.color}`}
                            style={{ width: `${(symptom.count / 12) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CHAT TAB */}
          <TabsContent value="chat" className="space-y-6 mt-0">
            <Card className="luna-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-purple-500" />
                  Chat com Luna
                </CardTitle>
                <CardDescription>
                  Tire suas dúvidas e receba conselhos personalizados
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Chat Messages */}
                <div className="space-y-4 mb-4 h-96 overflow-y-auto">
                  {/* Luna Message */}
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full luna-gradient flex items-center justify-center flex-shrink-0">
                      <Moon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 dark:bg-purple-950/30 rounded-2xl rounded-tl-none p-4">
                        <p className="text-sm">
                          Olá! Sou a Luna, sua assistente de saúde feminina. Como posso te ajudar hoje? 💜
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 ml-2">Agora</p>
                    </div>
                  </div>

                  {/* User Message Example */}
                  <div className="flex gap-3 justify-end">
                    <div className="flex-1">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl rounded-tr-none p-4 ml-auto max-w-[80%]">
                        <p className="text-sm">
                          Por que estou me sentindo mais cansada nos últimos dias?
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 mr-2 text-right">Há 2 minutos</p>
                    </div>
                  </div>

                  {/* Luna Response */}
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full luna-gradient flex items-center justify-center flex-shrink-0">
                      <Moon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 dark:bg-purple-950/30 rounded-2xl rounded-tl-none p-4">
                        <p className="text-sm">
                          Você está na fase lútea do seu ciclo, que é quando os níveis de progesterona estão mais altos. 
                          Isso pode causar fadiga e sonolência. É completamente normal! 
                          <br /><br />
                          Algumas dicas:
                          <br />• Durma pelo menos 8 horas
                          <br />• Mantenha-se hidratada
                          <br />• Faça exercícios leves
                          <br />• Evite cafeína à noite
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 ml-2">Há 1 minuto</p>
                    </div>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Digite sua mensagem..."
                    className="flex-1 px-4 py-3 rounded-full border border-input bg-background"
                  />
                  <Button size="icon" className="luna-button-primary rounded-full w-12 h-12">
                    <MessageCircle className="w-5 h-5" />
                  </Button>
                </div>

                {/* Suggested Questions */}
                <div className="mt-4">
                  <p className="text-xs text-muted-foreground mb-2">Perguntas sugeridas:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Quando vou ovular?",
                      "Como aliviar cólicas?",
                      "O que é TPM?",
                      "Posso engravidar hoje?",
                    ].map((question) => (
                      <Button
                        key={question}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-t border-purple-100 dark:border-purple-900/30 py-3">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs text-muted-foreground">
            Luna - Sua saúde feminina em primeiro lugar 💜
          </p>
        </div>
      </footer>
    </div>
  );
}
