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