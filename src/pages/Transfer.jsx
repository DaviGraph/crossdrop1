import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle, XCircle, Copy } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { supabase } from "../supabase";

export default function Transfer() {
  const navigate = useNavigate();
  const location = useLocation();
  const files = location.state?.files || [];
  const fileObjects = location.state?.fileObjects || [];
  const [stage, setStage] = useState("preparing");
  const [countdown, setCountdown] = useState(300);
  const [copied, setCopied] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");

  // Upload files to Supabase
  useEffect(() => {
    const uploadFiles = async () => {
      try {
        console.log("Files to upload:", fileObjects.length);
        console.log("File objects:", fileObjects);

        const dropId = Date.now().toString();
        let uploaded = 0;

        for (const file of fileObjects) {
          console.log("Uploading file:", file.name, "Size:", file.size);
          const filePath = `${dropId}/${file.name}`;
          const { data, error: uploadError } = await supabase.storage
            .from("crossdrop-files")
            .upload(filePath, file);

          console.log("Upload result:", data, uploadError);

          if (uploadError) throw uploadError;

          uploaded++;
          setUploadProgress(Math.round((uploaded / fileObjects.length) * 100));
        }

        const link = `${window.location.origin}/receive/${dropId}`;
        setShareLink(link);
        console.log("Share link:", link);

        // Save to history
        const history = JSON.parse(
          localStorage.getItem("crossdrop_history") || "[]"
        );
        const newEntry = {
          id: dropId,
          icon: "📤",
          name: files.length === 1 ? files[0] : `${files.length} files`,
          info: `Sent • ${new Date().toLocaleTimeString()}`,
          badge: "Sent",
          color: "text-green-600 bg-green-50",
          time: new Date().toLocaleTimeString(),
          link,
        };
        localStorage.setItem(
          "crossdrop_history",
          JSON.stringify([newEntry, ...history])
        );

        setStage("ready");
      } catch (err) {
        console.error("Full error:", err);
        console.error("Error message:", err.message);
        console.error("Error details:", JSON.stringify(err));
        setError(err.message || "Upload failed. Please try again.");
        setStage("error");
      }
    };

    if (fileObjects.length > 0) {
      console.log("Starting upload with", fileObjects.length, "files");
      uploadFiles();
    } else {
      console.log("No file objects found!");
      console.log("Location state:", location.state);
      setStage("error");
      setError("No files to upload. Please go back and select files again.");
    }
  }, []);

  // Countdown
  useEffect(() => {
    if (stage !== "ready") return;
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setStage("expired");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [stage]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 pb-20">

      {/* Preparing */}
      {stage === "preparing" && (
        <div className="text-center w-full">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-4xl">📤</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Uploading Files...
          </h2>
          <p className="text-gray-400 text-sm mb-4">
            {uploadProgress}% complete
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Ready */}
      {stage === "ready" && (
        <div className="w-full">
          <div className="text-center mb-4">
            <CheckCircle className="text-green-500 mx-auto mb-2" size={48} />
            <h2 className="text-xl font-bold text-gray-800">Files Ready!</h2>
            <p className="text-gray-400 text-sm">
              Show this QR code to the receiver
            </p>
          </div>

          {/* Files Summary */}
          <div className="bg-white rounded-2xl p-3 mb-4 shadow-sm">
            {files.map((f, i) => (
              <div key={i} className="flex items-center gap-2 py-1">
                <span className="text-lg">📁</span>
                <span className="text-sm text-gray-700 truncate">{f}</span>
              </div>
            ))}
          </div>

          {/* QR Code */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-center shadow-lg mb-4">
            <QRCodeSVG value={shareLink} size={180} />
          </div>

          {/* Countdown */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3 text-center mb-4">
            <p className="text-orange-600 text-sm font-semibold">
              ⏱ Link expires in {formatTime(countdown)}
            </p>
          </div>

          {/* Share Link */}
          <div className="bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm mb-4">
            <p className="text-xs text-gray-500 flex-1 truncate">{shareLink}</p>
            <button
              onClick={copyLink}
              className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1"
            >
              <Copy size={12} />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          {/* Cancel */}
          <button
            onClick={() => navigate("/")}
            className="w-full text-red-500 font-semibold border border-red-200 bg-red-50 py-3 rounded-xl"
          >
            Cancel Transfer
          </button>
        </div>
      )}

      {/* Expired */}
      {stage === "expired" && (
        <div className="text-center">
          <XCircle className="text-red-500 mx-auto mb-3" size={48} />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Link Expired</h2>
          <p className="text-gray-400 text-sm mb-6">
            This drop has expired. Send the files again.
          </p>
          <button
            onClick={() => navigate("/send")}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
          >
            Send Again
          </button>
        </div>
      )}

      {/* Error */}
      {stage === "error" && (
        <div className="text-center">
          <XCircle className="text-red-500 mx-auto mb-3" size={48} />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Upload Failed</h2>
          <p className="text-gray-400 text-sm mb-6">{error}</p>
          <button
            onClick={() => navigate("/send")}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}