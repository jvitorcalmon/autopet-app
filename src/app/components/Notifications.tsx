import {
  UtensilsCrossed,
  Droplet,
  CheckCircle2,
  Sparkles,
  ShieldX,
  BellOff,
  CheckCheck,
} from "lucide-react";
import { useApp, type NotificationKind } from "../state";

const kindStyles: Record<
  NotificationKind,
  { icon: typeof UtensilsCrossed; bg: string; fg: string }
> = {
  "food-low": { icon: UtensilsCrossed, bg: "bg-amber-100", fg: "text-amber-600" },
  "water-low": { icon: Droplet, bg: "bg-blue-100", fg: "text-blue-600" },
  resolved: { icon: CheckCircle2, bg: "bg-green-100", fg: "text-green-600" },
  fed: { icon: UtensilsCrossed, bg: "bg-green-100", fg: "text-green-600" },
  smart: { icon: Sparkles, bg: "bg-purple-100", fg: "text-purple-600" },
  blocked: { icon: ShieldX, bg: "bg-red-100", fg: "text-red-600" },
};

export function Notifications() {
  const { notifications, markAllRead } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-4 max-w-md mx-auto pb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl">Notificações</h1>
          <p className="text-sm text-gray-500">
            {unread > 0 ? `${unread} não lida(s)` : "Tudo em dia"}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm hover:bg-gray-200 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            Marcar lidas
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 text-gray-400">
          <BellOff className="w-10 h-10 mb-3" />
          <p>Nenhuma notificação por enquanto.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const style = kindStyles[n.kind];
            const Icon = style.icon;
            return (
              <div
                key={n.id}
                className={`bg-white p-4 rounded-2xl shadow-sm border flex items-start gap-3 ${
                  n.read ? "border-gray-100" : "border-blue-200"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full ${style.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-5 h-5 ${style.fg}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-gray-900 truncate">{n.title}</p>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">{n.body}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">{n.time}</span>
                    <code className="text-[11px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                      {n.op}
                    </code>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-gray-400 text-center mt-6">
        Origem: alertas emitidos pela Unidade Controladora e repassados pelo
        Backend — <span className="italic">receberNotificacao(tipoAlerta)</span>{" "}
        (SD03).
      </p>
    </div>
  );
}
