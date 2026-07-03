import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

export default function Receive() {
  const navigate = useNavigate();
  const receiveLink = "https://cross-drop-one.vercel.app/receive/demo123";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 pt-4 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white text-lg font-bold">Ready to Receive</h1>
        </div>
      </div>

      {/* QR Code */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <p className="text-gray-500 text-sm text-center mb-6">
          Ask the sender to scan this QR code to connect
        </p>

        <div className="bg-white p-5 rounded-3xl shadow-lg mb-6">
        <QRCodeSVG value={receiveLink} size={180} />
        </div>

        <div className="bg-white rounded-2xl p-4 w-full text-center shadow-sm mb-4">
          <p className="text-gray-500 text-sm mb-2">Waiting for sender...</p>
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="text-red-500 font-semibold border border-red-200 bg-red-50 px-8 py-2 rounded-xl"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}