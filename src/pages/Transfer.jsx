import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export default function Transfer() {
  const navigate = useNavigate();
  const [stage, setStage] = useState("preparing"); // preparing, ready, expired
  const [countdown, setCountdown] = useState(300); // 5 minutes

  // Simulate file preparation
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("ready");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Countdown timer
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

  const shareLink = "https://cross-drop-one.vercel.app/receive/demo123";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 pb-20">

      {/* Preparing Stage */}
      {stage === "preparing" && (
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-4xl">📤</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Preparing Files...</h2>
          <p className="text-gray-400 text-sm">Getting your files ready to send</p>
        </div>
      )}

      {/* Ready Stage */}
      {stage === "ready" && (
        <div className="w-full">
          <div className="text-center mb-6">
            <CheckCircle className="text-green-500 mx-auto mb-2" size={48} />
            <h2 className="text-xl font-bold text-gray-800">Files Ready!</h2>
            <p className="text-gray-400 text-sm">Show this QR code to the receiver</p>
          </div>

          {/* QR Code */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-center shadow-lg mb-4">
            <QRCodeSVG value={shareLink} size={200} />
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
              onClick={() => navigator.clipboard.writeText(shareLink)}
              className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg font-semibold"
            >
              Copy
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

      {/* Expired Stage */}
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
    </div>
  );
}