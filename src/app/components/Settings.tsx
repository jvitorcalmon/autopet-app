import { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import * as Dialog from "@radix-ui/react-dialog";
import * as Collapsible from "@radix-ui/react-collapsible";
import {
  Scale,
  Wifi,
  Bell,
  Clock,
  Trash2,
  PawPrint,
  Plus,
  Nfc,
  UtensilsCrossed,
  Droplet,
  ChevronDown,
  Network,
} from "lucide-react";
import { useApp, type Species } from "../state";

const TRACE: { ui: string; op: string; src: string }[] = [
  { ui: "Início · Alimentar Agora → Dispensar", op: "despejarRacao() / enviarSinaisAtuadores()", src: "SD01 · STM01" },
  { ui: "Início · Cartões de reservatório", op: "detectarNivel() / lerSinaisSensores()", src: "SD03 · BDD" },
  { ui: "Início · Seletor de pet / detecção RFID", op: "identificarPet() / transmitirIdentificador()", src: "SD01 · BDD" },
  { ui: "Horários · Salvar Programação", op: "configurarHorarios() / configurarQuantidadeRacao()", src: "SD02 · UC" },
  { ui: "Horários · Confirmar rotina (Modo IA)", op: "aprenderHabitos()→calcularPorcao()→gerarRotina()→salvarProgramacao()", src: "SD02 · STM02" },
  { ui: "Histórico · Gráficos e análises", op: "gerarRelatorio() / emitirRelatorio()", src: "UC · BDD" },
  { ui: "Alertas · Lista de notificações", op: "receberNotificacao(tipoAlerta)", src: "SD03 · STM01" },
  { ui: "Ajustes · Calibrar Balança", op: "medirPeso()", src: "SD01 · BDD" },
  { ui: "Ajustes · Parear coleira / Adicionar pet", op: "cadastrarPetPorColeira() / cadastrarPet()", src: "BDD" },
  { ui: "Ajustes · Adicionar máquina", op: "cadastrarMaquina()", src: "BDD" },
  { ui: "Ajustes · Reabastecer reservatório", op: "encherReservatorioRacao/Agua() → alertaResolvido", src: "SD03 · UC" },
];

export function Settings() {
  const { pets, addPet, refill, reservoirs } = useApp();

  const [alerts, setAlerts] = useState({
    lowReservoir: true,
    staleFood: true,
    cleaningReminder: false,
  });
  const [showAddPet, setShowAddPet] = useState(false);
  const [showAddMachine, setShowAddMachine] = useState(false);
  const [traceOpen, setTraceOpen] = useState(false);

  // formulário: cadastrar pet por coleira
  const [petName, setPetName] = useState("");
  const [petSpecies, setPetSpecies] = useState<Species>("dog");

  const toggleAlert = (key: keyof typeof alerts) =>
    setAlerts((prev) => ({ ...prev, [key]: !prev[key] }));

  const submitPet = () => {
    const name = petName.trim() || "Novo Pet";
    addPet({
      name,
      species: petSpecies,
      emoji: petSpecies === "cat" ? "🐱" : "🐶",
      collarId: `RFID-${Math.floor(1000 + pets.length * 137).toString(16).toUpperCase()}`,
    });
    setPetName("");
    setShowAddPet(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto pb-6">
      <h1 className="text-2xl mb-6">Ajustes e Alertas</h1>

      <div className="space-y-6">
        {/* Pets / Coleiras RFID */}
        <div>
          <h2 className="text-sm text-gray-500 mb-3">Pets e Coleiras</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {pets.map((p) => (
              <div
                key={p.id}
                className="px-5 py-4 flex items-center justify-between border-b border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg">
                    {p.emoji}
                  </div>
                  <div>
                    <p className="text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500">
                      {p.collarId ? `Coleira ${p.collarId}` : "Sem coleira"}
                    </p>
                  </div>
                </div>
                <Nfc className="w-5 h-5 text-green-500" />
              </div>
            ))}
            <button
              onClick={() => setShowAddPet(true)}
              className="w-full px-5 py-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-blue-600"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Plus className="w-5 h-5 text-blue-600" />
              </div>
              <span>Parear coleira / Adicionar pet</span>
            </button>
          </div>
        </div>

        {/* Dispositivo */}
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
                  <p className="text-sm text-gray-500">Garantir porções precisas</p>
                </div>
              </div>
              <div className="text-gray-400">&gt;</div>
            </button>

            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-gray-900">Conexão Wi-Fi</p>
                  <p className="text-sm text-gray-500">Conectado à Rede Residencial</p>
                </div>
              </div>
              <div className="text-gray-400">&gt;</div>
            </button>

            <button
              onClick={() => setShowAddMachine(true)}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <Network className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="text-left">
                  <p className="text-gray-900">Adicionar máquina</p>
                  <p className="text-sm text-gray-500">Parear novo alimentador</p>
                </div>
              </div>
              <div className="text-gray-400">&gt;</div>
            </button>
          </div>
        </div>

        {/* Reabastecimento dos reservatórios */}
        <div>
          <h2 className="text-sm text-gray-500 mb-3">Reabastecer Reservatórios</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => refill("food")}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start gap-2 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-gray-900">Ração</span>
              <span className="text-xs text-gray-500">Atual: {reservoirs.food}% · marcar cheio</span>
            </button>
            <button
              onClick={() => refill("water")}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start gap-2 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Droplet className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-900">Água</span>
              <span className="text-xs text-gray-500">Atual: {reservoirs.water}% · marcar cheio</span>
            </button>
          </div>
        </div>

        {/* Notificações push */}
        <div>
          <h2 className="text-sm text-gray-500 mb-3">Notificações Push</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <AlertRow
              icon={Bell}
              iconBg="bg-red-100"
              iconFg="text-red-600"
              title="Nível Baixo dos Reservatórios"
              desc="Alertar quando ração ou água estiver baixa"
              checked={alerts.lowReservoir}
              onChange={() => toggleAlert("lowReservoir")}
            />
            <AlertRow
              icon={Clock}
              iconBg="bg-amber-100"
              iconFg="text-amber-600"
              title="Aviso de Alimento Parado"
              desc="Alertar quando comida ficar muito tempo parada"
              checked={alerts.staleFood}
              onChange={() => toggleAlert("staleFood")}
            />
            <AlertRow
              icon={Trash2}
              iconBg="bg-purple-100"
              iconFg="text-purple-600"
              title="Lembrete de Limpeza"
              desc="Lembrete semanal de limpeza do pote"
              checked={alerts.cleaningReminder}
              onChange={() => toggleAlert("cleaningReminder")}
              last
            />
          </div>
        </div>

        {/* Rastreabilidade SysML (apoio à apresentação — Seção 4.2) */}
        <Collapsible.Root open={traceOpen} onOpenChange={setTraceOpen}>
          <Collapsible.Trigger className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-gray-900">Rastreabilidade SysML</p>
                <p className="text-sm text-gray-500">Tela → operação → diagrama</p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform ${
                traceOpen ? "rotate-180" : ""
              }`}
            />
          </Collapsible.Trigger>
          <Collapsible.Content className="mt-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {TRACE.map((t) => (
                <div key={t.ui} className="px-4 py-3">
                  <p className="text-sm text-gray-900">{t.ui}</p>
                  <div className="flex items-center justify-between mt-1 gap-2">
                    <code className="text-[11px] text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded break-all">
                      {t.op}
                    </code>
                    <span className="text-[11px] text-gray-400 whitespace-nowrap">
                      {t.src}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Collapsible.Content>
        </Collapsible.Root>
      </div>

      {/* Dialog: cadastrar pet por coleira */}
      <Dialog.Root open={showAddPet} onOpenChange={setShowAddPet}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-w-md mx-auto shadow-xl">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <Dialog.Title className="text-xl mb-1">Adicionar pet</Dialog.Title>
            <Dialog.Description className="text-sm text-gray-500 mb-5">
              Aproxime a coleira RFID do leitor do alimentador para parear.
            </Dialog.Description>

            <label className="block text-xs text-gray-500 mb-2">Nome</label>
            <input
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Ex.: Rex"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />

            <label className="block text-xs text-gray-500 mb-2">Espécie</label>
            <div className="flex gap-2 mb-5">
              {(["dog", "cat"] as Species[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setPetSpecies(s)}
                  className={`flex-1 py-2 rounded-xl border transition-colors ${
                    petSpecies === s
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 text-gray-600"
                  }`}
                >
                  {s === "dog" ? "🐶 Cão" : "🐱 Gato"}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancelar
                </button>
              </Dialog.Close>
              <button
                onClick={submitPet}
                className="flex-1 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
              >
                <Nfc className="w-4 h-4" />
                Parear coleira
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Dialog: adicionar máquina */}
      <Dialog.Root open={showAddMachine} onOpenChange={setShowAddMachine}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-w-md mx-auto shadow-xl">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <Dialog.Title className="text-xl mb-1">Adicionar máquina</Dialog.Title>
            <Dialog.Description className="text-sm text-gray-500 mb-5">
              O aplicativo localiza o alimentador na rede e o cadastra no
              servidor (cadastrarMaquina).
            </Dialog.Description>
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Wifi className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-gray-900">Feeder-2 encontrado</p>
                <p className="text-xs text-gray-500">Rede Residencial · pronto para parear</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancelar
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button className="flex-1 py-3 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 transition-colors">
                  Cadastrar
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function AlertRow({
  icon: Icon,
  iconBg,
  iconFg,
  title,
  desc,
  checked,
  onChange,
  last,
}: {
  icon: typeof Bell;
  iconBg: string;
  iconFg: string;
  title: string;
  desc: string;
  checked: boolean;
  onChange: () => void;
  last?: boolean;
}) {
  return (
    <div
      className={`px-5 py-4 flex items-center justify-between ${
        last ? "" : "border-b border-gray-100"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconFg}`} />
        </div>
        <div>
          <p className="text-gray-900">{title}</p>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>
      </div>
      <Switch.Root
        checked={checked}
        onCheckedChange={onChange}
        className="w-12 h-7 bg-gray-300 rounded-full relative data-[state=checked]:bg-blue-500 transition-colors flex-shrink-0"
      >
        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-6" />
      </Switch.Root>
    </div>
  );
}
