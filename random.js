function bodymizeA() {
	document.body.style.backgroundColor="#"+ Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0");
	setTimeout(bodymizeA,10000/Math.random());
}
function bodymizeB() {
	document.body.style.color="#"+ Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0");
	setTimeout(bodymizeB,10000/Math.random());
} 
function lightMode() {
	document.body.style.backgroundColor="#fff";
	document.body.style.color="#000";
	document.getElementById("Soragaku").color="#0ff";
	document.getElementById("Soragaku-BG").backgroundColor="#0ff";
	document.getElementById("alemaninc").color="#00f";
	document.getElementById("xhwzwka").color="#f00";
}

function darkMode() {
	document.body.style.backgroundColor="#000";
	document.body.style.color="#fff";
	document.getElementById("Soragaku").color="#0f0";
	document.getElementById("Soragaku-BG").backgroundColor="#0f0";
	document.getElementById("alemaninc").color="#f0f";
	document.getElementById("xhwzwka").color="#ff8000";
}
setTimeout(bodymizeA, 10000/Math.random());
setTimeout(bodymizeB, 10000/Math.random());