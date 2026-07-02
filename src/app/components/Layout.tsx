import { Outlet, Link, useLocation } from "react-router";
import { Home, Calendar, BarChart3, Bell, Settings } from "lucide-react";
import { useApp } from "../state";

export function Layout() {
  const location = useLocation();
  const { notifications } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  const navItems = [
    { path: "/", icon: Home, label: "Início" },
    { path: "/schedule", icon: Calendar, label: "Horários" },
    { path: "/history", icon: BarChart3, label: "Histórico" },
    { path: "/notifications", icon: Bell, label: "Alertas", badge: unread },
    { path: "/settings", icon: Settings, label: "Ajustes" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center h-16 max-w-md mx-auto">
          {navItems.map(({ path, icon: Icon, label, badge }) => {
            const active = isActive(path);
            return (
              <Link
                key={path}
                to={path}
                className="relative flex flex-col items-center justify-center flex-1 h-full"
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 mb-1 ${
                      active ? "text-blue-600" : "text-gray-400"
                    }`}
                  />
                  {badge ? (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">
                      {badge}
                    </span>
                  ) : null}
                </div>
                <span
                  className={`text-xs ${
                    active ? "text-blue-600" : "text-gray-500"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
