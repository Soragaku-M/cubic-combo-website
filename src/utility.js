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

// Returns a random element from an array.
function arrayRandom(array) {
    return array[ranint(0, array.length - 1)];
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

// Provides functions for dealing with 2-dimensional vectors.
class Vector {
	// Initialises a vector.
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
	// Returns the squared magnitude of this vector.
	get mag2() {
		return this.x * this.x + this.y * this.y;
	}
	// Returns the actual magnitude of this vector.
	get mag() {
		return Math.sqrt(this.mag2);
	}
	// Returns a normal vector to this vector with the same magnitude.
	get normal() {
		return new Vector(-this.y, this.x);
	}
    // Adds another vector to this vector.
    add(vector) {
        return new Vector(this.x + vector.x, this.y + vector.y);
    }
    // Multiplies this vector by a scalar.
    mul(scalar) {
        return new Vector(this.x * scalar, this.y * scalar);
    }
    // Horizontally stretches this vector by a scalar.
    stretchX(scalar) {
        return new Vector(this.x * scalar, this.y);
    }
    // Vertically stretches this vector by a scalar.
    stretchY(scalar) {
        return new Vector(this.x, this.y * scalar);
    }
    // Rotates this vector anticlockwise by some angle given in radians.
    rotate(angle) {
        return new Vector(this.x * Math.cos(angle) - this.y * Math.sin(angle), this.x * Math.sin(angle) + this.y * Math.cos(angle));
    }
	// Returns the magnitude of this vector.
	// Computes the scalar product.
	dotProduct(vector) {
		return this.x * vector.x + this.y * vector.y;
	}
	// Finds the angle this vector makes with another vector, in radians.
	angleWith(vector) {
		return Math.acos(this.dotProduct(vector) / (this.mag * vector.mag))
	}
}

// Creates a better canvas.
class OrdCanvas {
    // `canvas` is the canvas element.
    // `minX`, `maxX`, `minY`, `maxY` allow transforming the basic coordinate system
    // of the canvas (<0, 0> as top-left vertex, right and down positive) into one that makes sense in the context.
    // `flipX` flips the positive direction to be left, `flipY` flips it to be up.
    constructor(canvas, minX = -canvas.width / 2, maxX = canvas.width / 2, minY = -canvas.height / 2, maxY = canvas.height / 2, flipX = false, flipY = true) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.minX = minX;
        this.maxX = minY;
        this.minY = maxX;
        this.maxY = maxY;
        this.flipX = flipX;
        this.flipY = flipY;
    }
    // Transforms a point to another point as per the rules defined during construction.
    transform(point) {
        let xFactor = (point.x - this.minX) / (this.maxX - this.minX);
        let yFactor = (point.y - this.minY) / (this.maxY - this.minY);
        return new Vector(this.canvas.width * (this.flipX ? 1 - xFactor : xFactor), this.canvas.height * (this.flipY ? 1 - yFactor : yFactor));
    }
    // Clears the whole canvas.
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    // Draws a line.
    drawLine(start, end, width, color) {
        let newStart = this.transform(start);
        let newEnd = this.transform(end);
        this.ctx.beginPath();
        this.ctx.strokeStyle = color;
	    this.ctx.lineWidth = width;
        this.ctx.moveTo(newStart.x, newStart.y);
        this.ctx.lineTo(newEnd.x, newEnd.y);
        this.ctx.stroke();
    }
    // Draws a smooth circle.
    drawCircle(position, radius, outerColor, innerColor = "#00000000", numberOfStrokes = (radius < 5) ? 1 : (1 + Math.ceil(radius / 10))) {
        let newPosition = this.transform(position);
        this.ctx.beginPath();
        this.ctx.arc(newPosition.x, newPosition.y, radius, 0, Math.PI * 2, true);
        this.ctx.fillStyle = innerColor;
        this.ctx.fill();
        for (let strokeNum = 0; strokeNum < numberOfStrokes; strokeNum++) {
            let maxOpacity = (outerColor.length === 7) ? 255 : parseInt(outerColor.substring(7, 9), 16);
            this.ctx.beginPath();
            this.ctx.strokeStyle = outerColor.substring(0, 7) + Math.ceil(maxOpacity * 2 / (numberOfStrokes + 1)).toString(16).padStart(2, "0");
            this.ctx.lineWidth = Math.max(radius / 5 + 1, radius / 2.5) * (numberOfStrokes - strokeNum) / numberOfStrokes;
            this.ctx.stroke();
        }
	}
}