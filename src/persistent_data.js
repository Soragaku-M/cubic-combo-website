// Stores data that needs to persist between sessions.

class PersistentData {
    /**
     * Creates a fresh savefile.
     */
    constructor() {
        // Put all your variables inside the constructor
        this.mapRoomsSeen = Object.fromEntries(Array.from(new Set(Object.keys(mapLocations).map(x => Math.floor(x / 32)))).map(n => [n, 0]));
        this.incremental = Incremental.persistentData();
    }
    /**
     * Encodes a savefile.
     * @param {PersistentData} save The savefile to encode.
     * @returns {string}
     */
    static encode(save) {
        return "CUBICCOMBO_" + btoa(JSON.stringify(save)) + "_END";
    }
    /**
     * Decodes a savefile.
     * @param {string} save The savefile to decode.
     * @returns {PersistentData}
     * @throws If the input save is invalid, will throw an error.
     */
    static decode(save) {
        if (save.substring(0, 11) === "CUBICCOMBO_" && save.substring(save.length - 4) === "_END") {
            return JSON.parse(atob(save.substring(11, save.length - 4)));
        } else {
            throw "Invalid save.";
        }
    }
    /**
     * Saves this savefile to local storage.
     */
    save() {
        localStorage.setItem("CubicComboWebsite", PersistentData.encode(this));
    }
    /**
     * Loads another savefile onto this savefile.
     * @param {string} save The encoded savefile to load.
     */
    load(save) {
        function overload(base, saved) {
            if (base instanceof OmegaNum) {
                return new OmegaNum(saved) ?? base;
            } else if (typeof base === "object") {
                let out = base;
                for (let key in base) {
                    out[key] = overload(base[key], saved[key]);
                }
                return out;
            } else {
                return saved ?? base;
            }
        }
        if (save === null || save === undefined) {
            return;
        }
        let parsedSave = PersistentData.decode(save);
        for (let key in parsedSave) {
            this[key] = overload(this[key], parsedSave[key]);
        }
    }
}