"use client";
import { useCallback, useState } from "react";

export function UploadDropzone({
  onFile,
}: {
  onFile: (f: File) => void;
}) {
  const [hover, setHover] = useState(false);
  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setHover(false);
      const f = e.dataTransfer.files?.[0];
      if (f) onFile(f);
    },
    [onFile],
  );
  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={onDrop}
      className={`dropzone ${hover ? "is-hover" : ""}`}
    >
      <input
        type="file"
        className="hidden"
        accept=".xlsx,.xls,.csv,.zip"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
      <div className="dropzone__title">Déposez votre fichier</div>
      <div className="dropzone__hint">XLSX, ZIP de CSV, ou CSV individuel</div>
    </label>
  );
}
