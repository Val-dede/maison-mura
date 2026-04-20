"use client";
import { Responsive, WidthProvider, type Layout } from "react-grid-layout";
import { Tile } from "./tile";
import { useStore } from "@/data/store";

const Grid = WidthProvider(Responsive);

export function DashboardGrid() {
  const view = useStore((s) => s.layout.currentView);
  const tiles = useStore((s) => s.layout.views[s.layout.currentView].tiles);
  const updateTiles = useStore((s) => s.updateCurrentViewTiles);

  const layout: Layout[] = tiles.map((t) => ({
    i: t.id,
    x: t.x,
    y: t.y,
    w: t.w,
    h: t.h,
    minW: 2,
    minH: 2,
  }));

  return (
    <Grid
      key={view}
      className="layout"
      layouts={{ lg: layout }}
      breakpoints={{ lg: 1024 }}
      cols={{ lg: 12 }}
      rowHeight={64}
      margin={[20, 20]}
      containerPadding={[0, 0]}
      draggableHandle=".drag-handle"
      onLayoutChange={(l) => {
        const next = tiles.map((t) => {
          const n = l.find((x) => x.i === t.id);
          return n ? { ...t, x: n.x, y: n.y, w: n.w, h: n.h } : t;
        });
        const changed = next.some((t, i) => {
          const o = tiles[i];
          return (
            t.x !== o.x || t.y !== o.y || t.w !== o.w || t.h !== o.h
          );
        });
        if (changed) void updateTiles(next);
      }}
    >
      {tiles.map((t) => (
        <div key={t.id}>
          <Tile tileId={t.id} kpiId={t.kpiId} />
        </div>
      ))}
    </Grid>
  );
}
