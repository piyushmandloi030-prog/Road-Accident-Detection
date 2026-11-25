
import {
  LayoutDashboard,
  Camera,
  Bell,
  History,
  Map,
  ChartColumn,
  Settings,
  ShieldAlert,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Live Monitoring", icon: Camera },
  { name: "Accident Alerts", icon: Bell },
  { name: "Incident History", icon: History },
  { name: "Map View", icon: Map },
  { name: "Analytics", icon: ChartColumn },
  { name: "Settings", icon: Settings },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-slate-950 text-white">

      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-6">
        <ShieldAlert size={32} className="text-blue-400" />

        <div>
          <h1 className="text-lg font-bold">RoadGuard AI</h1>
          <p className="text-xs text-slate-400">Accident Detection</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${
                activePage === item.name
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />

              <span className="text-sm font-medium">
                {item.name}
              </span>

              {item.name === "Accident Alerts" && (
                <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs">
                  3
                </span>
              )}

            </button>
          );
        })}

      </nav>

      <div className="border-t border-slate-800 p-4">
        <p className="text-xs text-slate-400">
          AI Monitoring System
        </p>

        <p className="mt-1 text-sm font-medium text-green-400">
          ● System Online
        </p>
      </div>

    </aside>
  );
}
