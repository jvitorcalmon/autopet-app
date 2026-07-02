import { createHashRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Schedule } from "./components/Schedule";
import { History } from "./components/History";
import { Notifications } from "./components/Notifications";
import { Settings } from "./components/Settings";

// HashRouter (em vez de BrowserRouter) para que o protótipo funcione também
// ao abrir o arquivo diretamente pelo navegador (file://) — ver build portátil.
export const router = createHashRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "schedule", Component: Schedule },
      { path: "history", Component: History },
      { path: "notifications", Component: Notifications },
      { path: "settings", Component: Settings },
    ],
  },
]);
