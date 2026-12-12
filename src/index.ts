import {
  getAllStates,
  getStateById,
  getTotalStates,
} from "./services/stateService.js";

async function main(): Promise<void> {
  try {
    console.log("Fetching state information...");

    const [states, state, total] = await Promise.all([
      getAllStates(),
      getStateById(2),
      getTotalStates(),
    ]);

    console.log("All States:", states);
    console.log("Selected State:", state);
    console.log("Total States:", total);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error:", error.message);
    } else {
      console.error("An unexpected error occurred");
    }

    process.exitCode = 1;
  } finally {
    console.log("Operation completed");
  }
}

main();