/*
In this file, we will store metadata about specific rooms that are part of the
site.

Every location that stores data has the following properties:
internalName    The internal name of the room. This must be present unless `name`
                is present, in which case it can be inferred by converting `name`
                to snake case.
name            The name of the room as shown in Map Room. This must be present
                for all rooms that are in the Map Room, and not necessary otherwise.
coords          The vector representing where the room is shown in the Map Room.
                Must be present for all rooms in the Map Room.
branches        A mapping of rooms that this room is connected to to arrays of
                properties of the connection. Possible properties are given below.
onLoad          A function that is run when this room is entered. Optional for
                all rooms; if not given defaults to doing nothing.
onUnload        A function that is run when this room is exited. Optional.

Branches may have the following properties:
conditional     For connections that only exist while a condition is met.
                These are interrupted in the middle by a question mark.
indirect        For connections that require passage through one or more
                intermediate rooms that do not show as part of the map.
                These are rendered as dashed lines.
oneWay          For connections that only work in one direction.
                These have arrowheads at their ends.
*/

var currentRoom;
/**
 * Hides the current room, and opens another one.
 * @param {string} id The internal name of the room.
 */
function enterRoom(id) {
	if (currentRoom !== undefined) {
        if (mapLocations[mapRoomToId[currentRoom]]?.onUnload !== undefined) {
            mapLocations[mapRoomToId[currentRoom]].onUnload();
        }
		document.getElementById("room_" + currentRoom).style.display = "none";
	}
	currentRoom = id;
    if (mapLocations[mapRoomToId[id]]?.onLoad !== undefined) {
        mapLocations[mapRoomToId[id]].onLoad();
    }
	document.getElementById("room_" + id).style.display = "inline-block";
	// If this room stores metadata, add it to the list of seen rooms.
	let mapId = mapRoomToId[id];
	if (mapId !== undefined) {
		storage.mapRoomsSeen[Math.floor(mapId / 32)] |= 2 ** (mapId % 32);
	}
}

const mapLocations = {
    0: {
        name: "Entrance",
        coords: new Vector(0, 0),
        branches: {}
    },
    1: {
        name: "Poem",
        coords: new Vector(124, 38),
        branches: {
            entrance: []
        }
    },
    2: {
        internalName: "ship_maze_1",
        name: "Shipping Maze (Room 1)",
        coords: new Vector(172, -92),
        branches: {
            poem: []
        }
    },
    3: {
        internalName: "ship_maze_30",
        name: "Shipping Maze (Room 30)",
        coords: new Vector(188, -244),
        branches: {
            ship_maze_1: ["indirect"]
        }
    },
    4: {
        name: "Calendar",
        coords: new Vector(236, 122),
        branches: {
            poem: []
        }
    },
    5: {
        name: "Systemlink",
        coords: new Vector(62, 158),
        branches: {
            calendar: ["conditional", "oneWay"]
        }
    },
    6: {
        internalName: "map",
        name: "Map Room",
//        coords: new Vector(-146, -28),
        coords: new Vector(-146, -28),
        branches: {
            entrance: []
        },
        onLoad: function() {
            renderMap();
        }
    },
    7: {
        name: "IEEE 754",
        coords: new Vector(219, 16),
        branches: {
            poem: []
        }
    },
    8: {
        name: "Multiplicator",
        coords: new Vector(311, 39),
        branches: {
            ieee_754: []
        }
    },
	9: {
        name: "Ordinal Timer Room",
        coords: new Vector(315, 157),
        branches: {
            calendar: []
        }
    },
	10: {
        name: "Holiday Spirit",
        coords: new Vector(224, 221),
        branches: {
            calendar: []
        }
    },
	11: {
        name: "Linear Solver",
        coords: new Vector(261, -63),
        branches: {
            ieee_754: []
        }
    },
    12: {
        name: "Incremental",
        coords: new Vector(-78, 52),
        branches: {
            entrance: []
        }
    }
}

// Fill in any implicit internal names.
for (roomId in mapLocations) {
    mapLocations[roomId].internalName = mapLocations[roomId].internalName ?? mapLocations[roomId].name.toLowerCase().replaceAll(" ", "_");
}
// Maps the internal name of every room to its numeric id.
const mapRoomToId = Object.fromEntries(Object.entries(mapLocations).map(room => [room[1].internalName, room[0]]));
/**
 * Checks if the user has ever been inside a room.
 * @param {string} id The internal name of the room.
 * @returns {boolean}
 */
function mapRoomSeen(id) {
    return (storage.mapRoomsSeen[Math.floor(id / 32)] & (2 ** (id % 32))) !== 0;
}

/**
 * Draws connections of the map given two vectors, and the connection's properties.
 * @param {Vector} vctRoot The position of the room that contains this branch.
 * @param {Vector} vctBranch The position of the room at the end of this branch.
 * @param {string[]} properties The properties of this connection.
 */
