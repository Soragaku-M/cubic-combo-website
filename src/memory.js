// For memory-related functions.
// No, Scrap that. It's now the 4d function thing - Soragaku-M.
"use strict";
var comboSlot1 = 1;
function rotate4D() {
	if (Math.random()<0.0078125) {
		document.getElementById("memory0001").hidden = false;
	} else {
		document.getElementById("memory0001").hidden = true;
	}
	if (Math.random()<0.25) {
		document.getElementById("memory0002").hidden = false;
	} else {
		document.getElementById("memory0002").hidden = true;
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
	comboSlot1 = Math.floor(Math.random()*99)+1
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
}
rotate4D();