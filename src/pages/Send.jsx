import { useState, useRef } from "react";
import { ArrowLeft, Check, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fileTabs = [
  { id: "All", icon: "📁" },
  { id: "Photos", icon: "🖼️" },
  { id: "Videos", icon: "🎬" },
  { id: "Music", icon: "🎵" },
  { id: "Apps", icon: "📦" },
  { id: "Docs", icon: "📄" },
];

function getFileIcon(file) {
  const type = file.type;
  if (type.startsWith("image/")) return "🖼️";
  if (type.startsWith("video/")) return "🎬";
  if (type.startsWith("audio/")) return "🎵";
  if (type === "application/pdf") return "📄";
  if (type.includes("zip") || type.includes("rar")) return "🗜️";
  if (type.includes("apk")) return "📦";
  if (type.includes("word")) return "📝";
  if (type.includes("excel") || type.includes("spreadsheet")) return "📊";
  return "📁";
}

function getFileCategory(file) {
  const type = file.type;
  if (type.startsWith("image/")) return "Photos";
  if (type.startsWith("video/")) return "Videos";
  if (type.startsWith("audio/")) return "Music";
  if (type.includes("apk")) return "Apps";
  return "Docs";
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function SendScreen() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState("All");
  const [files, setFiles] = useState([]);
  const [selected, setSelected] = useState([]);

  const handleFilePick = (e) => {
    const picked = Array.from(e.target.files);
    setFiles((prev) => {
      const names = prev.map((f) => f.name);
      const newFiles = picked.filter((f) => !names.includes(f.name));
      return [...prev, ...newFiles];
    });
  };

  const toggle = (name) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  };

  const filteredFiles = files.filter((f) => {
    if (activeTab === "All") return true;
    return getFileCategory(f) === activeTab;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white text-lg font-bold">Send Files</h1>
          {selected.length > 0 && (
            <span className="ml-auto bg-white/20 text-white text-xs px-3 py-1 rounded-full">
              {selected.length} selected
            </span>
          )}
        </div>

        {/* Pick Files Button */}
        <button
          onClick={() => fileInputRef.current.click()}
          className="w-full bg-white/20 border border-white/30 rounded-xl py-3 flex items-center justify-center gap-2 text-white font-semibold"
        >
          <Upload size={18} />
          Pick Files From Device
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFilePick}
        />
      </div>

      {/* File Type Tabs */}
      <div className="bg-white flex overflow-x-auto border-b border-gray-200">
        {fileTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 whitespace-nowrap border-b-2 ${
              activeTab === tab.id ? "border-blue-600" : "border-transparent"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span
              className={`text-xs ${
                activeTab === tab.id
                  ? "text-blue-600 font-bold"
                  : "text-gray-400"
              }`}
            >
              {tab.id}
            </span>
          </button>
        ))}
      </div>

      {/* File List */}
      <div className="flex-1 p-3 overflow-y-auto">
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <span className="text-5xl mb-3">📁</span>
            <p className="text-gray-500 font-medium">No files yet</p>
            <p className="text-gray-400 text-sm">
              Tap "Pick Files From Device" to get started
            </p>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <span className="text-5xl mb-3">🔍</span>
            <p className="text-gray-500 font-medium">No {activeTab} found</p>
          </div>
        ) : (
          filteredFiles.map((file, i) => {
            const isSelected = selected.includes(file.name);
            return (
              <div
                key={i}
                onClick={() => toggle(file.name)}
                className={`bg-white rounded-xl p-3 mb-2 flex items-center gap-3 cursor-pointer border-2 ${
                  isSelected ? "border-blue-500" : "border-transparent"
                }`}
              >
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-xl">
                  {getFileIcon(file)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-400">{formatSize(file.size)}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                    isSelected
                      ? "bg-blue-600 border-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {isSelected && <Check size={14} className="text-white" />}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Send Button */}
      {selected.length > 0 && (
        <div className="p-4 bg-white border-t border-gray-200">
          <button
            onClick={() => navigate("/transfer", { 
  state: { 
    files: selected,
    fileObjects: files.filter(f => selected.includes(f.name))
  } 
})}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
          >
            Send {selected.length} {selected.length === 1 ? "File" : "Files"}
          </button>
        </div>
      )}
    </div>
  );
}