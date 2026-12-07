// For visual-related stuff.
"use strict";
var displayMode = "light";
function bodymizeA() {
	let hue = Math.random() * 360;
	document.body.style.backgroundColor= "hsl(" + hue + "deg, " + (Math.random() * 85 + 15) + "%, " + (Math.random() * 10 + (displayMode === "light" ? 90 : 0)) + "%)";
	setTimeout(bodymizeA,1000+59000*Math.random());
}
function bodymizeB() {
	let hue = Math.random() * 360;
	document.body.style.color= "hsl(" + hue + "deg, " + (Math.random() * 85 + 15) + "%, " + (Math.random() * 10 + (displayMode === "light" ? 0 : 90)) + "%)";
	setTimeout(bodymizeB,1000+59000*Math.random());
}
setTimeout(bodymizeA, 1000+59000*Math.random());
setTimeout(bodymizeB, 1000+59000*Math.random());

const editColors = {
	light: {
		Soragaku: "#0ff",
		alemaninc: "#00f",
		xhwzwka: "#f00"
	},
	dark: {
		Soragaku: "#0f0",
		alemaninc: "#f0f",
		xhwzwka: "#f90"
	}
}
function lightMode() {
	displayMode = "light";
	document.body.style.backgroundColor="#fff";
	document.body.style.color="#000";
	for (let user in editColors.light) {
		Array.from(document.getElementsByClassName(user)).forEach(x => x.style.color = editColors.light[user]);
		Array.from(document.getElementsByClassName(user + "-BG")).forEach(x => x.style["background-color"] = editColors.light[user]);
	}
	document.getElementById("cubicLogo").src = "img/LogoLight.png"
}
function darkMode() {
	displayMode = "dark";
	document.body.style.backgroundColor="#000";
	document.body.style.color="#fff";
	for (let user in editColors.dark) {
		Array.from(document.getElementsByClassName(user)).forEach(x => x.style.color = editColors.dark[user]);
		Array.from(document.getElementsByClassName(user + "-BG")).forEach(x => x.style["background-color"] = editColors.dark[user]);
	}
	document.getElementById("cubicLogo").src = "img/LogoDark.png"
}
var currentRoom;
// Hides the current room, and opens another one.
function enterRoom(id) {
	console.log(id);
	if (currentRoom !== undefined) {
		document.getElementById("room_" + currentRoom).style.display = "none";
	}
	currentRoom = id;
	document.getElementById("room_" + id).style.display = "inline-block";
	// If this room is part of the mapa, add it to the list of seen rooms.
	let mapId = mapRoomToId[id];
	if (mapId !== undefined) {
		console.log(mapId);
		storage.mapRoomsSeen[Math.floor(mapId / 32)] ^= 2 ** (mapId % 32);
	}
}