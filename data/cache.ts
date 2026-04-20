import { get, set, del, keys } from "idb-keyval";
import type { Data } from "./schema";
import type { MultiViewLayout } from "./layout-types";

const SCHEMA_VERSION = "v2";
const DATA_KEY = `data:${SCHEMA_VERSION}`;
const LAYOUT_KEY = `layout:${SCHEMA_VERSION}`;
const THEME_KEY = `theme:${SCHEMA_VERSION}`;

export async function loadData(): Promise<Data | null> {
  return (await get<Data>(DATA_KEY)) ?? null;
}

export async function saveData(data: Data): Promise<void> {
  await set(DATA_KEY, data);
}

export async function loadLayout(): Promise<MultiViewLayout | null> {
  return (await get<MultiViewLayout>(LAYOUT_KEY)) ?? null;
}

export async function saveLayout(layout: MultiViewLayout): Promise<void> {
  await set(LAYOUT_KEY, layout);
}

export async function loadTheme(): Promise<"light" | "dark" | null> {
  return (await get<"light" | "dark">(THEME_KEY)) ?? null;
}

export async function saveTheme(t: "light" | "dark"): Promise<void> {
  await set(THEME_KEY, t);
}

export async function purgeData(): Promise<void> {
  await del(DATA_KEY);
}

export async function purgeAll(): Promise<void> {
  const all = await keys();
  for (const k of all) await del(k as string);
}
