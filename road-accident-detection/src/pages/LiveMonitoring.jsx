import { useState } from "react";
import {
  Camera,
  ShieldAlert,
  CarFront,
  Activity,
  Clock,
  MapPin,
  Play,
  Pause,
  Maximize,
  Wifi,
} from "lucide-react";

export default function LiveMonitoring() {
  const [selectedCamera, setSelectedCamera] = useState("CAM-01");
  const [isPaused, setIsPaused] = useState(false);

  const cameras = [
    { id: "CAM-01", name: "Main Intersection", status: "Online" },
    { id: "CAM-02", name: "Airport Road", status: "Online" },
    { id: "CAM-03", name: "Ring Road", status: "Offline" },
    { id: "CAM-04", name: "City Mall Road", status: "Online" },
  ];

  const currentCamera = cameras.find(
    (camera) => camera.id === selectedCamera
  );

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Live Monitoring
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor traffic cameras and review potential accident events.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700">
          <Wifi size={18} />
          Monitoring Interface Ready
        </div>
      </div>

      {/* Camera selection and status */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:col-span-2">
          <label
            htmlFor="camera"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Select Traffic Camera
          </label>

          <select
            id="camera"
            value={selectedCamera}
            onChange={(event) => {
              setSelectedCamera(event.target.value);
              setIsPaused(false);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none focus:border-blue-500"
          >
            {cameras.map((camera) => (
              <option key={camera.id} value={camera.id}>
                {camera.id} — {camera.name} ({camera.status})
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Selected Camera</p>

          <div className="mt-2 flex items-center gap-2">
            <span
              className={`h-3 w-3 rounded-full ${
                currentCamera.status === "Online"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            />

            <span className="font-bold text-slate-800">
              {currentCamera.id}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            {currentCamera.name}
          </p>
        </div>
      </div>

      {/* Video and detection information */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Traffic Camera Feed
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {currentCamera.name}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                currentCamera.status === "Online"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {currentCamera.status}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-slate-950">
            {currentCamera.status === "Online" ? (
              <video
                key={selectedCamera}
                className="aspect-video w-full object-contain"
                src="/videos/traffic.mp4"
                controls={false}
                autoPlay
                muted
                loop
                playsInline
                ref={(element) => {
                  if (element) {
                    if (isPaused) {
                      element.pause();
                    } else {
                      element.play().catch(() => {});
                    }
                  }
                }}
              />
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center text-white">
                <Camera size={48} className="mb-3 text-red-400" />

                <p className="font-semibold">Camera Offline</p>

                <p className="mt-2 text-sm text-slate-400">
                  No camera feed is available.
                </p>
              </div>
            )}

            {currentCamera.status === "Online" && (
              <div className="absolute left-3 top-3 rounded bg-black/70 px-3 py-2 text-xs text-white">
                {selectedCamera} | Demo Footage
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={currentCamera.status !== "Online"}
              onClick={() => setIsPaused((previous) => !previous)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPaused ? <Play size={17} /> : <Pause size={17} />}
              {isPaused ? "Resume Feed" : "Pause Feed"}
            </button>

            <button
              type="button"
              onClick={() => {
                const video = document.querySelector("video");
                if (video) {
                  if (video.paused) {
                    video.play().catch(() => {});
                  }
                  video.requestFullscreen?.();
                }
              }}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Maximize size={17} />
              Full Screen
            </button>
          </div>
        </div>

        {/* AI status */}
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Activity size={24} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  AI Detection
                </h3>

                <p className="text-sm text-orange-600">
                  Not Connected
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Detection model</span>
                <span className="font-medium text-slate-700">YOLO</span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-slate-500">Processing</span>
                <span className="font-medium text-slate-700">
                  Not started
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
                <ShieldAlert size={24} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Accident Events
                </h3>

                <p className="text-sm text-slate-500">
                  Sample statistics
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-red-50 p-3">
                <p className="text-xs text-slate-500">High Priority</p>
                <p className="mt-1 text-2xl font-bold text-red-600">2</p>
              </div>

              <div className="rounded-lg bg-orange-50 p-3">
                <p className="text-xs text-slate-500">Needs Review</p>
                <p className="mt-1 text-2xl font-bold text-orange-600">
                  3
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <CarFront className="text-blue-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">
                Vehicles Detected
              </p>
              <p className="text-2xl font-bold text-slate-800">--</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Available after AI integration
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <Clock className="text-orange-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">
                Processing Latency
              </p>
              <p className="text-2xl font-bold text-slate-800">--</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Available after AI integration
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <MapPin className="text-green-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">Camera Location</p>
              <p className="text-lg font-bold text-slate-800">
                {currentCamera.name}
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Demo location assigned to the selected camera
          </p>
        </div>
      </div>
    </div>
  );
}