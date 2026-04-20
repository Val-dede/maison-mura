"use client";
import { useState } from "react";
import { UploadDropzone } from "./upload-dropzone";
import { parseFile, parseBundledSample } from "@/lib/parse-client";
import { useStore } from "@/data/store";

const SAMPLE_FILES = [
  { name: "orders.csv", url: "/sample/orders.csv" },
  { name: "order_items.csv", url: "/sample/order_items.csv" },
  { name: "customers.csv", url: "/sample/customers.csv" },
  { name: "products.csv", url: "/sample/products.csv" },
  { name: "returns.csv", url: "/sample/returns.csv" },
  { name: "marketing_campaigns.csv", url: "/sample/marketing_campaigns.csv" },
  { name: "web_traffic.csv", url: "/sample/web_traffic.csv" },
];

export function UploadScreen() {
  const setData = useStore((s) => s.setData);
  const setParsing = useStore((s) => s.setParsing);
  const progressPct = useStore((s) => s.parsingPct);
  const progressLabel = useStore((s) => s.parsingLabel);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleFile = (f: File) => {
    setError(null);
    setBusy(true);
    parseFile(f, {
      onProgress: setParsing,
      onDone: async (d, errors) => {
        await setData(d, errors);
        setBusy(false);
      },
      onError: (msg) => {
        setError(msg);
        setBusy(false);
      },
    });
  };

  const handleSample = async () => {
    setError(null);
    setBusy(true);
    try {
      await parseBundledSample(SAMPLE_FILES, {
        onProgress: setParsing,
        onDone: async (d, errors) => {
          await setData(d, errors);
          setBusy(false);
        },
        onError: (msg) => {
          setError(msg);
          setBusy(false);
        },
      });
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="upload-screen">
      <div className="upload-card">
        <p className="upload-kicker">Maison Mura · Tableau de bord</p>
        <h1 className="upload-title">Importez vos données</h1>
        <p className="text-[var(--ink-mid)] mb-6">
          XLSX multi-onglets, ZIP de CSV, ou CSV individuel. Les données
          restent dans votre navigateur.
        </p>
        <UploadDropzone onFile={handleFile} />
        <div className="my-6 flex items-center gap-3 text-[var(--ink-soft)]">
          <div className="flex-1 border-t border-[var(--border)]" />
          <span className="topbar__kicker">ou</span>
          <div className="flex-1 border-t border-[var(--border)]" />
        </div>
        <button
          onClick={handleSample}
          disabled={busy}
          className="btn-primary"
        >
          Charger le dataset démo
        </button>
        {busy && (
          <div className="mt-6">
            <div className="progress-bar">
              <div
                className="progress-bar__fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="text-xs text-[var(--ink-soft)] mt-2 font-mono">
              {progressLabel}
            </div>
          </div>
        )}
        {error && (
          <div className="mt-6 text-sm" style={{ color: "var(--negative)" }}>
            Impossible de lire ce fichier : {error}
          </div>
        )}
      </div>
    </div>
  );
}
