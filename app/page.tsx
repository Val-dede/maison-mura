"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/data/store";
import { UploadScreen } from "@/components/upload/upload-modal";
import { Sidebar } from "@/components/shell/sidebar";
import { Topbar } from "@/components/shell/topbar";
import { DashboardGrid } from "@/components/grid/dashboard-grid";

function MobileGate() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 text-center">
      <div>
        <p className="topbar__kicker mb-2">Desktop requis</p>
        <h1 className="topbar__title mb-3">
          Ouvrez sur un écran plus large
        </h1>
        <p className="text-[var(--ink-mid)] max-w-md">
          Ce tableau de bord a besoin d'au moins 1024 px pour le drag &
          drop des widgets.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const hydrate = useStore((s) => s.hydrate);
  const dataReady = useStore((s) => s.dataReady);
  const theme = useStore((s) => s.theme);
  const [isDesktop, setIsDesktop] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void hydrate().then(() => setHydrated(true));
  }, [hydrate]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("esnabs-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!hydrated) return null;
  if (!isDesktop) return <MobileGate />;
  if (!dataReady) return <UploadScreen />;

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Topbar />
        <div className="page">
          <DashboardGrid />
        </div>
      </main>
    </div>
  );
}
