
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

const cameras = [
  {
    id: "CAM-01",
    position: [22.7196, 75.8577],
    status: "Online",
  },
  {
    id: "CAM-02",
    position: [22.7250, 75.8650],
    status: "Online",
  },
  {
    id: "CAM-03",
    position: [22.7100, 75.8500],
    status: "Offline",
  },
];

const accidents = [
  {
    id: "ACC-001",
    position: [22.7220, 75.8600],
    severity: "High",
    time: "10:30 AM",
  },
  {
    id: "ACC-002",
    position: [22.7150, 75.8700],
    severity: "Medium",
    time: "11:45 AM",
  },
];

function AccidentMap() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Accident Map
        </h1>
        <p className="text-gray-500 mt-1">
          Monitor camera locations and accident incidents
        </p>
      </div>

      {/* Map Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Cameras</p>
          <h2 className="text-2xl font-bold mt-2">3</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Online Cameras</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">2</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Accidents Detected</p>
          <h2 className="text-2xl font-bold text-red-600 mt-2">2</h2>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex flex-wrap gap-4 mb-4 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            Online Camera
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-500"></span>
            Offline Camera
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            Accident Location
          </span>
        </div>

        <MapContainer
          center={[22.7196, 75.8577]}
          zoom={14}
          scrollWheelZoom={true}
          className="h-[500px] w-full rounded-lg"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Camera Markers */}
          {cameras.map((camera) => (
            <CircleMarker
              key={camera.id}
              center={camera.position}
              radius={10}
              pathOptions={{
                color: camera.status === "Online" ? "green" : "gray",
                fillColor: camera.status === "Online" ? "green" : "gray",
                fillOpacity: 0.8,
              }}
            >
              <Popup>
                <strong>{camera.id}</strong>
                <br />
                Status: {camera.status}
              </Popup>
            </CircleMarker>
          ))}

          {/* Accident Markers */}
          {accidents.map((accident) => (
            <CircleMarker
              key={accident.id}
              center={accident.position}
              radius={12}
              pathOptions={{
                color: "red",
                fillColor: "red",
                fillOpacity: 0.8,
              }}
            >
              <Popup>
                <strong>{accident.id}</strong>
                <br />
                Severity: {accident.severity}
                <br />
                Time: {accident.time}
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      <p className="text-xs text-gray-500 mt-3">
        Demo map data only. Camera and incident coordinates are sample
        locations, not verified real-world incidents.
      </p>
    </div>
  );
}

export default AccidentMap;
