import { useState } from "react";
import { ChevronDown, Droplet, UtensilsCrossed, Clock } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";

export function Dashboard() {
  const [showFeedNow, setShowFeedNow] = useState(false);
  const [feedAmount, setFeedAmount] = useState(50);

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6">
        <p className="text-gray-600 mb-3">Bom dia!</p>

        <Select.Root defaultValue="neko">
          <Select.Trigger className="flex items-center justify-between w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white text-xl">
                🐱
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Neko</p>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">
                  Coleira conectada
                </span>
              </div>
            </div>
            <Select.Icon>
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <Select.Viewport className="p-2">
                <Select.Item
                  value="neko"
                  className="px-4 py-3 rounded-lg hover:bg-gray-50 cursor-pointer outline-none"
                >
                  <Select.ItemText>Neko</Select.ItemText>
                </Select.Item>
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="mb-6">
        <h2 className="text-sm text-gray-500 mb-3">Status dos Reservatórios</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">Ração</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl text-gray-900">80</span>
              <span className="text-lg text-gray-500">%</span>
            </div>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" style={{ width: "80%" }} />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Droplet className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">Água</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl text-gray-900">60</span>
              <span className="text-lg text-gray-500">%</span>
            </div>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full" style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-sm text-gray-500 mb-3">Próxima Refeição</h2>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-5 rounded-2xl shadow-sm text-white">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm opacity-90">Programado</span>
          </div>
          <p className="text-2xl mb-1">18:00</p>
          <p className="text-sm opacity-90">Porção: 100g</p>
        </div>
      </div>

      <button
        onClick={() => setShowFeedNow(true)}
        className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl shadow-sm transition-colors"
      >
        Alimentar Agora
      </button>

      <Dialog.Root open={showFeedNow} onOpenChange={setShowFeedNow}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-w-md mx-auto shadow-xl">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

            <Dialog.Title className="text-xl mb-6">
              Alimentar Agora
            </Dialog.Title>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Quantidade</span>
                <span className="text-2xl text-gray-900">{feedAmount}g</span>
              </div>

              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                value={[feedAmount]}
                onValueChange={(value) => setFeedAmount(value[0])}
                max={200}
                min={10}
                step={10}
              >
                <Slider.Track className="bg-gray-200 relative grow rounded-full h-2">
                  <Slider.Range className="absolute bg-gradient-to-r from-green-400 to-green-500 rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full border-2 border-green-500 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400" />
              </Slider.Root>

              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>10g</span>
                <span>200g</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancelar
                </button>
              </Dialog.Close>
              <button
                onClick={() => {
                  setShowFeedNow(false);
                }}
                className="flex-1 py-3 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors"
              >
                Dispensar
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
