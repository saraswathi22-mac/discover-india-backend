import {
  getAllStates,
  getStateById,
  getTotalStates,
} from "./services/stateService.js";

console.log("Welcome to Discover India Backend!");

console.log("\nAll States:");
console.log(getAllStates());

console.log("\nState with ID 2:");
console.log(getStateById(2));

console.log("\nTotal States:");
console.log(getTotalStates());

console.log("\nState with ID 5:");
console.log(getStateById(5));