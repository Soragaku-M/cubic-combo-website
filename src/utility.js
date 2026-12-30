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
	/**
     * Initialises a vector.
     * @param {*} x the x-coordinate of the vector.
     * @param {*} y the y-coordinate of the vector.
     */
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
	/**
     * The square of the magnitude of this vector.
     * @type {number}
     */
	get mag2() {
		return this.x * this.x + this.y * this.y;
	}
	/**
     * The magnitude of this vector.
     * @type {number}
     */
	get mag() {
		return Math.sqrt(this.mag2);
	}
	/**
     * A vector with the same magnitude to this vector which is perpendicular to this vector.
     * @type {Vector}
     */
	get normal() {
		return new Vector(-this.y, this.x);
	}
    /**
     * The unit vector in the direction of this vector.
     * @type {Vector}
     */
    get unit() {
        return new Vector(this.x / this.mag, this.y / this.mag);
    }
    /**
     * Adds another vector to this vector.
     * @param {Vector} vector 
     * @returns {Vector}
     */
    add(vector) {
        return new Vector(this.x + vector.x, this.y + vector.y);
    }
    /**
     * Subtracts another vector to this vector.
     * @param {Vector} vector 
     * @returns {Vector}
     */
    sub(vector) {
        return new Vector(this.x - vector.x, this.y - vector.y);
    }
    /**
     * Multiplies this vector by a scalar.
     * @param {number} scalar
     * @returns {Vector}
     */
    mul(scalar) {
        return new Vector(this.x * scalar, this.y * scalar);
    }
    /**
     * Divides this vector by a scalar.
     * @param {number} scalar
     * @returns {Vector}
     */
    div(scalar) {
        return new Vector(this.x / scalar, this.y / scalar);
    }
    /**
     * Horizontally stretches this vector by a scalar.
     * @param {number} scalar
     * @returns {Vector}
     */
    stretchX(scalar) {
        return new Vector(this.x * scalar, this.y);
    }
    /**
     * Vertically stretches this vector by a scalar.
     * @param {number} scalar
     * @returns {Vector}
     */
    stretchY(scalar) {
        return new Vector(this.x, this.y * scalar);
    }
    /**
     * Rotates this vector anticlockwise by some angle given in radians.
     * @param {number} angle
     * @returns {Vector}
     */
    rotate(angle) {
        return new Vector(this.x * Math.cos(angle) - this.y * Math.sin(angle), this.x * Math.sin(angle) + this.y * Math.cos(angle));
    }
    /**
     * Returns the scalar product of this vector with another vector.
     * @param {Vector} vector
     * @returns {number} x1 x2 + y1 y2
     */
	dotProduct(vector) {
		return this.x * vector.x + this.y * vector.y;
	}
    /**
     * Returns the angle this vector makes with another vector.
     * @param {Vector} vector
     * @returns {number} x.y / |x||y|
     */
	angleWith(vector) {
		return Math.acos(this.dotProduct(vector) / (this.mag * vector.mag))
	}
    /** Returns a vector with the same direction as this vector but a given magnitude.
     * @param {number} mag
     * @returns {Vector}
     */
    normalise(mag) {
        return this.unit.mul(mag);
    }
}

