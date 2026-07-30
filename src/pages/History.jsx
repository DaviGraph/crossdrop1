import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";

export default function History() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [historyItems, setHistoryItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("crossdrop_history") || "[]"
    );
    setHistoryItems(saved);
  }, []);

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
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <span className="text-5xl mb-3">📭</span>
            <p className="text-gray-500 font-medium">No transfers yet</p>
            <p className="text-gray-400 text-sm">
              Files you send will appear here
            </p>
            <button
              onClick={() => navigate("/send")}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold text-sm"
            >
              Send Your First File
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 font-medium mb-3">TODAY</p>
            {filtered.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-3 mb-3 flex items-center gap-3 shadow-sm"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-400">{item.info}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-lg ${item.color}`}
                >
                  {item.badge}
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}