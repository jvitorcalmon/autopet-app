import { Outlet, Link, useLocation } from "react-router";
import { Home, Calendar, BarChart3, Settings } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Início" },
    { path: "/schedule", icon: Calendar, label: "Horários" },
    { path: "/history", icon: BarChart3, label: "Histórico" },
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
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = isActive(path);
            return (
              <Link
                key={path}
                to={path}
                className="flex flex-col items-center justify-center flex-1 h-full"
              >
                <Icon
                  className={`w-6 h-6 mb-1 ${
                    active ? "text-blue-600" : "text-gray-400"
                  }`}
                />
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