class Color {
    /**
     * Creates a Color from its RGBA values, expressed from 0 to 255.
     * @param {number} r The redness of the colour, from 0 to 255.
     * @param {number} g The greenness of the colour, from 0 to 255.
     * @param {number} b The blueness of the colour, from 0 to 255.
     * @param {number} [a] The opacity of the colour, from 0 to 255. Default is 255.
     */
    constructor(r, g, b, a = 255) {
        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
    }
    /**
     * Creates a Color from its RGB or RGBA hex code.
     * @param {string} string Either a 7-character RGB or 9-character RGBA hex code.
     * @returns {Color}
     */
    static fromHex(string) {
        if (string.length <= 5) { // Short code
            let r = parseInt(string.substring(1, 2), 16) * 17;
            let g = parseInt(string.substring(2, 3), 16) * 17;
            let b = parseInt(string.substring(3, 4), 16) * 17;
            let a = string.length === 5 ? parseInt(string.substring(4, 5), 16) * 17 : 255;
            return new Color(r, g, b, a);
        } else {
            let r = parseInt(string.substring(1, 3), 16);
            let g = parseInt(string.substring(3, 5), 16);
            let b = parseInt(string.substring(5, 7), 16);
            let a = string.length === 9 ? parseInt(string.substring(7, 9), 16) : 255;
            return new Color(r, g, b, a);
        }
    }
    /**
     * Decreases the value of a channel multiplicatively towards 0.
     * 
     * @param {'r' | 'g' | 'b' | 'a'} channel The channel to fade.
     * @param {number} strength The strength of the fade from 0 to 1 (0 = unchanged, 1 = to zero).
     * @returns {Color}
     */
    fade(channel, strength) {
        let out = structuredClone(this);
        out[channel] = out[channel] * (1 - strength);
        return new Color(out.r, out.g, out.b, out.a);
    }
    /**
     * Decreases the value of a channel multiplicatively towards 255.
     * 
     * @param {'r' | 'g' | 'b' | 'a'} channel The channel to fade.
     * @param {number} strength The strength of the fade from 0 to 1 (0 = unchanged, 1 = to 255).
     * @returns {Color}
     */
    unfade(channel, strength) {
        let out = structuredClone(this);
        out[channel] = 255 - (255 - out[channel]) * (1 - strength);
        return new Color(out.r, out.g, out.b, out.a);
    }
    /**
     * Blends this colour with another colour.
     * @param {Color} color The colour to blend with this.
     * @param {number} strength The strength of the blend from 0 to 1 (0 = unchanged, 1 = fully replace).
     * @returns {Color}
    */
    blend(color, strength) {
        return new Color(
            this.r * (1 - strength) + color.r * strength,
            this.g * (1 - strength) + color.g * strength,
            this.b * (1 - strength) + color.b * strength,
            this.a * (1 - strength) + color.a * strength
        );
    }
    /**
     * Converts a color to its RGBA hex code.
     * @returns {string}
     */
    toString() {
        return "#" + [this.r, this.g, this.b, this.a].map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
    }
}

class OrdCanvas {
    /**
     * Creates a canvas which is better than normal canvas contexts.
     * @param {HTMLElement} canvas The canvas element.
     * @param {number} [minX] The least x-coordinate contained by this canvas. Default is negative half the canvas width.
     * @param {number} [maxX] The greatest x-coordinate contained by this canvas. Default is half the canvas width.
     * @param {number} [minY] The least y-coordinate contained by this canvas. Default is negative half the canvas height.
     * @param {number} [maxY] The greatest y-coordinate contained by this canvas. Default is negative half the canvas width.
     * @param {boolean} [flipX] If true, x-coordinates will increase moving leftward instead of rightward. Default is false.
     * @param {boolean} [flipY] If true, y-coordinates will increase moving upward instead of downward. Default is true.
     */
    constructor(canvas, minX = -canvas.width / 2, maxX = canvas.width / 2, minY = -canvas.height / 2, maxY = canvas.height / 2, flipX = false, flipY = true) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.minX = minX;
        this.maxX = maxX;
        this.minY = minY;
        this.maxY = maxY;
        this.flipX = flipX;
        this.flipY = flipY;
    }
    /**
     * Transforms a point to another point as per the rules defined during construction.
     * @param {Vector} point The point as expressed in the rules of the canvas.
     * @returns {Vector} The point in normal form: i.e. <0, 0> is top-left, positive x is rightward, positive y is downward.
     */
    transform(point) {
        let xFactor = (point.x - this.minX) / (this.maxX - this.minX);
        let yFactor = (point.y - this.minY) / (this.maxY - this.minY);
        return new Vector(this.canvas.width * (this.flipX ? 1 - xFactor : xFactor), this.canvas.height * (this.flipY ? 1 - yFactor : yFactor));
    }
    /**
     * Clears the whole canvas.
     */
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    /**
     * Draws a straight line on the canvas.
     * @param {Vector} start The start point of the line.
     * @param {Vector} end The end point of the line.
     * @param {number} width The width of the line in pixels.
     * @param {Color} color The colour of the line.
     */
    drawLine(start, end, width, color) {
        let newStart = this.transform(start);
        let newEnd = this.transform(end);
        this.ctx.beginPath();
        this.ctx.strokeStyle = color.toString();
	    this.ctx.lineWidth = width;
        this.ctx.moveTo(newStart.x, newStart.y);
        this.ctx.lineTo(newEnd.x, newEnd.y);
        this.ctx.stroke();
    }
    /**
     * Draws a smooth circle on the canvas.
     * @param {Vector} position The centre of the circle.
     * @param {number} radius The radius of the circle.
     * @param {Color} outerColor The colour of the outline of the circle.
     * @param {Color} [innerColor] The colour of the inside of the circle. Defaults to transparent.
     * @param {number} [numberOfStrokes] The number of strokes with which to draw the outline of the circle. Higher values result in a smoother circle, but may cause performance issues. Defaults to 1/10 of the radius.
     */
    drawCircle(position, radius, outerColor, innerColor = Color(0, 0, 0, 0), numberOfStrokes = (radius < 5) ? 1 : (1 + Math.ceil(radius / 10))) {
        let newPosition = this.transform(position);
        this.ctx.beginPath();
        this.ctx.arc(newPosition.x, newPosition.y, radius, 0, Math.PI * 2, true);
        this.ctx.fillStyle = innerColor.toString();
        this.ctx.fill();
        let strokeColor = outerColor.fade("a", 1 - 2 / (numberOfStrokes + 1));
        this.ctx.strokeStyle = strokeColor.toString();
        for (let strokeNum = 0; strokeNum < numberOfStrokes; strokeNum++) {
            this.ctx.lineWidth = Math.max(radius / 5 + 1, radius / 2.5) * (numberOfStrokes - strokeNum) / numberOfStrokes;
            this.ctx.stroke();
        }
	}
    /**
     * Writes text on the canvas.
     * @param {string} text The text to be written.
     * @param {Vector} position The starting point of the text.
     * @param {Color} fontColor The colour of the text.
     * @param {number} fontSize The size in pixels of the text.
     * @param {string} [textAlign] The alignment of the text. Usual values are "left", "right" or "center". Defaults to "left".
     * @param {string} [fontFamily] The font-family to use. Defaults to "'Arial'".
     * @param {number} [maxWidth] The maximum width of the text. Defaults to unlimited.
     */
    drawText(text, position, fontColor, fontSize, textAlign = "left", fontFamily = "'Arial'", maxWidth) {
        let newPosition = this.transform(position);
        this.ctx.fillStyle = fontColor.toString();
        this.ctx.font = fontSize + "px" + (fontFamily === undefined ? "" : " " + fontFamily);
        this.ctx.textAlign = textAlign;
        this.ctx.textBaseline = "middle";
//        this.ctx.strokeText(text, newPosition.x, newPosition.y, maxWidth);
        this.ctx.fillText(text, newPosition.x, newPosition.y, maxWidth);
    }
}

