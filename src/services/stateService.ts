import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { State } from "../types/state.js";

export async function getAllStates(): Promise<State[]> {
  const filePath = resolve("src/data/states.json");

  const data = await readFile(filePath, "utf-8");

  return JSON.parse(data) as State[];
}

export async function getStateById(id: number): Promise<State | undefined> {
  const states = await getAllStates();

  return states.find((state) => state.id === id);
}

export async function getTotalStates(): Promise<number> {
  const states = await getAllStates();

  return states.length;
}
