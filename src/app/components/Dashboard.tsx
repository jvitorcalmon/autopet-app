import { useState } from "react";
import {
  ChevronDown,
  Droplet,
  UtensilsCrossed,
  Clock,
  CheckCircle2,
  ScanLine,
  AlertTriangle,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import { Link } from "react-router";
import { useApp, usePet } from "../state";

const LOW_LEVEL = 25;

export function Dashboard() {
  const { pets, selectedPetId, selectPet, reservoirs, lastDetection, feedNow } =
    useApp();
  const pet = usePet();

  const [showFeedNow, setShowFeedNow] = useState(false);
  const [feedAmount, setFeedAmount] = useState(50);
  const [dispensed, setDispensed] = useState(false);

  const detectedPet = pets.find((p) => p.id === lastDetection?.petId);

  const closeFeed = () => {
    setShowFeedNow(false);
    // reinicia o estado da "tela de resposta" após a animação de fechamento
    setTimeout(() => setDispensed(false), 200);
  };

  const confirmDispense = () => {
    feedNow(feedAmount); // → despejarRacao() / enviarSinaisAtuadores() (SD01)
    setDispensed(true);
  };

  const lowFood = reservoirs.food <= LOW_LEVEL;
  const lowWater = reservoirs.water <= LOW_LEVEL;

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6">
        <p className="text-gray-600 mb-3">Bom dia!</p>

        <Select.Root value={selectedPetId} onValueChange={selectPet}>
          <Select.Trigger className="flex items-center justify-between w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white text-xl">
                {pet.emoji}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">{pet.name}</p>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                    pet.collarId
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {pet.collarId ? "Coleira conectada" : "Sem coleira"}
                </span>
              </div>
            </div>
            <Select.Icon>
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={6}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden min-w-[240px]"
            >
              <Select.Viewport className="p-2">
                {pets.map((p) => (
                  <Select.Item
                    key={p.id}
                    value={p.id}
                    className="px-4 py-3 rounded-lg hover:bg-gray-50 cursor-pointer outline-none flex items-center gap-2"
                  >
                    <span>{p.emoji}</span>
                    <Select.ItemText>{p.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>

        {/* Última leitura da Coleira RFID — SD01: identificarPet() */}
        {detectedPet && (
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 px-1">
            <ScanLine className="w-4 h-4 text-green-500" />
            <span>
              Última detecção RFID: <strong>{detectedPet.name}</strong> às{" "}
              {lastDetection?.time}
            </span>
          </div>
        )}
      </div>

      {(lowFood || lowWater) && (
        <Link
          to="/notifications"
          className="mb-6 flex items-center gap-3 bg-amber-50 border border-amber-200 p-3 rounded-2xl"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800 flex-1">
            Nível baixo de {lowFood ? "ração" : ""}
            {lowFood && lowWater ? " e água" : lowWater ? "água" : ""}. Toque
            para ver os alertas.
          </p>
          <ChevronDown className="w-4 h-4 -rotate-90 text-amber-500" />
        </Link>
      )}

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
              <span
                className={`text-3xl ${
                  lowFood ? "text-red-500" : "text-gray-900"
                }`}
              >
                {reservoirs.food}
              </span>
              <span className="text-lg text-gray-500">%</span>
            </div>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  lowFood
                    ? "bg-gradient-to-r from-red-400 to-red-500"
                    : "bg-gradient-to-r from-amber-400 to-amber-500"
                }`}
                style={{ width: `${reservoirs.food}%` }}
              />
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
              <span
                className={`text-3xl ${
                  lowWater ? "text-red-500" : "text-gray-900"
                }`}
              >
                {reservoirs.water}
              </span>
              <span className="text-lg text-gray-500">%</span>
            </div>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  lowWater
                    ? "bg-gradient-to-r from-red-400 to-red-500"
                    : "bg-gradient-to-r from-blue-400 to-blue-500"
                }`}
                style={{ width: `${reservoirs.water}%` }}
              />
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
          <p className="text-2xl mb-1">18:30</p>
          <p className="text-sm opacity-90">Porção: 90g</p>
        </div>
      </div>

      <button
        onClick={() => setShowFeedNow(true)}
        className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl shadow-sm transition-colors"
      >
        Alimentar Agora
      </button>

      <Dialog.Root
        open={showFeedNow}
        onOpenChange={(o) => (o ? setShowFeedNow(true) : closeFeed())}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-w-md mx-auto shadow-xl">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

            {!dispensed ? (
              <>
                <Dialog.Title className="text-xl mb-6">
                  Alimentar Agora
                </Dialog.Title>

                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600">Quantidade</span>
                    <span className="text-2xl text-gray-900">
                      {feedAmount}g
                    </span>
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
                    onClick={confirmDispense}
                    className="flex-1 py-3 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors"
                  >
                    Dispensar
                  </button>
                </div>
              </>
            ) : (
              // Tela de resposta (Seção 4.2): confirmação do despejo
              <div className="text-center py-4">
                <Dialog.Title className="sr-only">
                  Ração dispensada
                </Dialog.Title>
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9 text-green-600" />
                </div>
                <p className="text-xl text-gray-900 mb-1">Ração dispensada!</p>
                <p className="text-sm text-gray-600 mb-6">
                  {feedAmount} g liberados para {pet.name}. A confirmação foi
                  registrada no histórico.
                </p>
                <button
                  onClick={closeFeed}
                  className="w-full py-3 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                >
                  Concluir
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
