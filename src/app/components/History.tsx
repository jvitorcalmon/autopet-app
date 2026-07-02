import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { TrendingUp, AlertCircle } from "lucide-react";
import { usePet } from "../state";

const dailyData = [
  { name: "Seg", food: 240, water: 320 },
  { name: "Ter", food: 280, water: 340 },
  { name: "Qua", food: 220, water: 300 },
  { name: "Qui", food: 260, water: 330 },
  { name: "Sex", food: 250, water: 310 },
  { name: "Sáb", food: 230, water: 295 },
  { name: "Dom", food: 270, water: 335 },
];

const weeklyData = [
  { name: "Sem 1", food: 1680, water: 2240 },
  { name: "Sem 2", food: 1750, water: 2310 },
  { name: "Sem 3", food: 1620, water: 2150 },
  { name: "Sem 4", food: 1710, water: 2280 },
];

export function History() {
  const pet = usePet();
  const [view, setView] = useState<"daily" | "weekly">("daily");

  const data = view === "daily" ? dailyData : weeklyData;
  const isHealthy = true;

  return (
    <div className="p-4 max-w-md mx-auto pb-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">Histórico de Consumo</h1>

        <ToggleGroup.Root
          type="single"
          value={view}
          onValueChange={(value) => value && setView(value as "daily" | "weekly")}
          className="inline-flex bg-gray-100 rounded-lg p-1"
        >
          <ToggleGroup.Item
            value="daily"
            className="px-4 py-2 rounded-md text-sm data-[state=on]:bg-white data-[state=on]:shadow-sm transition-all"
          >
            Diário
          </ToggleGroup.Item>
          <ToggleGroup.Item
            value="weekly"
            className="px-4 py-2 rounded-md text-sm data-[state=on]:bg-white data-[state=on]:shadow-sm transition-all"
          >
            Semanal
          </ToggleGroup.Item>
        </ToggleGroup.Root>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
            />
            <YAxis
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "12px",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "14px", paddingTop: "16px" }}
            />
            <Bar dataKey="food" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Ração (g)" />
            <Bar dataKey="water" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Água (ml)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm text-gray-500">Análises</h2>

        {isHealthy ? (
          <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-green-900 mb-1">Dentro do esperado</p>
              <p className="text-sm text-green-700">
                Os padrões de consumo do {pet.name} estão saudáveis e
                consistentes com as semanas anteriores.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-amber-900 mb-1">Abaixo da média</p>
              <p className="text-sm text-amber-700">
                O consumo de ração está 15% menor que o habitual esta semana.
                Considere consultar seu veterinário se isto continuar.
              </p>
            </div>
          </div>
        )}

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm text-gray-600 mb-3">Resumo da Semana</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Média Ração</p>
              <p className="text-2xl text-gray-900">250g</p>
              <p className="text-xs text-green-600 mt-1">+5% vs semana anterior</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Média Água</p>
              <p className="text-2xl text-gray-900">320ml</p>
              <p className="text-xs text-green-600 mt-1">+3% vs semana anterior</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
