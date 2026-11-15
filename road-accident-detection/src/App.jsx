
import { useState } from "react";
import LiveMonitoring from "./pages/LiveMonitoring";

import {
  Camera,
  AlertTriangle,
  Clock,
  CheckCircle,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import AccidentAlerts from "./components/AccidentAlerts";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="min-w-0 flex-1">

        <Navbar />

        <div className="space-y-6 p-6">

          {activePage === "Live Monitoring" ? (
            <LiveMonitoring />
          ) : (
            <>

              {/* Statistics */}
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                  title="Total Cameras"
                  value="12"
                  subtitle="8 online · 4 offline"
                  icon={Camera}
                  color="bg-blue-100 text-blue-600"
                />

                <StatCard
                  title="Accidents Detected"
                  value="05"
                  subtitle="Sample count for today"
                  icon={AlertTriangle}
                  color="bg-red-100 text-red-600"
                />

                <StatCard
                  title="Pending Verification"
                  value="03"
                  subtitle="Requires operator review"
                  icon={Clock}
                  color="bg-orange-100 text-orange-600"
                />

                <StatCard
                  title="Resolved Incidents"
                  value="18"
                  subtitle="Sample count this month"
                  icon={CheckCircle}
                  color="bg-green-100 text-green-600"
                />

              </section>

              {/* Main Content */}
              <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        Live Traffic Monitoring
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Camera CAM-01 · Main Intersection
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      DEMO MODE
                    </span>

                  </div>

                  {/* Traffic Video */}
                  <div className="relative overflow-hidden rounded-lg bg-black">

                    <video
                      className="aspect-video w-full object-contain"
                      controls
                      muted
                      playsInline
                      preload="metadata"
                    >
                      <source
                        src="/videos/traffic.mp4"
                        type="video/mp4"
                      />

                      Your browser does not support video playback.

                    </video>

                    <div className="absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-xs text-white">
                      CAM-01 · Demo Footage
                    </div>

                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">

                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                      Select Camera
                    </button>

                    <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      View Incidents
                    </button>

                  </div>

                </div>

                <AccidentAlerts />

              </section>

              {/* System Status */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                <h3 className="text-lg font-bold text-slate-800">
                  System Status
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">

                  <div className="rounded-lg bg-green-50 p-4">
                    <p className="text-sm text-slate-600">Frontend</p>
                    <p className="mt-1 font-semibold text-green-700">
                      Running
                    </p>
                  </div>

                  <div className="rounded-lg bg-orange-50 p-4">
                    <p className="text-sm text-slate-600">Backend API</p>
                    <p className="mt-1 font-semibold text-orange-700">
                      Not Connected
                    </p>
                  </div>

                  <div className="rounded-lg bg-orange-50 p-4">
                    <p className="text-sm text-slate-600">AI Detection</p>
                    <p className="mt-1 font-semibold text-orange-700">
                      Not Connected
                    </p>
                  </div>

                </div>

              </section>

            </>
          )}

        </div>

      </main>

    </div>
  );
}

export default App;
