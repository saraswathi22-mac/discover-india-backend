import { getStateById } from "./services/stateFileService.js";

async function main() {
  try {
    const state = await getStateById(100);

    console.log("Retrieved state:", state);
  } catch (error) {
    console.error(error);
  }
}

main();
