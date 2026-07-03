import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const historyItems = [
  { icon: "🖼️", name: "vacation_2026.jpg", info: "Sent to David • 4.2 MB", badge: "Sent", color: "text-green-600 bg-green-50" },
  { icon: "🎬", name: "birthday_clip.mp4", info: "Received • 128 MB", badge: "Received", color: "text-blue-600 bg-blue-50" },
  { icon: "📄", name: "report_final.pdf", info: "Sent to Chidi • 2.1 MB", badge: "Sent", color: "text-green-600 bg-green-50" },
  { icon: "📦", name: "WhatsApp.apk", info: "Received • 55 MB", badge: "Received", color: "text-blue-600 bg-blue-50" },
  { icon: "🎵", name: "afrobeats_mix.mp3", info: "Sent to Amaka • 8.4 MB", badge: "Sent", color: "text-green-600 bg-green-50" },
];

export default function History() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  const filtered = historyItems.filter((item) => {
    if (filter === "All") return true;
    return item.badge === filter;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="text-white">
              <ArrowLeft size={22} />
            </button>
            <h1 className="text-white text-lg font-bold">History</h1>
          </div>
          <span className="text-white text-xl">🔍</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white px-4 py-3 flex gap-3 border-b border-gray-200">
        {["All", "Sent", "Received"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border ${
              filter === f
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 text-gray-500 border-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* History List */}
      <div className="flex-1 p-4">
        <p className="text-xs text-gray-400 font-medium mb-3">TODAY</p>
        {filtered.map((item, i) => (
          <div key={i} className="bg-white rounded-xl p-3 mb-3 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">{item.name}</p>
              <p className="text-xs text-gray-400">{item.info}</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${item.color}`}>
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}