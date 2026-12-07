// Put functions here that may be useful in a variety of contexts (e.g. maths).
"use strict";

// Generates an array of the integers from 1 to `length`. If `from0` is true all entries are decreased by 1.
function countTo(length, from0 = false) {
    return Array(length).fill(0).map((_, index) => index + (from0 ? 0 : 1));
}

// Returns a random integer in a range.
function ranint(min, max) {
    return Math.floor(min + (max + 1 - min) * Math.random());
}

// Removes a random element from an array and returns that element.
function popRandom(array) {
    return array.splice(ranint(0, array.length - 1), 1)[0];
}

// Sorts an array by a function.
function sortBy(array, value) {
    return array.map(x => [x, value(x)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}

// Randomises an array.
function shuffle(array) {
    return sortBy(array, () => Math.random());
}

// Converts a number to an ordinal number.
function ordinalNumber(num){
    return num + "<sup>" + (((num % 10 === 1) && (num %100 !== 11)) ? "st" : ((num % 10 === 2) && (num % 100 !== 12)) ? "nd" : ((num % 10 === 3) && (num % 100 !== 13)) ? "rd" : "th") + "</sup>";
}

function playNote(note) {
	if (note==60) {
		document.getElementById("noteC4").currentTime=0;
		document.getElementById("noteC4").play();
	}
	if (note==65) {
		document.getElementById("noteF4").currentTime=0;
		document.getElementById("noteF4").play();
	}
	if (note==67) {
		document.getElementById("noteG4").currentTime=0;
		document.getElementById("noteG4").play();
	}
	if (note==72) {
		document.getElementById("noteC5").currentTime=0;
		document.getElementById("noteC5").play();
	}
}