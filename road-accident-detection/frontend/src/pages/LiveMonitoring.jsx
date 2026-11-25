
import { useState, useEffect } from "react";

import {
  Camera,
  ShieldAlert,
  CarFront,
  Activity,
  Clock,
  MapPin,
  Wifi,
  Upload,
  CheckCircle,
  Image as ImageIcon,
} from "lucide-react";

export default function LiveMonitoring() {
  // Camera states
  const [selectedCamera, setSelectedCamera] = useState("CAM-01");

  // Image and AI detection states
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [detectionResult, setDetectionResult] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionError, setDetectionError] = useState("");
  const [processingTime, setProcessingTime] = useState(null);

  // Camera list
  const cameras = [
    { id: "CAM-01", name: "Main Intersection", status: "Online" },
    { id: "CAM-02", name: "Airport Road", status: "Online" },
    { id: "CAM-03", name: "Ring Road", status: "Offline" },
    { id: "CAM-04", name: "City Mall Road", status: "Online" },
  ];

  const currentCamera = cameras.find(
    (camera) => camera.id === selectedCamera
  );

  // Generate image preview URL
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setDetectionError("Please select a valid image.");
      setSelectedFile(null);
      setDetectionResult(null);
      return;
    }

    setSelectedFile(file);
    setDetectionResult(null);
    setDetectionError("");
    setProcessingTime(null);
  };

  // AI image detection
  const handleImageDetection = async () => {
    if (!selectedFile) {
      setDetectionError("Please select an image first.");
      return;
    }

    setIsDetecting(true);
    setDetectionError("");
    setDetectionResult(null);
    setProcessingTime(null);

    const formData = new FormData();
    formData.append("image", selectedFile);

    const startTime = performance.now();

    try {
  const response = await fetch(
    "http://localhost:5000/api/detect",
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Image detection failed."
    );
  }

  // YAHAN ADD KARNA HAI
  console.log("YOLO Detection Response:", data);

  setDetectionResult(data);

  setProcessingTime(
    Math.round(performance.now() - startTime)
  );

} catch (error) {
      setDetectionError(
        error.message || "Something went wrong."
      );
    } finally {
      setIsDetecting(false);
    }
  };

  // Calculate detected vehicles
  const totalVehicles = detectionResult
    ? Object.values(detectionResult.counts || {}).reduce(
        (total, count) => total + Number(count),
        0
      )
    : null;

  const vehicleCounts = detectionResult?.counts || {};

  return (
    <div className="space-y-6">

      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Live Monitoring
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor traffic images and analyze potential accident events.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700">
          <Wifi size={18} />
          Monitoring Interface Ready
        </div>

      </div>

      {/* CAMERA SELECTION */}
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

          <p className="text-sm text-slate-500">
            Selected Camera
          </p>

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

      {/* TRAFFIC IMAGE AND AI STATUS */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* MAIN IMAGE PREVIEW */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Traffic Image Preview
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

          {/* IMAGE DISPLAY */}
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-lg bg-slate-950">

            {detectionResult?.annotated_image ? (

              <>
                <img
                  src={`data:image/jpeg;base64,${detectionResult.annotated_image}`}
                  alt="YOLO AI Detection Result"
                  className="max-h-[550px] w-full object-contain"
                />

                <div className="absolute left-3 top-3 flex items-center gap-2 rounded bg-green-600 px-3 py-2 text-xs font-semibold text-white">
                  <CheckCircle size={15} />
                  AI Detection Completed
                </div>
              </>

            ) : previewUrl ? (

              <img
                src={previewUrl}
                alt="Selected Traffic Image"
                className="max-h-[550px] w-full object-contain"
              />

            ) : (

              <div className="flex flex-col items-center justify-center p-6 text-center text-white">

                <ImageIcon
                  size={55}
                  className="mb-4 text-blue-400"
                />

                <p className="font-semibold">
                  Traffic Image Preview
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Upload an image to start AI detection.
                </p>

              </div>

            )}

          </div>

          {/* IMAGE INFORMATION */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">

            <p className="text-sm text-slate-500">
              {selectedFile
                ? selectedFile.name
                : "No image selected"}
            </p>

            {detectionResult && (
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Detection Complete
              </span>
            )}

          </div>

          {/* DETECTION SUMMARY */}
          {detectionResult && (

            <div className="mt-5 border-t border-slate-100 pt-5">

              <h3 className="mb-4 font-bold text-slate-800">
                AI Detection Summary
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {Object.entries(vehicleCounts).map(
                  ([vehicle, count]) => (
                    <div
                      key={vehicle}
                      className="rounded-lg bg-blue-50 p-4"
                    >
                      <p className="text-sm capitalize text-slate-500">
                        {vehicle}
                      </p>

                      <p className="mt-1 text-2xl font-bold text-blue-700">
                        {count}
                      </p>
                    </div>
                  )
                )}

                <div className="rounded-lg bg-green-50 p-4">
                  <p className="text-sm text-slate-500">
                    People Detected
                  </p>

                  <p className="mt-1 text-2xl font-bold text-green-700">
                    {detectionResult.persons ?? 0}
                  </p>
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Processing Time: {processingTime} ms
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Object detection results only. Accident status is not confirmed.
              </p>

            </div>

          )}

        </div>

        {/* AI STATUS AND ACCIDENT EVENTS */}
        <div className="space-y-5">

          {/* AI STATUS */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Activity size={24} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  AI Detection
                </h3>

                <p className="text-sm text-blue-600">
                  {isDetecting
                    ? "Processing"
                    : detectionResult
                    ? "Detection Complete"
                    : "Ready for Image"}
                </p>
              </div>

            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Detection Model
                </span>

                <span className="font-medium text-slate-700">
                  YOLO
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-slate-500">
                  Processing
                </span>

                <span className="font-medium text-slate-700">
                  {isDetecting
                    ? "In Progress"
                    : detectionResult
                    ? "Completed"
                    : "Not Started"}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-slate-500">
                  Vehicles Found
                </span>

                <span className="font-medium text-slate-700">
                  {totalVehicles ?? "--"}
                </span>
              </div>

            </div>

          </div>

          {/* ACCIDENT EVENTS */}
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
                <p className="text-xs text-slate-500">
                  High Priority
                </p>

                <p className="mt-1 text-2xl font-bold text-red-600">
                  2
                </p>
              </div>

              <div className="rounded-lg bg-orange-50 p-3">
                <p className="text-xs text-slate-500">
                  Needs Review
                </p>

                <p className="mt-1 text-2xl font-bold text-orange-600">
                  3
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* IMAGE UPLOAD AND DETECTION */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="mb-4">

          <h2 className="text-lg font-bold text-slate-800">
            AI Image Detection
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Upload a traffic image to detect vehicles and people using YOLO.
          </p>

        </div>

        {/* IMAGE UPLOAD AREA */}
        <div className="rounded-lg border-2 border-dashed border-slate-300 p-6 text-center">

          <input
            type="file"
            accept="image/*"
            id="traffic-image"
            className="hidden"
            onChange={handleImageChange}
          />

          <label
            htmlFor="traffic-image"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Upload size={18} />
            Choose Traffic Image
          </label>

          <p className="mt-3 text-sm text-slate-500">
            {selectedFile
              ? selectedFile.name
              : "No image selected"}
          </p>

        </div>

        {/* DETECTION BUTTON */}
        <button
          type="button"
          onClick={handleImageDetection}
          disabled={!selectedFile || isDetecting}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {isDetecting ? (
            <>
              <Activity size={18} className="animate-spin" />
              Processing Image...
            </>
          ) : (
            <>
              <Activity size={18} />
              Run AI Detection
            </>
          )}

        </button>

        {/* ERROR MESSAGE */}
        {detectionError && (

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {detectionError}
          </div>

        )}

      </div>

      {/* VEHICLE STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* VEHICLES */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">

          <div className="flex items-center gap-3">

            <CarFront className="text-blue-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">
                Vehicles Detected
              </p>

              <p className="text-2xl font-bold text-slate-800">
                {totalVehicles !== null
                  ? totalVehicles
                  : "--"}
              </p>
            </div>

          </div>

          <p className="mt-3 text-xs text-slate-400">
            Based on latest image detection
          </p>

        </div>

        {/* PROCESSING TIME */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">

          <div className="flex items-center gap-3">

            <Clock className="text-orange-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">
                Processing Latency
              </p>

              <p className="text-2xl font-bold text-slate-800">
                {processingTime !== null
                  ? `${processingTime} ms`
                  : "--"}
              </p>
            </div>

          </div>

          <p className="mt-3 text-xs text-slate-400">
            Complete request processing time
          </p>

        </div>

        {/* CAMERA LOCATION */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">

          <div className="flex items-center gap-3">

            <MapPin className="text-green-600" size={25} />

            <div>
              <p className="text-sm text-slate-500">
                Camera Location
              </p>

              <p className="text-lg font-bold text-slate-800">
                {currentCamera.name}
              </p>
            </div>

          </div>

          <p className="mt-3 text-xs text-slate-400">
            Demo location assigned to selected camera
          </p>

        </div>

      </div>

    </div>
  );
}
