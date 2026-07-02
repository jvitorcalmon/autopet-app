import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Estado compartilhado do protótipo.
 *
 * Cada campo/ação abaixo tem correspondência direta com operações declaradas
 * nos diagramas SysML (BDD/IBD) e nos diagramas comportamentais (STM/SD) do
 * relatório do Trabalho 2 — atendendo à Seção 4.2 (Mapeamento de Componentes).
 */

export type Species = "cat" | "dog";

export interface Pet {
  id: string;
  name: string;
  emoji: string;
  species: Species;
  /** identificador transmitido pela Coleira RFID (BDD: Coleira RFID.identificador) */
  collarId: string | null;
}

export type NotificationKind =
  | "food-low" // enviarAlertaPoucaRacao()  (SD03 / STM01 Alertando)
  | "water-low" // enviarAlertaPoucaAgua()   (SD03)
  | "resolved" // receberNotificacao(alertaResolvido) (SD03)
  | "fed" // despejarRacao() concluído (SD01 / STM01 Dispensando)
  | "smart" // gerarRotina() / Modo Inteligente (SD02 / STM02)
  | "blocked"; // [Pet Autorizado == false] (SD01 / STM01 ProcessandoTag)

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  time: string;
  read: boolean;
  /** operação do diagrama comportamental que originou a notificação */
  op: string;
}

export interface Reservoirs {
  /** nívelDeRação (BDD: Reservatório de ração) em % */
  food: number;
  /** nívelDeÁgua (BDD: Reservatório de água) em % */
  water: number;
}

export interface SmartRoutineItem {
  time: string;
  grams: number;
}

interface AppState {
  pets: Pet[];
  selectedPetId: string;
  reservoirs: Reservoirs;
  notifications: AppNotification[];
  /** rotina sugerida pelo Sistema Inteligente (SD02: rotinaSugerida) */
  suggestedRoutine: SmartRoutineItem[];
  /** última leitura da Coleira RFID (SD01: identificarPet) */
  lastDetection: { petId: string; time: string } | null;
  smartActive: boolean;

  selectPet: (id: string) => void;
  addPet: (pet: Omit<Pet, "id">) => void;
  refill: (which: "food" | "water") => void;
  feedNow: (grams: number) => void;
  activateSmart: (routine: SmartRoutineItem[]) => void;
  deactivateSmart: () => void;
  markAllRead: () => void;
  pushNotification: (n: Omit<AppNotification, "id" | "time" | "read">) => void;
}

const AppContext = createContext<AppState | null>(null);

let idSeq = 100;
const nextId = () => String(++idSeq);

const now = () =>
  new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

const seedNotifications: AppNotification[] = [
  {
    id: "n1",
    kind: "food-low",
    title: "Nível crítico de ração",
    body: "O reservatório de ração está em 18%. Reabasteça para não interromper as refeições do Neko.",
    time: "Hoje, 07:42",
    read: false,
    op: "enviarAlertaPoucaRacao()",
  },
  {
    id: "n2",
    kind: "smart",
    title: "Rotina inteligente atualizada",
    body: "O Sistema Inteligente recalculou as porções do Neko com base nos últimos 14 dias de consumo.",
    time: "Hoje, 06:15",
    read: false,
    op: "gerarRotina()",
  },
  {
    id: "n3",
    kind: "fed",
    title: "Refeição concluída",
    body: "70 g de ração foram dispensados para o Neko no horário programado (12:30).",
    time: "Ontem, 12:31",
    read: true,
    op: "despejarRacao()",
  },
  {
    id: "n4",
    kind: "blocked",
    title: "Pet não autorizado bloqueado",
    body: "A comporta permaneceu fechada: a coleira detectada não corresponde ao pet programado para esta refeição.",
    time: "Ontem, 09:03",
    read: true,
    op: "[Pet Autorizado == false]",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: "neko",
      name: "Neko",
      emoji: "🐱",
      species: "cat",
      collarId: "RFID-A1B2",
    },
  ]);
  const [selectedPetId, setSelectedPetId] = useState("neko");
  const [reservoirs, setReservoirs] = useState<Reservoirs>({
    food: 18,
    water: 60,
  });
  const [notifications, setNotifications] =
    useState<AppNotification[]>(seedNotifications);
  const [lastDetection, setLastDetection] = useState<{
    petId: string;
    time: string;
  } | null>({ petId: "neko", time: "12:31" });
  const [smartActive, setSmartActive] = useState(false);

  const suggestedRoutine: SmartRoutineItem[] = useMemo(
    () => [
      { time: "07:30", grams: 90 },
      { time: "12:30", grams: 70 },
      { time: "18:30", grams: 90 },
    ],
    []
  );

  const pushNotification = useCallback(
    (n: Omit<AppNotification, "id" | "time" | "read">) => {
      setNotifications((prev) => [
        { ...n, id: nextId(), time: `Agora, ${now()}`, read: false },
        ...prev,
      ]);
    },
    []
  );

  const selectPet = useCallback((id: string) => setSelectedPetId(id), []);

  const addPet = useCallback((pet: Omit<Pet, "id">) => {
    const id = nextId();
    setPets((prev) => [...prev, { ...pet, id }]);
    setSelectedPetId(id);
  }, []);

  const refill = useCallback(
    (which: "food" | "water") => {
      setReservoirs((prev) => ({ ...prev, [which]: 100 }));
      pushNotification({
        kind: "resolved",
        title: which === "food" ? "Reservatório de ração reabastecido" : "Reservatório de água reabastecido",
        body: "O sensor de nível detectou nível normal. O alerta foi resolvido.",
        op: "receberNotificacao(alertaResolvido)",
      });
    },
    [pushNotification]
  );

  const feedNow = useCallback(
    (grams: number) => {
      setReservoirs((prev) => ({
        ...prev,
        food: Math.max(0, prev.food - Math.round(grams / 20)),
      }));
      pushNotification({
        kind: "fed",
        title: "Refeição concluída",
        body: `${grams} g de ração foram dispensados manualmente ("Alimentar Agora").`,
        op: "despejarRacao()",
      });
    },
    [pushNotification]
  );

  const activateSmart = useCallback(
    (routine: SmartRoutineItem[]) => {
      setSmartActive(true);
      const resumo = routine.map((r) => `${r.time} (${r.grams}g)`).join(", ");
      pushNotification({
        kind: "smart",
        title: "Modo Inteligente ativado",
        body: `Rotina confirmada e sincronizada com o alimentador: ${resumo}.`,
        op: "salvarProgramacao(rotinaConfirmada)",
      });
    },
    [pushNotification]
  );

  const deactivateSmart = useCallback(() => setSmartActive(false), []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const value: AppState = {
    pets,
    selectedPetId,
    reservoirs,
    notifications,
    suggestedRoutine,
    lastDetection,
    smartActive,
    selectPet,
    addPet,
    refill,
    feedNow,
    activateSmart,
    deactivateSmart,
    markAllRead,
    pushNotification,
  };

  // evita warning de variável não utilizada mantendo a API completa
  void setLastDetection;

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp deve ser usado dentro de <AppProvider>");
  return ctx;
}

export function usePet(): Pet {
  const { pets, selectedPetId } = useApp();
  return pets.find((p) => p.id === selectedPetId) ?? pets[0];
}
