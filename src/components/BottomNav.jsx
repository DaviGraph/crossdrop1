import { useNavigate, useLocation } from "react-router-dom";
import { Home, Send, QrCode, History, User } from "lucide-react";

const tabs = [
  { icon: Send, label: "Send", path: "/send" },
  { icon: QrCode, label: "Receive", path: "/receive" },
  { icon: History, label: "History", path: "/history" },
  { icon: User, label: "Profile", path: "/profile" },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            <Icon
              size={22}
              className={isActive ? "text-blue-600" : "text-gray-400"}
            />
            <span
              className={`text-xs font-medium ${
                isActive ? "text-blue-600" : "text-gray-400"
              }`}
            >
              {tab.label}
            </span>
            {isActive && (
              <div className="w-4 h-1 bg-blue-600 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}