class Matrix {
    // Creates a matrix from a 2D array.
    constructor(matrix) {
        this.matrix = matrix;
    }
    // Creates a zero matrix given its dimensions.
    static zero(rows, cols) {
        return new Matrix(Array.from({length: rows}, () => Array(cols).fill(0)));
    }
    // Creates an identity matrix given its size.
    static identity(size) {
        let out = Matrix.zero(size, size);
        for (let i = 0; i < size; i++) {
            out.matrix[i][i] = 1;
        }
        return out;
    }
    // Return the number of rows of the matrix.
    // Matrices are entered top-bottom, left-right.
    get rows() {
        return this.matrix.length;
    }
    // Return the number of columns of the matrix.
    get cols() {
        return (this.rows === 0) ? 0 : this.matrix[0].length;
    }
    // Computes the trace of the matrix.
    get trace() {
        if (this.rows !== this.cols) {
            throw "Determinant must be of a square matrix.";
        }
        let out = 0;
        for (let i = 0; i < this.rows; i++) {
            out += this.matrix[i][i];
        }
        return out;
    }
    // Transposes this matrix.
    get transpose() {
        let out = Matrix.zero(this.rows, this.cols);
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                out.matrix[col][row] = this.matrix[row][col];
            }
        }
        return out;
    }
    // Adds this matrix to another matrix.
    add(mtx) {
        if (this.rows === mtx.rows && this.cols === mtx.cols) {
            return this.matrix.map((row, rowNum) => row.map((col, colNum) => col + mtx[rowNum][colNum]));
        } else {
            throw "Matrix addition must be between conformable matrices.";
        }
    }
    // Multiplies this matrix by a scalar.
    scalarMul(num) {
        return new Matrix(this.matrix.map(row => row.map(col => col * num)));
    }
    // Multiplies this matrix by another matrix.
    rightMul(mtx) {
        if (this.rows !== mtx.rows) {
            throw "Matrix multiplication must be between conformable matrices.";
        }
        let out = Matrix.zero(this.rows, mtx.cols);
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < mtx.cols; col++) {
                for (let i = 0; i < this.cols; i++) {
                    out.matrix[row][col] += this.matrix[row][i] * mtx.matrix[i][col];
                }
            }
        }
        return out;
    }
    // Multiplies another matrix by this matrix.
    leftMul(mtx) {
        return mtx.rightMul(this);
    }
    // Returns a minor of the matrix at a given row or column.
    minor(row, col) {
        return new Matrix(this.matrix.filter((_, row_) => row !== row_).map(row_ => row_.filter((_, col_) => col !== col_)))
    }
    // Returns a cofactor of the matrix at a given row or column.
    cofactor(row, col) {
        return this.minor(row, col).determinant * (-1) ** (row + col);
    }
    // Computes the determinant of the matrix using Laplace expansion.
    get determinant() {
        if (this.rows !== this.cols) {
            throw "Determinant must be of a square matrix.";
        }
        if (this.rows === 0) {
            return 1;
        }
        let out = 0;
        for (let i = 0; i < this.rows; i++) {
            out += this.matrix[0][i] * this.cofactor(0, i);
        }
        return out;
    }
    // Inverts the matrix.
    get inverse() {
        if (this.rows !== this.cols) {
            throw "Inverse matrices only exist for square matrices.";
        }
        let det = this.determinant;
        if (det === 0) {
            throw "Inverse matrices only exist for non-singular matrices.";
        }
        let out = Array.from({length: this.rows}, () => Array(this.cols).fill(0));
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                out[row][col] = this.cofactor(col, row) / det;
            }
        }
        return new Matrix(out);
    }
    // Interchanges two rows of the matrix.
    interchangeRows(row1, row2) {
        let out = new Matrix(this.matrix);
        let newR1 = this.matrix[row2];        
        let newR2 = this.matrix[row1];
        out.matrix[row1] = newR1;
        out.matrix[row2] = newR2;
        return out;
    }
    // Multiplies only one row of the matrix by a scalar.
    scalarMulRow(row, num) {
        return new Matrix(this.matrix.map((row_, rowNum) => row === rowNum ? row_.map(col => col * num) : row_));
    }
    // Adds a scalar multiple of one row of the matrix to another row.
    addRowToRow(addingRow, scalar, receivingRow) {
        return new Matrix(this.matrix.map((row_, rowNum) => rowNum === receivingRow ? row_.map((col, colNum) => col + this.matrix[addingRow][colNum] * scalar) : row_));
    }
    // Performs Gaussian elimination on this matrix given an augmenting vector.
    // Returns the solution vector.
    gaussianEliminate(aug) {
        if (this.rows !== this.cols) {
            throw "Gaussian elimination must be on a square matrix.";
        } else if (aug.length !== this.rows) {
            throw "Augmenting vector for Gaussian elimination must be same size as matrix.";
        }
        let mtx = new Matrix(this.matrix); // Clone to prevent overwriting of `this`.
        // First, get the matrix to upper triangular form.
        colLoop: for (let col = 0; col < aug.length - 1; col++) {
            // If the current pivot is zero, we need to swap.
            if (mtx.matrix[col][col] === 0) {
                // If a suitable swap is found, use it; otherwise, we skip this column entirely.
                let willSkip = true;
                rowLoop: for (let row = col + 1; row < aug.length; row++) {
                    if (mtx.matrix[row][col] !== 0) {
                        mtx = mtx.interchangeRows(row, col);
                        let temp = aug[row];
                        aug[row] = aug[col];
                        aug[col] = temp;
                        willSkip = false;
                        break rowLoop;
                    }
                }
                if (willSkip) {
                    continue colLoop;
                }
            }
            // Add multiples of row `col` to all higher-numbered rows to make the
            // relevant columns zero, and do the same to the augmenting vector.
            for (let row = col + 1; row < aug.length; row++) {
                let scalar = -mtx.matrix[row][col] / mtx.matrix[col][col]
                mtx = mtx.addRowToRow(col, scalar, row);
                aug[row] += aug[col] * scalar;
            }
        }
        // Now get the matrix to diagonal form. Same deal as before but now we
        // target lower-numbered rows rather than higher-numbered.
        colLoop: for (let col = aug.length - 1; col > 0; col--) {
            // If the current pivot is zero, we need to swap.
            if (mtx.matrix[col][col] === 0) {
                // If a suitable swap is found, use it; otherwise, we skip this column entirely.
                let willSkip = true;
                rowLoop: for (let row = col - 1; row >= 0; row--) {
                    if (mtx.matrix[row][col] !== 0) {
                        mtx = mtx.interchangeRows(row, col);
                        let temp = aug[row];
                        aug[row] = aug[col];
                        aug[col] = temp;
                        willSkip = false;
                        break rowLoop;
                    }
                }
                if (willSkip) {
                    continue colLoop;
                }
            }
            // Add multiples of row `col` to all higher-numbered rows to make the
            // relevant columns zero, and do the same to the augmenting vector.
            for (let row = col - 1; row >= 0; row--) {
                let scalar = -mtx.matrix[row][col] / mtx.matrix[col][col]
                mtx = mtx.addRowToRow(col, scalar, row);
                aug[row] += aug[col] * scalar;
            }
        }
        // And now simulate turning the matrix into an identity matrix.
        for (let i = 0; i < aug.length; i++) {
            aug[i] /= mtx.matrix[i][i];
        }
        return aug;
    }
}