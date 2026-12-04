var displayMode = "light";
function bodymizeA() {
	let hue = Math.random() * 360;
	document.body.style.backgroundColor= "hsl(" + hue + "deg, " + (Math.random() * 85 + 15) + "%, " + (Math.random() * 10 + (displayMode === "light" ? 90 : 0)) + "%)";
	setTimeout(bodymizeA,10000/Math.random());
}
function bodymizeB() {
	let hue = Math.random() * 360;
	document.body.style.backgroundColor= "hsl(" + hue + "deg, " + (Math.random() * 85 + 15) + "%, " + (Math.random() * 10 + (displayMode === "light" ? 0 : 90)) + "%)";
	setTimeout(bodymizeB,10000/Math.random());
}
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
}

function darkMode() {
	displayMode = "dark";
	document.body.style.backgroundColor="#000";
	document.body.style.color="#fff";
	for (let user in editColors.dark) {
		Array.from(document.getElementsByClassName(user)).forEach(x => x.style.color = editColors.dark[user]);
		Array.from(document.getElementsByClassName(user + "-BG")).forEach(x => x.style["background-color"] = editColors.dark[user]);
	}
}
function memory() {
	if (Math.random()<0.0078125) {
		document.getElementById("memory0001").hidden = false;
	} else {
		document.getElementById("memory0001").hidden = true;
	}
}
memory()
lightMode();
setTimeout(bodymizeA, 10000/Math.random());
setTimeout(bodymizeB, 10000/Math.random());