function drawMapConnection(vctRoot, vctBranch, properties) {
    if (properties.includes("conditional")) {
        let vctMidpoint = vctRoot.add(vctBranch).div(2);
        let vctRoot2 = vctMidpoint.add(vctRoot.sub(vctMidpoint).normalise(-9));
        let vctBranch2 = vctMidpoint.add(vctBranch.sub(vctMidpoint).normalise(-9));
        let newProperties = removeFromArray(properties, "conditional");
        drawMapConnection(vctRoot, vctBranch2, newProperties);
        newProperties = removeFromArray(newProperties, "oneWay")
        drawMapConnection(vctRoot2, vctBranch, newProperties);
        mapCanvas.drawText("?", vctMidpoint, new Color(102, 51, 0, 2/3), 14, "center");
        return;
    }
    if (properties.includes("indirect")) {
        let lineLength = vctBranch.sub(vctRoot).mag;
        let lineSegments = Math.ceil(lineLength / 16);
        function vectorAt(distance) {
            return vctBranch.sub(vctRoot).normalise(distance).add(vctRoot);
        }
        for (let segment = 0; segment < lineSegments; segment++) {
            mapCanvas.drawLine(vectorAt(segment * 16), vectorAt(Math.min(segment * 16 + 8, lineLength)), 2, new Color(102, 51, 0));
        }
    } else {
        mapCanvas.drawLine(vctRoot, vctBranch, 2, new Color(102, 51, 0));
    }
    if (properties.includes("oneWay")) {
        let vctTip0 = vctBranch.sub(vctRoot).normalise(8).add(vctRoot);
        let vctTip1 = vctBranch.sub(vctRoot).normalise(10).rotate(-0.7).add(vctTip0);
        let vctTip2 = vctBranch.sub(vctRoot).normalise(10).rotate(0.7).add(vctTip0);
        mapCanvas.drawLine(vctTip0, vctTip1, 2, new Color(102, 51, 0));
        mapCanvas.drawLine(vctTip0, vctTip2, 2, new Color(102, 51, 0));
    }
}

var mapElement = document.getElementById("mapCanvas");
var mapCanvas;
/**
 * Updates the map in the Map Room.
 */
function renderMap() {
    let allCoords = Object.entries(mapLocations).filter(x => mapRoomSeen(Number(x[0]))).map(x => x[1].coords);
    let minReducer = (x, y) => Math.min(x, y);
    let maxReducer = (x, y) => Math.max(x, y);
    let minX = allCoords.map(vct => vct.x).reduce(minReducer) - 100;
    let maxX = allCoords.map(vct => vct.x).reduce(maxReducer) + 100;
    let minY = allCoords.map(vct => vct.y).reduce(minReducer) - 100;
    let maxY = allCoords.map(vct => vct.y).reduce(maxReducer) + 100;
    mapElement.width = maxX - minX;
    mapElement.height = maxY - minY;
    mapCanvas = new OrdCanvas(mapElement, minX, maxX, minY, maxY);
    mapCanvas.clear();
    // Draw branches first.
    for (let roomId in mapLocations) {
        let room = mapLocations[roomId];
        for (let branchName in room.branches) {
            let branchId = mapRoomToId[branchName];
            if (mapRoomSeen(roomId) && mapRoomSeen(branchId)) {
                let branch = mapLocations[mapRoomToId[branchName]];
                drawMapConnection(room.coords, branch.coords, room.branches[branchName]);
            }
        }
    }
    // Draw rooms after branches to ensure proper colouring.
    for (let roomId in mapLocations) {
        if (mapRoomSeen(roomId)) {
            let room = mapLocations[roomId];
            let size = room.size ?? 8;
            mapCanvas.drawCircle(room.coords, size, new Color(153, 102, 0), new Color(102, 51, 0));
        }
    }
    // Draw text last as we will be reading directly from the canvas to check for
    // obstructions. Format of each entry is [
    //     horizontal point at which to start obstruction check,
    //     vertical point at which to start obstruction check,
    //     displacement of text start from centre of point
    //     alignment of text
    // ]
    const possibleTextOrientations = [
        [new Vector(12, 0), "left"],
        [new Vector(-12, 0), "right"],
        [new Vector(9, 9), "left"],
        [new Vector(-9, -9), "right"],
        [new Vector(9, -9), "left"],
        [new Vector(-9, 9), "right"],
        [new Vector(0, -12), "center"],
        [new Vector(0, 12), "center"]
    ];
    nameLoop: for (let roomId in mapLocations) {
        if (mapRoomSeen(roomId)) {
            let room = mapLocations[roomId];
            for (let maxWidth of [250, 200, 175, 150, 130, 115, 100, 90, 80, 70, 60]) {
                for (let orientation of possibleTextOrientations) {
                    // If there is no nonzero value in the transparency bytes:
                    let checkVector = room.coords.add(orientation[0].mul(1.2));
                    if (orientation[1] === "left") {
                        checkVector = checkVector.add(new Vector(0, 6));
                    } else if (orientation[1] === "right") {
                        checkVector = checkVector.add(new Vector(-maxWidth, 6));
                    } else {
                        checkVector = checkVector.add(new Vector(-maxWidth / 2, 6));
                    }
                    // Assume that there is no enlargement/stretching in a valid map canvas.
                    checkVector = mapCanvas.transform(checkVector);
                    if (!Array.from(mapCanvas.ctx.getImageData(checkVector.x, checkVector.y, maxWidth, 12).data).some((x, i) => x !== 0 && i % 4 === 3)) {
                        mapCanvas.drawText(room.name, room.coords.add(orientation[0]), new Color(102, 51, 0), 14, orientation[1], undefined, maxWidth);
                        continue nameLoop;
                    }
                }
            }
            mapCanvas.drawText("...", room.coords.add(new Vector(10, 0)), new Color(102, 25, 0), 14, "left");
        }
    }
}
function createRoomLoop(roomId, func) {
    return setInterval(function() {
        if (currentRoom === roomId) {
            func();
        }
    })
}