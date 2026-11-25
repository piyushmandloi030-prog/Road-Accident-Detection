
import { useState } from "react";
import {
  Search,
  AlertTriangle,
  Clock,
  CheckCircle,
  Eye,
} from "lucide-react";

const initialIncidents = [
  {
    id: "ACC-001",
    camera: "CAM-01",
    location: "Main Intersection",
    severity: "High",
    time: "10:30 AM",
    date: "17 Nov 2026",
    status: "Pending",
  },
  {
    id: "ACC-002",
    camera: "CAM-02",
    location: "City Road",
    severity: "Medium",
    time: "11:45 AM",
    date: "17 Nov 2026",
    status: "Pending",
  },
  {
    id: "ACC-003",
    camera: "CAM-03",
    location: "Highway Junction",
    severity: "Low",
    time: "09:15 AM",
    date: "16 Nov 2026",
    status: "Verified",
  },
];

function AccidentAlertsPage() {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const updateStatus = (id, newStatus) => {
    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === id
          ? { ...incident, status: newStatus }
          : incident
      )
    );
  };

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.id.toLowerCase().includes(search.toLowerCase()) ||
      incident.camera.toLowerCase().includes(search.toLowerCase()) ||
      incident.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || incident.status === filter;

    return matchesSearch && matchesFilter;
  });

  const pending = incidents.filter(
    (item) => item.status === "Pending"
  ).length;

  const verified = incidents.filter(
    (item) => item.status === "Verified"
  ).length;

  const resolved = incidents.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="min-h-screen space-y-6 bg-slate-100">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Accident Alerts
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor and verify detected accident incidents
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <Stat title="Total Accidents" value={incidents.length} icon={AlertTriangle} color="text-red-600" />

        <Stat title="Pending Verification" value={pending} icon={Clock} color="text-orange-600" />

        <Stat title="Verified" value={verified} icon={Eye} color="text-blue-600" />

        <Stat title="Resolved" value={resolved} icon={CheckCircle} color="text-green-600" />

      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">

        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-3 text-slate-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search incident, camera or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-4 outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 outline-none"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Verified">Verified</option>
          <option value="Resolved">Resolved</option>
        </select>

      </div>

      {/* Incident Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">

        <table className="w-full min-w-[850px] text-left">

          <thead className="bg-slate-50 text-sm text-slate-600">
            <tr>
              <th className="p-4">Incident ID</th>
              <th className="p-4">Camera</th>
              <th className="p-4">Location</th>
              <th className="p-4">Severity</th>
              <th className="p-4">Date / Time</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredIncidents.map((incident) => (

              <tr
                key={incident.id}
                className="border-t border-slate-100 text-sm"
              >
                <td className="p-4 font-semibold text-slate-800">
                  {incident.id}
                </td>

                <td className="p-4">{incident.camera}</td>

                <td className="p-4">{incident.location}</td>

                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    incident.severity === "High"
                      ? "bg-red-100 text-red-700"
                      : incident.severity === "Medium"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}>
                    {incident.severity}
                  </span>
                </td>

                <td className="p-4">
                  {incident.date}
                  <br />
                  <span className="text-xs text-slate-500">
                    {incident.time}
                  </span>
                </td>

                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    incident.status === "Pending"
                      ? "bg-orange-100 text-orange-700"
                      : incident.status === "Verified"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}>
                    {incident.status}
                  </span>
                </td>

                <td className="space-x-2 p-4">
                  {incident.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(incident.id, "Verified")}
                      className="rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Verify
                    </button>
                  )}

                  {incident.status === "Verified" && (
                    <button
                      onClick={() => updateStatus(incident.id, "Resolved")}
                      className="rounded-md bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700"
                    >
                      Resolve
                    </button>
                  )}

                  {incident.status === "Resolved" && (
                    <span className="text-xs font-semibold text-green-600">
                      Completed
                    </span>
                  )}
                </td>

              </tr>

            ))}

            {filteredIncidents.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-slate-500">
                  No incidents found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      <p className="text-xs text-slate-500">
        Demo incident records. Verification and resolution changes are temporary and reset on page refresh.
      </p>

    </div>
  );
}

function Stat({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <Icon size={22} className={color} />
      </div>
      <h2 className="mt-3 text-2xl font-bold text-slate-800">
        {value}
      </h2>
    </div>
  );
}

export default AccidentAlertsPage;
