class Color {
    /**
     * Creates a Color from its RGBA values, expressed from 0 to 255.
     * @param {number} r The redness of the colour, from 0 to 255.
     * @param {number} g The greenness of the colour, from 0 to 255.
     * @param {number} b The blueness of the colour, from 0 to 255.
     * @param {number} [a] The opacity of the colour, from 0 to 1. Default is 1.
     */
    constructor(r, g, b, a = 1) {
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
            let a = string.length === 5 ? parseInt(string.substring(4, 5), 16) / 15 : 1;
            return new Color(r, g, b, a);
        } else {
            let r = parseInt(string.substring(1, 3), 16);
            let g = parseInt(string.substring(3, 5), 16);
            let b = parseInt(string.substring(5, 7), 16);
            let a = string.length === 9 ? parseInt(string.substring(7, 9), 16) / 255 : 1;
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
        const cap = (channel === "a") ? 1 : 255;
        out[channel] = cap - (cap - out[channel]) * (1 - strength);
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
     * Returns black or white, whichever is further from this colour.
     */
    get blackOrWhiteContrast() {
        let lightness = this.r * 299 + this.g * 587 + this.b * 114;
        return (lightness >= 128000) ? "#000000" : "#ffffff";
    }
    /**
     * Converts a color to its RGBA hex code.
     * @returns {string}
     */
    toString() {
        return "#" + [this.r, this.g, this.b, this.a * 255].map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
    }
}