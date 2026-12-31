// Put all stuff that depends on other stuff here.
"use strict";

// We want this to be first so that functions that depend on it actually run
const baseStorage = new PersistentData(); // Do not use this
const storage = new PersistentData(); // Use this for all your storage needs
storage.load(localStorage.getItem("CubicComboWebsite"));
setInterval(() => storage.save(), 500);
var hasInitialized = false;

(async function() {
	// Renders missing HTML.
	await Incremental.render();

	// Initialises all doors to work as expected.
	for (let door of Array.from(document.getElementsByClassName("door"))) {
		door.innerText = "Go to " + (door.dataset.extDestination ?? door.dataset.destination);
		door.addEventListener("click", () => enterRoom(door.dataset.intDestination ?? door.dataset.destination.toLowerCase().replaceAll(" ", "_")));
	}

	// Visual stuff
	lightMode();
	rotate4D();

	// Render the entrance only after all scripts have finished.
	hasInitialized = true;
	enterRoom("entrance");
})()