"use client";
import { useStore } from "@/data/store";
import type { ViewId } from "@/data/layout-types";
import { Icon } from "./icon";

const ITEMS: Array<{ id: ViewId; label: string; icon: "home" | "sales" | "users" | "marketing" }> = [
  { id: "accueil", label: "Accueil", icon: "home" },
  { id: "ventes", label: "Ventes", icon: "sales" },
  { id: "clients", label: "Clients", icon: "users" },
  { id: "marketing", label: "Marketing", icon: "marketing" },
];

export function Sidebar() {
  const current = useStore((s) => s.layout.currentView);
  const setCurrentView = useStore((s) => s.setCurrentView);
  return (
    <aside className="sidebar" aria-label="Navigation principale">
      <div className="sidebar__logo" title="Maison Mura">
        <span className="mono-letter">M</span>
      </div>
      <nav className="sidebar__nav">
        {ITEMS.map((it) => (
          <button
            key={it.id}
            onClick={() => setCurrentView(it.id)}
            className={`sidebar__item ${current === it.id ? "is-active" : ""}`}
            aria-label={it.label}
            aria-current={current === it.id ? "page" : undefined}
          >
            <Icon name={it.icon} size={20} />
            <span className="sidebar__label">{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar__avatar" title="Utilisateur">
        U
      </div>
    </aside>
  );
}
