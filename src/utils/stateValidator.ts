import type { State } from "../types/state.js";

export function validateState(state: State): void {
  if (!Number.isInteger(state.id) || state.id <= 0) {
    throw new Error("State ID must be a positive integer!");
  }

  if (!state.name.trim()) {
    throw new Error("State name is required!");
  }

  if (!state.capital.trim()) {
    throw new Error("State capital is required!");
  }
}
