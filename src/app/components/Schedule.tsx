import { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import {
  Sparkles,
  Plus,
  Minus,
  Trash2,
  Brain,
  Calculator,
  CalendarClock,
  CheckCircle2,
  Check,
} from "lucide-react";
import { useApp, usePet } from "../state";

interface FeedingTime {
  id: string;
  time: string;
  quantity: number;
}

export function Schedule() {
  const { smartActive, suggestedRoutine, activateSmart, deactivateSmart } =
    useApp();
  const pet = usePet();

  // "reviewing" = tutor está analisando a rotina sugerida antes de confirmar (SD02)
  const [reviewing, setReviewing] = useState(false);
  const smartOn = smartActive || reviewing;

  const [feedingTimes, setFeedingTimes] = useState<FeedingTime[]>([
    { id: "1", time: "08:00", quantity: 100 },
    { id: "2", time: "18:00", quantity: 100 },
  ]);
  const [selectedDays, setSelectedDays] = useState<Set<string>>(
    new Set(["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"])
  );
  const [saved, setSaved] = useState(false);

  const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  const toggleSmart = (checked: boolean) => {
    if (checked) {
      setReviewing(true); // receberRequisicao(ativarModoInteligente) → exibe rotinaSugerida
    } else {
      setReviewing(false);
      deactivateSmart();
    }
  };

  const confirmRoutine = () => {
    activateSmart(suggestedRoutine); // salvarProgramacao(rotinaConfirmada) (SD02)
    setReviewing(false);
  };

  const toggleDay = (day: string) => {
    const newDays = new Set(selectedDays);
    if (newDays.has(day)) newDays.delete(day);
    else newDays.add(day);
    setSelectedDays(newDays);
  };

  const addFeedingTime = () => {
    const newId = (
      Math.max(...feedingTimes.map((ft) => parseInt(ft.id)), 0) + 1
    ).toString();
    setFeedingTimes([
      ...feedingTimes,
      { id: newId, time: "12:00", quantity: 100 },
    ]);
  };

  const removeFeedingTime = (id: string) => {
    if (feedingTimes.length > 1)
      setFeedingTimes(feedingTimes.filter((ft) => ft.id !== id));
  };

  const updateFeedingTime = (
    id: string,
    field: keyof FeedingTime,
    value: string | number
  ) => {
    setFeedingTimes(
      feedingTimes.map((ft) => (ft.id === id ? { ...ft, [field]: value } : ft))
    );
  };

  const saveManual = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl mb-6">Horários e Modos</h1>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between">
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
            checked={smartOn}
            onCheckedChange={toggleSmart}
            className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-purple-500 transition-colors"
          >
            <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
          </Switch.Root>
        </div>

        {/* Estado ATIVO — rotina confirmada e sincronizada */}
        {smartActive && (
          <div className="mt-4 p-3 bg-purple-50 rounded-xl">
            <div className="flex items-center gap-2 text-purple-900 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <p className="text-sm font-medium">Modo Inteligente ativado</p>
            </div>
            <p className="text-sm text-purple-900 mb-3">
              O sistema ajusta automaticamente horários e porções do {pet.name}.
              Rotina em vigor:
            </p>
            <div className="space-y-1.5">
              {suggestedRoutine.map((r) => (
                <div
                  key={r.time}
                  className="flex items-center justify-between text-sm bg-white/60 rounded-lg px-3 py-1.5"
                >
                  <span className="text-purple-900">{r.time}</span>
                  <span className="text-purple-700">{r.grams} g</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Estado REVISÃO — Sistema Inteligente sugere a rotina (SD02) */}
      {reviewing && !smartActive && (
        <div className="bg-white rounded-2xl shadow-sm border border-purple-200 p-5 mb-6">
          <h2 className="text-lg text-gray-900 mb-1">Rotina recomendada</h2>
          <p className="text-sm text-gray-500 mb-4">
            O Sistema Inteligente analisou o histórico do {pet.name} e sugere a
            rotina abaixo. Confirme para sincronizá-la com o alimentador.
          </p>

          <div className="space-y-2 mb-4">
            <Step
              icon={Brain}
              label="Aprendeu os hábitos"
              detail="14 dias de consumo analisados"
            />
            <Step
              icon={Calculator}
              label="Calculou as porções"
              detail="Baseado no peso e na meta diária"
            />
            <Step
              icon={CalendarClock}
              label="Gerou a rotina"
              detail="3 refeições distribuídas no dia"
            />
          </div>

          <div className="space-y-2 mb-5">
            {suggestedRoutine.map((r) => (
              <div
                key={r.time}
                className="flex items-center justify-between bg-purple-50 rounded-xl px-4 py-3"
              >
                <span className="text-gray-900">{r.time}</span>
                <span className="text-purple-700">{r.grams} g</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => toggleSmart(false)}
              className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Ajustar manualmente
            </button>
            <button
              onClick={confirmRoutine}
              className="flex-1 py-3 rounded-xl bg-purple-500 text-white hover:bg-purple-600 transition-colors"
            >
              Confirmar rotina
            </button>
          </div>
        </div>
      )}

      {/* Estado MANUAL — programação manual de horários */}
      {!smartOn && (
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

          <button
            onClick={saveManual}
            className={`w-full py-4 rounded-2xl shadow-sm transition-colors flex items-center justify-center gap-2 ${
              saved
                ? "bg-green-500 text-white"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-5 h-5" />
                Programação salva!
              </>
            ) : (
              "Salvar Programação"
            )}
          </button>
        </div>
      )}
    </div>
  );
}

function Step({
  icon: Icon,
  label,
  detail,
}: {
  icon: typeof Brain;
  label: string;
  detail: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-purple-600" />
      </div>
      <div>
        <p className="text-sm text-gray-900">{label}</p>
        <p className="text-xs text-gray-500">{detail}</p>
      </div>
    </div>
  );
}
