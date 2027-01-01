// Put all stuff that depends on other stuff here.
"use strict";

var baseStorage, storage;
var hasInitialized = false;

(async function() {
	// Bootloads the incremental.
	await Incremental.boot();

	// We want this to be first so that functions that depend on it actually run
	baseStorage = new PersistentData(); // Do not use this
	storage = new PersistentData(); // Use this for all your storage needs
	storage.load(localStorage.getItem("CubicComboWebsite"));
	setInterval(() => storage.save(), 500);

	// Renders missing HTML.
	await Incremental.render();
	await Incremental.initialize();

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