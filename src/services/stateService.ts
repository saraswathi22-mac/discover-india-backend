import { states } from "../data/states.js";

export function getAllStates() {
  return states;
}

export function getStateById(id: number) {
  return states.find((state) => state.id === id);
}

export function getTotalStates() {
  return states.length;
}
