// Stores data that needs to persist between sessions.

class PersistentData {
    constructor() {
        // Put all your variables inside the constructor
        this.mapRoomsSeen = Object.fromEntries(countTo(Math.ceil((Object.values(mapRoomToId).map(x => Number(x)).reduce((a, b) => Math.max(a, b)) + 1) / 32), true).map(n => [n, 0]));
    }
    // Saves this storage object to local storage.
    save() {
        localStorage.setItem("CubicComboWebsite", "CUBICCOMBO_" + btoa(JSON.stringify(storage)) + "_END");
    }
    // Loads another storage object into this object.
    load(save) {
        if (save === null || save === undefined) {
            return;
        }
        if (save.substring(0, 11) === "CUBICCOMBO_" && save.substring(save.length - 4) === "_END") {
            let parsedSave = JSON.parse(atob(save.substring(11, save.length - 4)));
            for (let key in parsedSave) {
                this[key] = parsedSave[key];
            }
        } else {
            throw "Invalid save.";
        }
    }
}