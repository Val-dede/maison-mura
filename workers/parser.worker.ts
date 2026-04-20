/// <reference lib="webworker" />
import * as XLSX from "xlsx";
import { unzipSync, strFromU8 } from "fflate";
import { adapters, detectTable } from "@/data/adapter";
import type { Data, TableName } from "@/data/schema";
import type { ParseRequest, ParserOutgoing } from "./parser-messages";

const ctx: DedicatedWorkerGlobalScope =
  self as unknown as DedicatedWorkerGlobalScope;

const SHEET_TO_TABLE: Record<string, TableName> = {
  orders: "orders",
  order_items: "orderItems",
  orderitems: "orderItems",
  customers: "customers",
  products: "products",
  returns: "returns",
  marketing_campaigns: "marketingCampaigns",
  marketingcampaigns: "marketingCampaigns",
  web_traffic: "webTraffic",
  webtraffic: "webTraffic",
};

function post(msg: ParserOutgoing) {
  ctx.postMessage(msg);
}

function emptyData(): Data {
  return {
    orders: [],
    orderItems: [],
    customers: [],
    products: [],
    returns: [],
    marketingCampaigns: [],
    webTraffic: [],
  };
}

function parseSheetRows(
  rows: Record<string, string>[],
  table: TableName,
  errors: string[],
): unknown[] {
  const adapter = adapters[table];
  const out: unknown[] = [];
  for (let i = 0; i < rows.length; i++) {
    try {
      out.push(adapter(rows[i]));
    } catch (e) {
      if (errors.length < 20) {
        errors.push(`${table}[${i}]: ${(e as Error).message}`);
      }
    }
  }
  return out;
}

function fillTable(data: Data, table: TableName, rows: unknown[]) {
  (data as unknown as Record<string, unknown[]>)[table] = rows;
}

function identifyByName(name: string): TableName | null {
  const norm = name
    .toLowerCase()
    .replace(/\.csv$/, "")
    .replace(/^.*\//, "");
  return SHEET_TO_TABLE[norm] ?? null;
}

ctx.addEventListener("message", async (ev: MessageEvent<ParseRequest>) => {
  const { file, fileName } = ev.data;
  const errors: string[] = [];
  const data = emptyData();

  try {
    const buf =
      file instanceof ArrayBuffer ? file : await file.arrayBuffer();
    const lower = fileName.toLowerCase();

    if (lower.endsWith(".zip")) {
      post({ type: "progress", pct: 5, label: "Décompression…" });
      const entries = unzipSync(new Uint8Array(buf));
      const files = Object.entries(entries).filter(([n]) =>
        n.toLowerCase().endsWith(".csv"),
      );
      let i = 0;
      for (const [name, content] of files) {
        i++;
        post({
          type: "progress",
          pct: Math.round(10 + (80 * i) / Math.max(files.length, 1)),
          label: `Analyse ${name}`,
        });
        const text = strFromU8(content);
        const wb = XLSX.read(text, { type: "string" });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, string>>(
          sheet,
          { raw: false, defval: "" },
        );
        const table =
          identifyByName(name) ??
          detectTable(Object.keys(rows[0] ?? {}));
        if (!table) {
          errors.push(`Cannot identify ${name}`);
          continue;
        }
        fillTable(data, table, parseSheetRows(rows, table, errors));
      }
    } else if (lower.endsWith(".xlsx") || lower.endsWith(".xls")) {
      post({ type: "progress", pct: 10, label: "Lecture du classeur…" });
      const wb = XLSX.read(buf, { type: "array" });
      const sheets = wb.SheetNames;
      for (let i = 0; i < sheets.length; i++) {
        const name = sheets[i];
        post({
          type: "progress",
          pct: Math.round(15 + (80 * i) / Math.max(sheets.length, 1)),
          label: `Analyse ${name}`,
        });
        const rows = XLSX.utils.sheet_to_json<Record<string, string>>(
          wb.Sheets[name],
          { raw: false, defval: "" },
        );
        const table =
          identifyByName(name) ??
          detectTable(Object.keys(rows[0] ?? {}));
        if (!table) {
          errors.push(`Cannot identify sheet ${name}`);
          continue;
        }
        fillTable(data, table, parseSheetRows(rows, table, errors));
      }
    } else if (lower.endsWith(".csv")) {
      post({ type: "progress", pct: 10, label: "Lecture CSV…" });
      const text = new TextDecoder().decode(buf);
      const wb = XLSX.read(text, { type: "string" });
      const rows = XLSX.utils.sheet_to_json<Record<string, string>>(
        wb.Sheets[wb.SheetNames[0]],
        { raw: false, defval: "" },
      );
      const table =
        identifyByName(fileName) ??
        detectTable(Object.keys(rows[0] ?? {}));
      if (!table) {
        post({ type: "error", error: "Impossible d'identifier la table" });
        return;
      }
      fillTable(data, table, parseSheetRows(rows, table, errors));
    } else {
      post({ type: "error", error: "Format non supporté" });
      return;
    }

    post({ type: "progress", pct: 100, label: "Terminé" });
    post({ type: "done", data, errors });
  } catch (e) {
    post({ type: "error", error: (e as Error).message });
  }
});
