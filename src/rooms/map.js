/*
The Map Room shows a map of all the rooms that are part of the site.

Branch types may have the following modifiers:
indirect    For connections that require passage through one or more
            intermediate rooms that do not show as part of the map.
            These are rendered as dashed lines.
conditional For connections that only exist while a condition is met.
            These are interrupted in the middle by a question mark.
one_way     For connections that only work in one direction.
            These have arrowheads at their ends.
*/

const mapLocations = {
    0: {
        name: "entrance",
        coords: [0, 0],
        label: "Entrance",
        branches: {}
    },
    1: {
        name: "Poem",
        coords: [62, 19],
        branches: {
            entrance: []
        }
    },
    2: {
        internal_name: "ship_maze_1",
        name: "Shipping Maze (Room 1)",
        coords: [86, -46],
        branches: {
            poem: []
        }
    },
    3: {
        internal_name: "ship_maze_30",
        name: "Shipping Maze (Room 30)",
        coords: [94, -122],
        branches: {
            ship_maze_1: ["indirect"]
        }
    },
    4: {
        name: "Calendar",
        coords: [118, 61],
        branches: {
            poem: []
        }
    },
    5: {
        name: "Systemlink",
        coords: [31, 79],
        branches: {
            poem: ["conditional", "one_way"]
        }
    },
    6: {
        internal_name: "map",
        name: "Map Room",
        coords: [-73, -14],
        branches: {
            entrance: []
        }
    },
    7: {
        name: "IEEE 754",
        coords: [200, -100],
        branches: {
            poem: []
        }
    }
}

// Fill in any implicit internal names.
for (roomId in mapLocations) {
    mapLocations[roomId].internal_name = mapLocations[roomId].internal_name ?? mapLocations[roomId].name.toLowerCase().replaceAll(" ", "_");
}
// Maps the internal name of every room to its numeric id.
const mapRoomToId = Object.fromEntries(Object.entries(mapLocations).map(room => [room[1].internal_name, room[0]]));

const mapCanvas = document.getElementById("mapCanvas");
const canvasContext = mapCanvas.getContext("2d");
function renderMap() {
    let allCoords = Object.values(mapLocations).map(x => x.coords);
    let minReducer = (x, y) => Math.min(x, y);
    let maxReducer = (x, y) => Math.max(x, y);
    let minX = Math.min(allCoords.map(x => x[0]).reduce(minReducer), -400);
    let maxX = Math.max(allCoords.map(x => x[0]).reduce(maxReducer), 400);
    let minY = Math.min(allCoords.map(x => x[0]).reduce(minReducer), -300);
    let maxY = Math.max(allCoords.map(x => x[0]).reduce(maxReducer), 300);
    for (let roomId in mapLocations) {
        let room = mapLocations[roomId];
        let size = room.size ?? 10;
        canvasContext.dr
    }
}