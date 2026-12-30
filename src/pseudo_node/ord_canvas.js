// Depends on LXN Color.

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