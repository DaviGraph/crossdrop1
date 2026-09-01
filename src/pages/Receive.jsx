import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle, XCircle, Download, ArrowLeft } from "lucide-react";
import { supabase } from "../supabase";

export default function Receive() {
  const navigate = useNavigate();
  const { dropId } = useParams();
  const [stage, setStage] = useState("loading");
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dropId) {
      setStage("waiting");
      return;
    }
    fetchFiles();
  }, [dropId]);

  const fetchFiles = async () => {
    try {
      const { data, error } = await supabase.storage
        .from("crossdrop-files")
        .list(dropId);

      if (error) throw error;

      if (!data || data.length === 0) {
        setStage("empty");
        return;
      }

      const fileLinks = data.map((file) => {
        const { data: urlData } = supabase.storage
          .from("crossdrop-files")
          .getPublicUrl(`${dropId}/${file.name}`);
        return {
          name: file.name,
          url: urlData.publicUrl,
        };
      });

      setFiles(fileLinks);
      setStage("ready");
    } catch (err) {
      console.error(err);
      setError("Could not find this drop.");
      setStage("error");
    }
  };

  const downloadFile = (file) => {
    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.name;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white text-lg font-bold">
            {dropId ? "Download Files" : "Ready to Receive"}
          </h1>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">

        {/* Loading */}
        {stage === "loading" && (
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <span className="text-4xl">📥</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Loading...</h2>
            <p className="text-gray-400 text-sm">Finding your files</p>
          </div>
        )}

        {/* Waiting — no dropId */}
        {stage === "waiting" && (
          <div className="w-full text-center">
            <p className="text-gray-500 text-sm mb-6">
              Ask the sender to scan this QR code
            </p>
            <div className="bg-white p-5 rounded-3xl shadow-lg mb-6 inline-block">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${window.location.origin}/receive/waiting`}
                alt="QR Code"
                className="w-44 h-44"
              />
            </div>
            <div className="bg-white rounded-2xl p-4 w-full text-center shadow-sm mb-4">
              <p className="text-gray-500 text-sm mb-2">Waiting for sender...</p>
              <div className="flex justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-blue-200 animate-bounce"></div>
              </div>
            </div>
            <button
              onClick={() => navigate("/")}
              className="text-red-500 font-semibold border border-red-200 bg-red-50 px-8 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Ready — files found */}
        {stage === "ready" && (
          <div className="w-full">
            <div className="text-center mb-6">
              <CheckCircle className="text-green-500 mx-auto mb-2" size={48} />
              <h2 className="text-xl font-bold text-gray-800">Files Ready!</h2>
              <p className="text-gray-400 text-sm">Tap each file to download</p>
            </div>

            {files.map((file, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 mb-3 flex items-center gap-3 shadow-sm"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-xl">
                  📁
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {file.name}
                  </p>
                </div>
                <button
                  onClick={() => downloadFile(file)}
                  className="bg-blue-600 text-white p-2 rounded-lg"
                >
                  <Download size={18} />
                </button>
              </div>
            ))}

            <button
              onClick={() => navigate("/")}
              className="w-full text-gray-500 font-semibold border border-gray-200 bg-white py-3 rounded-xl mt-4"
            >
              Done
            </button>
          </div>
        )}

        {/* Empty */}
        {stage === "empty" && (
          <div className="text-center">
            <XCircle className="text-red-500 mx-auto mb-3" size={48} />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Drop Not Found</h2>
            <p className="text-gray-400 text-sm mb-6">
              This drop may have expired or doesn't exist.
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
            >
              Go Home
            </button>
          </div>
        )}

        {/* Error */}
        {stage === "error" && (
          <div className="text-center">
            <XCircle className="text-red-500 mx-auto mb-3" size={48} />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Something Went Wrong</h2>
            <p className="text-gray-400 text-sm mb-6">{error}</p>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
            >
              Go Home
            </button>
          </div>
        )}

      </div>
    </div>
  );
}