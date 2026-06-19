"use client";

import { QRCodeCanvas } from "qrcode.react";
import { SITE_URL } from "@/lib/config";

export default function QRBlock() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-white p-6 shadow-card ring-1 ring-grafite/5 sm:flex-row sm:gap-6">
      <div className="rounded-2xl bg-areia p-4">
        <QRCodeCanvas
          value={SITE_URL}
          size={160}
          level="M"
          marginSize={2}
          fgColor="#22333B"
          bgColor="#F6F1E7"
          aria-label="QR Code para acessar o CulturaConecta Floripa"
        />
      </div>
      <div className="text-center sm:text-left">
        <h3 className="font-display text-lg font-bold text-grafite">
          Leve a cultura no bolso
        </h3>
        <p className="mt-1 text-sm text-grafite/70">
          Aponte a câmera para acessar o CulturaConecta Floripa.
        </p>
        <p className="mt-3 break-all text-xs text-grafite/50">{SITE_URL}</p>
      </div>
    </div>
  );
}
