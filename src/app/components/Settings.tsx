import { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { Scale, Wifi, Bell, Droplet, Clock, Trash2 } from "lucide-react";

export function Settings() {
  const [alerts, setAlerts] = useState({
    lowReservoir: true,
    staleFood: true,
    cleaningReminder: false,
  });

  const toggleAlert = (key: keyof typeof alerts) => {
    setAlerts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-4 max-w-md mx-auto pb-6">
      <h1 className="text-2xl mb-6">Ajustes e Alertas</h1>

      <div className="space-y-6">
        <div>
          <h2 className="text-sm text-gray-500 mb-3">Configurações do Dispositivo</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-gray-900">Calibrar Balança</p>
                  <p className="text-sm text-gray-500">
                    Garantir porções precisas
                  </p>
                </div>
              </div>
              <div className="text-gray-400">&gt;</div>
            </button>

            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-gray-900">Conexão Wi-Fi</p>
                  <p className="text-sm text-gray-500">
                    Conectado à Rede Residencial
                  </p>
                </div>
              </div>
              <div className="text-gray-400">&gt;</div>
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-sm text-gray-500 mb-3">Notificações Push</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-gray-900">Nível Baixo dos Reservatórios</p>
                  <p className="text-sm text-gray-500">
                    Alertar quando ração ou água estiver baixa
                  </p>
                </div>
              </div>
              <Switch.Root
                checked={alerts.lowReservoir}
                onCheckedChange={() => toggleAlert("lowReservoir")}
                className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-blue-500 transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
              </Switch.Root>
            </div>

            <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-gray-900">Aviso de Alimento Parado</p>
                  <p className="text-sm text-gray-500">
                    Alertar quando comida ficar muito tempo parada
                  </p>
                </div>
              </div>
              <Switch.Root
                checked={alerts.staleFood}
                onCheckedChange={() => toggleAlert("staleFood")}
                className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-blue-500 transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
              </Switch.Root>
            </div>

            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-900">Lembrete de Limpeza</p>
                  <p className="text-sm text-gray-500">
                    Lembrete semanal de limpeza do pote
                  </p>
                </div>
              </div>
              <Switch.Root
                checked={alerts.cleaningReminder}
                onCheckedChange={() => toggleAlert("cleaningReminder")}
                className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-blue-500 transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
              </Switch.Root>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
          <p className="text-sm text-blue-900">
            <strong>Dica:</strong> Ative todas as notificações para se manter
            informado sobre o horário de alimentação do seu pet e o status do dispositivo.
          </p>
        </div>
      </div>
    </div>
  );
}
