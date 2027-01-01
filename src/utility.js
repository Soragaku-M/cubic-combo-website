// Put functions here that may be useful in a variety of contexts (e.g. maths).
"use strict";

/**
 * Generates an array of the integers from 1 to `length`.
 * If `from0` is true all entries are decreased by 1.
 * @param {number} length 
 * @param {boolean} from0 
 * @returns {number[]} [1..length]
 */
function countTo(length, from0 = false) {
    return Array(length).fill(0).map((_, index) => index + (from0 ? 0 : 1));
}

/**
 * Returns a random integer within a range.
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
function ranint(min, max) {
    return Math.floor(min + (max + 1 - min) * Math.random());
}

/**
 * Returns a random element of an array.
 * @param {*[]} array 
 * @returns {*}
 */
function arrayRandom(array) {
    return array[ranint(0, array.length - 1)];
}

/**
 * Removes a random element from an array and returns that element.
 * @param {*[]} array 
 * @returns {*} 
 */
function popRandom(array) {
    return array.splice(ranint(0, array.length - 1), 1)[0];
}

/**
 * Sorts an array according to a function assigning a value to each element.
 * @param {*[]} array 
 * @param {(val: *) => number} value
 * @returns {*[]} array
 */
function sortBy(array, value) {
    return array.map(x => [x, value(x)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}

/**
 * Randomises the order of an array's elements.
 * @param {*[]} array 
 * @returns {*[]} the array input in random order
 */
function shuffle(array) {
    return sortBy(array, () => Math.random());
}

/**
 * Converts a number to its ordinal representation (1st, 2nd, etc.).
 * @param {number} num 
 * @returns {string}
 */
function ordinalNumber(num){
    return num + "<sup>" + (((num % 10 === 1) && (num %100 !== 11)) ? "st" : ((num % 10 === 2) && (num % 100 !== 12)) ? "nd" : ((num % 10 === 3) && (num % 100 !== 13)) ? "rd" : "th") + "</sup>";
}

/**
 * Removes an element from an array (if it exists).
 * @param {*[]} array 
 * @param {*} element 
 * @returns the array with the given element removed.
 */
function removeFromArray(array, element) {
    let guard = structuredClone(array);
    let index = guard.indexOf(element);
    if (index !== -1) {
        guard.splice(guard.indexOf(element), 1);
    }
    return guard;
}
/**
 * Returns the array of prime factors of a number.
 * @param {number | BigInt} num The number to find the prime factors of.
 * @returns {BigInt[]}
 */
function primeFactors(num) {
	num = BigInt(num)
	let primes=[]
	let divisor=2n	// Divisor starts at 2, otherwise the program would divide by 1 repeatedly
	while ((num > 1n) && (divisor * divisor <= num)) {
		if (num % divisor === 0n) {
			num /= divisor
			primes.push(divisor)
		} else {
			divisor++
		}
	}
	if (num>1n) {  // This is so that 1 isn't listed as a factor
		primes.push(num)
	}
	return primes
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

/**
 * Retrieves the contents of a text file.
 * @param {string} path The absolute path of the file.
 * @returns {string}
 */

async function getFile(path) {
	let file = await fetch(path);
	let bytes = await file.bytes();
	return new TextDecoder().decode(bytes).replaceAll("\r", "");
}
/**
 * Formats a Decimal. Placeholder while I figure out a better way to do this.
 * @param {Decimal} number The number to format.
 * @param {number} precision The precision to use.
 * @returns {string}
 */
function formatDecimal(number, precision = 2) {
	if (number < 1e6) {
		return number.toFixed(Math.max(precision - number.max(1).log10().floor().toNumber(), 0));
	} else {
		return formatDecimal(number.div(number.log10().floor().pow10()), precision) + "e" + number.log10().floor().toString()
	}
}
/**
 * Formats a normal number. Placeholder while I figure out a better way to do this.
 * @param {number} number The number to format.
 * @param {number} precision The precision to use.
 * @returns {string}
 */
function formatNumber(number, precision = 2) {
	return formatDecimal(new Decimal(number), precision);
}