"use client";

import { useState } from "react";
import { FlowIntensity, Mood, Symptom } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Droplet, Smile, Activity, Save } from "lucide-react";

const flowOptions: { value: FlowIntensity; label: string; color: string }[] = [
  { value: "none", label: "Nenhum", color: "bg-gray-200 dark:bg-gray-800" },
  { value: "light", label: "Leve", color: "bg-pink-200 dark:bg-pink-900" },
  { value: "medium", label: "Médio", color: "bg-pink-400 dark:bg-pink-700" },
  { value: "heavy", label: "Intenso", color: "bg-red-500 dark:bg-red-700" }
];

const moodOptions: { value: Mood; label: string; emoji: string }[] = [
  { value: "happy", label: "Feliz", emoji: "😊" },
  { value: "sad", label: "Triste", emoji: "😢" },
  { value: "irritated", label: "Irritada", emoji: "😤" },
  { value: "anxious", label: "Ansiosa", emoji: "😰" },
  { value: "energetic", label: "Energética", emoji: "⚡" },
  { value: "tired", label: "Cansada", emoji: "😴" },
  { value: "calm", label: "Calma", emoji: "😌" }
];

const symptomOptions: { value: Symptom; label: string }[] = [
  { value: "cramps", label: "Cólicas" },
  { value: "headache", label: "Dor de cabeça" },
  { value: "backache", label: "Dor nas costas" },
  { value: "bloating", label: "Inchaço" },
  { value: "acne", label: "Acne" },
  { value: "breast_tenderness", label: "Sensibilidade nos seios" },
  { value: "nausea", label: "Náusea" },
  { value: "fatigue", label: "Fadiga" }
];

export function DailyLogForm() {
  const [flow, setFlow] = useState<FlowIntensity>("none");
  const [selectedMoods, setSelectedMoods] = useState<Mood[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [saved, setSaved] = useState(false);

  const toggleMood = (mood: Mood) => {
    setSelectedMoods(prev =>
      prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]
    );
  };

  const toggleSymptom = (symptom: Symptom) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSave = () => {
    // Aqui você salvaria os dados no backend
    console.log({ flow, moods: selectedMoods, symptoms: selectedSymptoms });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Fluxo Menstrual */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Droplet className="w-5 h-5 text-pink-500" />
          <h3 className="font-semibold">Fluxo Menstrual</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {flowOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFlow(option.value)}
              className={`p-4 rounded-xl border-2 transition-all ${
                flow === option.value
                  ? "border-purple-500 bg-purple-50 dark:bg-purple-950/20"
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
              }`}
            >
              <div className={`w-8 h-8 rounded-full ${option.color} mx-auto mb-2`} />
              <p className="text-sm font-medium">{option.label}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Humor */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Smile className="w-5 h-5 text-purple-500" />
          <h3 className="font-semibold">Como você está se sentindo?</h3>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
          {moodOptions.map(option => (
            <button
              key={option.value}
              onClick={() => toggleMood(option.value)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedMoods.includes(option.value)
                  ? "border-purple-500 bg-purple-50 dark:bg-purple-950/20"
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
              }`}
            >
              <div className="text-3xl mb-2">{option.emoji}</div>
              <p className="text-xs font-medium">{option.label}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Sintomas */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-blue-500" />
          <h3 className="font-semibold">Sintomas</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {symptomOptions.map(option => (
            <button
              key={option.value}
              onClick={() => toggleSymptom(option.value)}
              className={`p-3 rounded-xl border-2 transition-all text-left ${
                selectedSymptoms.includes(option.value)
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
              }`}
            >
              <p className="text-sm font-medium">{option.label}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Botão Salvar */}
      <Button
        onClick={handleSave}
        className="w-full h-12 text-base bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
      >
        <Save className="w-5 h-5 mr-2" />
        {saved ? "Salvo com sucesso!" : "Salvar registro de hoje"}
      </Button>
    </div>
  );
}
