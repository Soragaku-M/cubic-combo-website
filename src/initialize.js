// Put all stuff that depends on other stuff here.
"use strict";

lightMode();
// Initialises all doors to work as expected.
for (let door of Array.from(document.getElementsByClassName("door"))) {
	door.innerText = "Go to " + (door.dataset.extDestination ?? door.dataset.destination);
	door.addEventListener("click", () => enterRoom(door.dataset.intDestination ?? door.dataset.destination.toLowerCase().replaceAll(" ", "_")));
}