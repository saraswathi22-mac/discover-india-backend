import {
  addState,
  updateState,
  deleteState,
} from "./services/stateFileService.js";

async function main() {
  try {
    await addState({
      id: 100,
      name: "Goa",
      capital: "Panaji",
    });

    await updateState(100, {
      capital: "Panaji",
    });

    await deleteState(100);

    console.log("All CRUD operations completed!");
  } catch (error) {
    console.error(error);
  }
}

main();