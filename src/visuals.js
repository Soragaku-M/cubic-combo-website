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
		Soragaku: new Color(0, 255, 255),
		"Soragaku-faded": new Color(127, 255, 255),
		alemaninc: new Color(0, 0, 255),
		xhwzwka: new Color(255, 0, 0),
	},
	dark: {
		Soragaku: new Color(0, 255, 0),
		"Soragaku-faded": new Color(0, 127, 0),
		alemaninc: new Color(255, 0, 255),
		xhwzwka: new Color(255, 153, 0)
	}
}
function lightMode() {
	displayMode = "light";
	document.body.style.backgroundColor="#fff";
	document.body.style.color="#000";
	for (let user in editColors.light) {
		Array.from(document.getElementsByClassName(user)).forEach(x => x.style.color = editColors.light[user]);
		Array.from(document.getElementsByClassName(user + "-BG")).forEach(function(x) {
			x.style["background-color"] = editColors.light[user];
			x.style["color"] = editColors.light[user].blackOrWhiteContrast;
		});
	}
	document.getElementById("cubicLogo").src = "img/LogoLight.png"
}
function darkMode() {
	displayMode = "dark";
	document.body.style.backgroundColor="#000";
	document.body.style.color="#fff";
	for (let user in editColors.dark) {
		Array.from(document.getElementsByClassName(user)).forEach(x => x.style.color = editColors.dark[user]);
		Array.from(document.getElementsByClassName(user + "-BG")).forEach(function(x) {
			x.style["background-color"] = editColors.dark[user];
			x.style["color"] = editColors.dark[user].blackOrWhiteContrast;
		});
	}
	document.getElementById("cubicLogo").src = "img/LogoDark.png"
}