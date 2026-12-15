import { readFile, writeFile } from "node:fs/promises";
import type { State } from "../types/state.js";
import { validateState } from "../utils/stateValidator.js";
import { logActivity } from "../utils/logger.js";

const FILE_PATH = "src/data/states.json";

async function readStates(): Promise<State[]> {
  try {
    const data = await readFile(FILE_PATH, "utf8");

    const states = JSON.parse(data);

    if (!Array.isArray(states)) {
      throw new Error("Invalid states data format!");
    }

    return states;
  } catch (error) {
    console.error("Error reading states file:", error);

    throw error;
  }
}

async function writeStates(states: State[]): Promise<void> {
  try {
    await writeFile(FILE_PATH, JSON.stringify(states, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing states file:", error);

    throw error;
  }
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
  validateState(newState);

  const states = await readStates();

  const existingState = states.find((state) => state.id === newState.id);

  if (existingState) {
    throw new Error("State ID already exists!");
  }

  const duplicateName = states.some(
    (state) =>
      state.name.trim().toLowerCase() === newState.name.trim().toLowerCase()
  );

  if (duplicateName) {
    throw new Error("State name already exists!");
  }

  states.push(newState);

  await writeStates(states);

  await logActivity(
    `CREATE: State added - ${newState.name} (ID: ${newState.id})`
  );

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

  validateState(updatedState);

  const updatedStates = states.map((state) =>
    state.id === id ? updatedState : state
  );

  await writeStates(updatedStates);

  await logActivity(`UPDATE: State updated - ${updatedState.name} (ID: ${id})`);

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

  await logActivity(
    `DELETE: State deleted - ${existingState.name} (ID: ${id})`
  );

  return existingState;
}
