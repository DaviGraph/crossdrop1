import { Send, QrCode, Wifi, History } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const devices = [
    { name: "David's iPhone 14", signal: 4, distance: "2m", color: "bg-green-500" },
    { name: "Chidi's Samsung S23", signal: 3, distance: "5m", color: "bg-yellow-500" },
    { name: "Amaka's Tecno Pop", signal: 2, distance: "12m", color: "bg-gray-400" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-8 rounded-b-3xl">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-white text-xl font-bold">CrossDrop</h1>
          <span className="text-white text-xl">⚙️</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/send")}
            className="flex-1 bg-white/20 border border-white/30 rounded-2xl py-4 flex flex-col items-center"
          >
            <Send className="text-white mb-1" size={28} />
            <span className="text-white font-bold">Send</span>
          </button>
          <button
            onClick={() => navigate("/receive")}
            className="flex-1 bg-white/20 border border-white/30 rounded-2xl py-4 flex flex-col items-center"
          >
            <QrCode className="text-white mb-1" size={28} />
            <span className="text-white font-bold">Receive</span>
          </button>
        </div>
      </div>

      {/* Nearby Devices */}
      <div className="px-4 py-4">
        <h2 className="text-gray-700 font-semibold mb-3">Nearby Devices</h2>

        {devices.map((d, i) => (
          <div key={i} className="bg-white rounded-2xl p-3 mb-3 flex items-center gap-3 shadow-sm">
            <div className={`w-11 h-11 ${d.color} bg-opacity-20 rounded-xl flex items-center justify-center text-xl`}>
              📱
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800 text-sm">{d.name}</p>
              <p className="text-gray-400 text-xs">{d.distance} away</p>
            </div>
            <Wifi className="text-blue-500" size={20} />
          </div>
        ))}

        <div className="bg-blue-50 border border-dashed border-blue-400 rounded-2xl p-3 text-center">
          <p className="text-blue-600 text-sm">🔍 Searching for more devices...</p>
        </div>
      </div>
    </div>
  );
}