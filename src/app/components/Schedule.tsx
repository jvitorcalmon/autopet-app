import { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { Sparkles, Plus, Minus, Trash2 } from "lucide-react";

interface FeedingTime {
  id: string;
  time: string;
  quantity: number;
}

export function Schedule() {
  const [mode, setMode] = useState<"smart" | "manual">("smart");
  const [feedingTimes, setFeedingTimes] = useState<FeedingTime[]>([
    { id: "1", time: "08:00", quantity: 100 },
    { id: "2", time: "18:00", quantity: 100 },
  ]);
  const [selectedDays, setSelectedDays] = useState<Set<string>>(
    new Set(["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"])
  );

  const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  const toggleDay = (day: string) => {
    const newDays = new Set(selectedDays);
    if (newDays.has(day)) {
      newDays.delete(day);
    } else {
      newDays.add(day);
    }
    setSelectedDays(newDays);
  };

  const addFeedingTime = () => {
    const newId = (Math.max(...feedingTimes.map((ft) => parseInt(ft.id)), 0) + 1).toString();
    setFeedingTimes([
      ...feedingTimes,
      { id: newId, time: "12:00", quantity: 100 },
    ]);
  };

  const removeFeedingTime = (id: string) => {
    if (feedingTimes.length > 1) {
      setFeedingTimes(feedingTimes.filter((ft) => ft.id !== id));
    }
  };

  const updateFeedingTime = (id: string, field: keyof FeedingTime, value: string | number) => {
    setFeedingTimes(
      feedingTimes.map((ft) =>
        ft.id === id ? { ...ft, [field]: value } : ft
      )
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl mb-6">Horários e Modos</h1>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-900">Modo Inteligente</p>
              <p className="text-xs text-gray-500">IA analisa hábitos alimentares</p>
            </div>
          </div>
          <Switch.Root
            checked={mode === "smart"}
            onCheckedChange={(checked) => setMode(checked ? "smart" : "manual")}
            className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-purple-500 transition-colors"
          >
            <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
          </Switch.Root>
        </div>

        {mode === "smart" && (
          <div className="mt-4 p-3 bg-purple-50 rounded-xl">
            <p className="text-sm text-purple-900">
              Modo inteligente ativo. O sistema ajustará automaticamente os
              horários e porções com base nos padrões alimentares do Neko.
            </p>
          </div>
        )}
      </div>

      {mode === "manual" && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-600 mb-3">
              Dias da Semana
            </label>
            <div className="flex gap-2 flex-wrap">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`w-12 h-12 rounded-full transition-all ${
                    selectedDays.has(day)
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-white text-gray-500 border border-gray-200"
                  }`}
                >
                  {day.slice(0, 1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-gray-600">
                Horários de Alimentação
              </label>
              <button
                onClick={addFeedingTime}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </div>

            <div className="space-y-3">
              {feedingTimes.map((feedingTime, index) => (
                <div
                  key={feedingTime.id}
                  className="bg-white p-4 rounded-xl border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600">
                      Refeição {index + 1}
                    </span>
                    {feedingTimes.length > 1 && (
                      <button
                        onClick={() => removeFeedingTime(feedingTime.id)}
                        className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-gray-500" />
                      </button>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="block text-xs text-gray-500 mb-2">
                      Horário
                    </label>
                    <input
                      type="time"
                      value={feedingTime.time}
                      onChange={(e) =>
                        updateFeedingTime(feedingTime.id, "time", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-2">
                      Quantidade
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateFeedingTime(
                            feedingTime.id,
                            "quantity",
                            Math.max(10, feedingTime.quantity - 10)
                          )
                        }
                        className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>

                      <div className="flex-1 text-center">
                        <div className="text-2xl text-gray-900">
                          {feedingTime.quantity}
                        </div>
                        <div className="text-xs text-gray-500">gramas</div>
                      </div>

                      <button
                        onClick={() =>
                          updateFeedingTime(
                            feedingTime.id,
                            "quantity",
                            Math.min(300, feedingTime.quantity + 10)
                          )
                        }
                        className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full transition-all"
                        style={{
                          width: `${(feedingTime.quantity / 300) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-2xl shadow-sm transition-colors">
            Salvar Programação
          </button>
        </div>
      )}
    </div>
  );
}
