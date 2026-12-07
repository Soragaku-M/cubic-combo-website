// Stores data that needs to persist between sessions.

class PersistentData {
    constructor() {
        // Put all your variables inside the constructor
        this.mapRoomsSeen = Object.fromEntries(countTo(Math.ceil((Object.values(mapRoomToId).map(x => Number(x)).reduce((a, b) => Math.max(a, b)) + 1) / 32), true).map(n => [n, 0]));
    }
    save() {
        localStorage.setItem("CubicComboWebsite", )
    }
    load(base) {

    }
}