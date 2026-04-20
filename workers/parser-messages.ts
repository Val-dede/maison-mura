import type { Data } from "@/data/schema";

export type ParseRequest = {
  type: "parse";
  file: File | ArrayBuffer;
  fileName: string;
};

export type ParseProgress = {
  type: "progress";
  pct: number;
  label: string;
};

export type ParseDone =
  | { type: "done"; data: Data; errors: string[] }
  | { type: "error"; error: string };

export type ParserOutgoing = ParseProgress | ParseDone;
