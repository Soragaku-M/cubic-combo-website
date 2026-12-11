// For memory-related functions.
// No, Scrap that. It's now the 4d function thing - Soragaku-M.
"use strict";
const storyParts = ["<p style=\"color: #0ff;\">Soragaku-M: Hello</p>",
                    "<p style=\"color: #f00;\">Red: SORAGAKU-M!</p>",
					"<p style=\"color: #00f;\">Blue: Why don't I exist?</p>",
					"<p style=\"color: #90f;\">Spacebroke: *steals the Opposition's terraformation powers*</p>",
					"<p style=\"color: #0ff;\">Soragaku-M: This place is empty</p>",
					"<p style=\"color: #00f;\">alemaninc: In that case, I'll delete it.</p>",
					"<p style=\"color: #f00;\">xhwzwka: Nah, I don't care about the clutter crisis</p>"];
var shuffledStoryParts = [];
var comboSlot1 = 1;
function rotate4D() {
	shuffledStoryParts = shuffle(storyParts);
	if (Math.random()<0.0078125) {
		document.getElementById("memory0001").hidden = false;
	} else {
		document.getElementById("memory0001").hidden = true;
	}
	if (Math.random()<0.0078125) {
		document.getElementById("memory0003").hidden = false;
	} else {
		document.getElementById("memory0003").hidden = true;
	}
	if (Math.random()<0.0078125) {
		document.getElementById("memory0004").hidden = false;
	} else {
		document.getElementById("memory0004").hidden = true;
	}
	document.getElementById("cubicRandom"+comboSlot1.toString()).innerHTML=""
//	comboSlot1 = Math.floor(Math.random()*109)+1
	//comboSlot1 = 1; We will not have cubic randoms until they are refactored because bug
	comboSlot1 = 26; //At least put it in a good spot. - Soragaku-M
	document.getElementById("cubicRandom"+comboSlot1.toString()).innerHTML=`<div class="Soragaku" style="color: #0ff; background-color: white; width: fit-content; font-family: Arial;">
		<table>
		<tr>
		<th>GET UP!</th>
		<th></th>
		</tr>
		<tr>
		<td>0GM</td>
		<td>Soragaku-M</td>
		</tr>
		<tr>
		<td>1GM</td>
		<td>Soragaku-M</td>
		</tr>
		<tr>
		<td>2GM</td>
		<td>Soragaku-M</td>
		</tr>
		</table>
      </div>`
	  storyMakerHTML();
}
function storyMakerHTML() {
	for (let i = 0; i < shuffledStoryParts.length; i++) {
		let part = document.createElement("div");
		part.innerHTML = shuffledStoryParts[i];
		document.getElementById("storyStuff").appendChild(part);
	}
}
