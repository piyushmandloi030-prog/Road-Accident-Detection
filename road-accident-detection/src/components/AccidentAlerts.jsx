import { AlertTriangle, Clock, MapPin } from "lucide-react";

const accidents = [
  {
    id: "ACC-1024",
    type: "Car–Motorcycle Collision",
    location: "Main Intersection",
    time: "10:24 AM",
    severity: "High",
  },
  {
    id: "ACC-1023",
    type: "Multi-Vehicle Collision",
    location: "Ring Road",
    time: "09:42 AM",
    severity: "Medium",
  },
  {
    id: "ACC-1022",
    type: "Possible Vehicle Fall",
    location: "City Mall Road",
    time: "08:15 AM",
    severity: "Low",
  },
];

const severityStyles = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-orange-100 text-orange-700",
  Low: "bg-yellow-100 text-yellow-700",
};

export default function AccidentAlerts() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">
          Recent Accident Alerts
        </h3>

        <button className="text-sm font-medium text-blue-600 hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {accidents.map((accident) => (
          <div
            key={accident.id}
            className="rounded-lg border border-slate-100 p-4 transition hover:bg-slate-50"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-red-50 p-2">
                <AlertTriangle className="text-red-500" size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-slate-800">
                    {accident.id}
                  </span>

                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                      severityStyles[accident.severity]
                    }`}
                  >
                    {accident.severity}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-slate-700">
                  {accident.type}
                </p>

                <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {accident.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {accident.time}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}