import {
  getAllStates,
  getStateById,
  getTotalStates,
  addState,
  updateState,
  deleteState,
} from "./services/stateFileService.js";

async function main() {
  try {
    // INITIAL DATA
    console.log("Initial count:", await getTotalStates());

    // CREATE
    const createdState = await addState({
      id: 6,
      name: "Rajasthan",
      capital: "Jodhpur",
    });

    console.log("Created:", createdState);

    // READ
    const state = await getStateById(6);

    console.log("Retrieved:", state);

    // UPDATE
    const updatedState = await updateState(6, {
      capital: "Jaipur",
    });

    console.log("Updated:", updatedState);

    // DELETE
    const deletedState = await deleteState(6);

    console.log("Deleted:", deletedState);

    // VERIFY
    console.log("Find deleted state:", await getStateById(6));

    console.log("Final count:", await getTotalStates());

    console.log("Final states:", await getAllStates());
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
