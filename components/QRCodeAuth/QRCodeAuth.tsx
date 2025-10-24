"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { customFetch } from "../providers/customFetch";

interface QRCodeAuthProps {
  userId: string;
}

export default function QRCodeAuth({ userId }: QRCodeAuthProps) {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        // دریافت token از backend
        const response = await customFetch("/auth/create-token", {
          uid: userId,
          customClaims: {
            source: "unity",
            role: "user",
          },
        });

        const authToken = response?.token;
        if (!authToken) {
          throw new Error("No token received from backend");
        }

        setToken(authToken);

        // ایجاد QR code از token
        const qrDataUrl = await QRCode.toDataURL(authToken, {
          errorCorrectionLevel: "H",
          type: "image/png",
          width: 400,
          margin: 2,
          color: {
            dark: "#1a1a2e", // تم تیره (اسمش: abyss)
            light: "#f5f5f5", // تم روشن
          },
        });

        setQrCode(qrDataUrl);
      } catch (error) {
        console.error("Failed to generate QR code:", error);
      } finally {
        setIsLoading(false);
      }
    };

    generateQRCode();
  }, [userId]);

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="flex flex-col gap-3 items-center justify-center bg-gradient-to-b from-gray-50 to-white rounded-lg border border-gray-100 w-full h-full">
      {/* QR Code - مناسب برای 1/3 صفحه */}
      <div className="bg-white p-4 rounded-lg border-2 border-gray-200 shadow-sm">
        {qrCode ? (
          <img
            src={qrCode}
            alt="Authentication QR Code"
            className="w-[300px] h-[300px]"
          />
        ) : (
          <div className="w-56 h-56 bg-gray-200 rounded flex items-center justify-center">
            <span className="text-xs text-gray-500">Loading...</span>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="text-xs font-semibold text-gray-800">
          Scan to Login
        </p>
        <p className="text-xs text-gray-600 mt-0.5 leading-tight">
          New code each session
        </p>
      </div>

      {/* Open QR Button */}
      <button
        onClick={handleOpenModal}
        className="w-full px-3 py-1.5 rounded text-xs font-medium transition-all bg-gray-800 text-white hover:bg-gray-900"
      >
        Open QR
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white p-8 rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {qrCode && (
              <img
                src={qrCode}
                alt="Authentication QR Code"
                className="w-[700px] h-[700px]"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
