import { readFile, writeFile } from "node:fs/promises";
import type { State } from "../types/state.js";

const FILE_PATH = "src/data/states.json";

async function readStates(): Promise<State[]> {
  const data = await readFile(FILE_PATH, "utf8");

  return JSON.parse(data);
}

async function writeStates(states: State[]): Promise<void> {
  await writeFile(FILE_PATH, JSON.stringify(states, null, 2), "utf8");
}

export async function getAllStates(): Promise<State[]> {
  return readStates();
}

export async function getStateById(id: number): Promise<State | undefined> {
  const states = await readStates();

  return states.find((state) => state.id === id);
}

export async function getTotalStates(): Promise<number> {
  const states = await readStates();

  return states.length;
}

export async function addState(newState: State): Promise<State> {
  const states = await readStates();

  const existingState = states.find((state) => state.id === newState.id);

  if (existingState) {
    throw new Error("State already exists!");
  }

  states.push(newState);

  await writeStates(states);

  return newState;
}

export async function updateState(
  id: number,
  updates: Partial<Omit<State, "id">>
): Promise<State> {
  const states = await readStates();

  const existingState = states.find((state) => state.id === id);

  if (!existingState) {
    throw new Error("State not found!");
  }

  const updatedState: State = {
    ...existingState,
    ...updates,
    id: existingState.id,
  };

  const updatedStates = states.map((state) =>
    state.id === id ? updatedState : state
  );

  await writeStates(updatedStates);

  return updatedState;
}

export async function deleteState(id: number): Promise<State> {
  const states = await readStates();

  const existingState = states.find((state) => state.id === id);

  if (!existingState) {
    throw new Error("State not found!");
  }

  const filteredStates = states.filter((state) => state.id !== id);

  await writeStates(filteredStates);

  return existingState;
}
