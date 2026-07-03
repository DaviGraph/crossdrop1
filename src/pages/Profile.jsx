import { useNavigate } from "react-router-dom";
import { Globe, Moon, Bell, Folder, Trash2, Star, Info, ChevronRight } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  const settings = [
    { icon: Globe, label: "Language", value: "English", color: "text-blue-500 bg-blue-50" },
    { icon: Moon, label: "Dark Mode", value: "Off", color: "text-purple-500 bg-purple-50" },
    { icon: Bell, label: "Sound Alerts", value: "On", color: "text-yellow-500 bg-yellow-50" },
    { icon: Folder, label: "Save Location", value: "Downloads", color: "text-green-500 bg-green-50" },
  ];

  const others = [
    { icon: Trash2, label: "Clear History", color: "text-red-500 bg-red-50" },
    { icon: Star, label: "Rate CrossDrop", color: "text-yellow-500 bg-yellow-50" },
    { icon: Info, label: "About CrossDrop", color: "text-blue-500 bg-blue-50" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-10 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold mx-auto mb-3">
          OD
        </div>
        <h1 className="text-white text-lg font-bold">My Device</h1>
        <p className="text-white/70 text-sm">CrossDrop v1.0</p>

        {/* Stats */}
        <div className="flex justify-center gap-8 mt-4">
          {[
            { n: "128", l: "Sent" },
            { n: "94", l: "Received" },
            { n: "4.2 GB", l: "Transferred" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-white font-bold text-lg">{s.n}</div>
              <div className="text-white/70 text-xs">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-4">
        {/* Settings */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-4">
          {settings.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-4 py-3 ${
                  i < settings.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon size={18} />
                </div>
                <span className="flex-1 text-sm font-medium text-gray-800">{item.label}</span>
                <span className="text-xs text-gray-400">{item.value}</span>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            );
          })}
        </div>

        {/* Others */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {others.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-4 py-3 ${
                  i < others.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon size={18} />
                </div>
                <span className="flex-1 text-sm font-medium text-gray-800">{item.label}</span>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            );
          })}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          CrossDrop — AirDrop for Everyone 💧
        </p>
      </div>
    </div>
  );
}