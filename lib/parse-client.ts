import type { ParserOutgoing } from "@/workers/parser-messages";
import type { Data } from "@/data/schema";

export type ParseCallbacks = {
  onProgress?: (pct: number, label: string) => void;
  onDone?: (data: Data, errors: string[]) => void | Promise<void>;
  onError?: (msg: string) => void;
};

export function parseFile(file: File, cb: ParseCallbacks) {
  const worker = new Worker(
    new URL("../workers/parser.worker.ts", import.meta.url),
    { type: "module" },
  );
  worker.addEventListener(
    "message",
    (ev: MessageEvent<ParserOutgoing>) => {
      const m = ev.data;
      if (m.type === "progress") cb.onProgress?.(m.pct, m.label);
      else if (m.type === "done") {
        void cb.onDone?.(m.data, m.errors);
        worker.terminate();
      } else if (m.type === "error") {
        cb.onError?.(m.error);
        worker.terminate();
      }
    },
  );
  worker.postMessage({ type: "parse", file, fileName: file.name });
}

export async function parseBundledSample(
  files: { name: string; url: string }[],
  cb: ParseCallbacks,
) {
  cb.onProgress?.(2, "Chargement du dataset démo…");
  const buffers = await Promise.all(
    files.map(async (f) => {
      const res = await fetch(f.url);
      if (!res.ok) throw new Error(`Fichier démo manquant : ${f.name}`);
      return { name: f.name, buf: new Uint8Array(await res.arrayBuffer()) };
    }),
  );
  const { zipSync } = await import("fflate");
  const entries: Record<string, Uint8Array> = {};
  for (const f of buffers) entries[f.name] = f.buf;
  const zipped = zipSync(entries);
  const blob = new Blob([zipped.buffer as ArrayBuffer], {
    type: "application/zip",
  });
  const zipFile = new File([blob], "sample.zip", {
    type: "application/zip",
  });
  parseFile(zipFile, cb);
}
