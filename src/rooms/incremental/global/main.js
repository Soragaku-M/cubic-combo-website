/**
 * This defines the namespace for the Cubic Combo Incremental.
 */
const Incremental = {
    /**
     * The list of users that have a layer.
     * @type {string[]}
     */
    layerNames: ["soragaku", "xhwzwka", "alemaninc"],
    /**
     * Returns all the data stored by this layer in localStorage.
     * 
     * @returns {Object}
     */
    persistentData: function() {
        return {
            cubicPoints: 0,
            lastFrame: Date.now(),
            openLayer: "global",
            soragaku: Incremental.soragaku.globalLink.persistentData(),
            xhwzwka: Incremental.xhwzwka.globalLink.persistentData(),
            alemaninc: Incremental.alemaninc.globalLink.persistentData(),
        };
    },
    /**
     * Bootloads all layers.
     */
    boot: async function() {
        for (let name of this.layerNames) {
            await Incremental[name].globalLink.boot();
        }
    },
    /**
     * Initializes all layers.
     */
    initialize: async function() {
        for (let name of this.layerNames) {
            await Incremental[name].globalLink.initialize();
        }
    },
    /**
     * Loads the HTML of all layers into the greater Cubic Combo.
     */
    render: async function() {
        let html = await getFile("src/rooms/incremental/global/index.html");
        document.getElementById("room_incremental").innerHTML = html;
        for (let layer of this.layerNames) {
            let html = await getFile("src/rooms/incremental/" + layer + "/index.html");
            document.getElementById("inc_layer_" + layer).innerHTML = html;
        }
        for (let layer of ["global", ...this.layerNames]) {
            let css = document.createElement("link");
            css.rel = "stylesheet";
            css.type = "text/css";
            css.href = "src/rooms/incremental/" + layer + "/interface.css";
            document.head.appendChild(css);
        }
    },
    /**
     * Changes the currently displayed layer.
     * @param {string} name The id of the layer to show.
     */
    openLayer: function(name) {
        Array.from(document.getElementsByClassName("inc_layer")).forEach(x => x.style.display = "none");
        storage.incremental.openLayer = name;
        document.getElementById("inc_layer_" + name).style.display = "inline-block";
    },
    /**
     * Returns the levels of each layer as an array.
     * @returns {number[]}
     */
    levelArray: function() {
        return this.layerNames.map(name => Incremental[name].globalLink.layerLevel());
    },
    /**
     * Calculates the global level.
     * @returns {number}
     */
    globalLevel: function() {
        return this.levelArray().reduce((a, b) => a + b, 0);
    },
    /**
     * The cubic point gain per second.
     * @returns {number}
     */
    cubicPointRate: function() {
        let globalLevel = this.globalLevel();
        return (globalLevel + 1) * Math.pow(1.05, globalLevel);
    },
    /**
     * This is all the code that needs to run every frame for the global layer.
     * @param {number} delta The amount of time, in milliseconds, that has elapsed since the last layer.
     */
    tick: function(delta) {
        storage.incremental.cubicPoints += this.cubicPointRate() * delta / 1000;
        for (let name of Incremental.layerNames) {
            Incremental[name].globalLink.tick(delta);
        }
    },
    /**
     * This is all the code that needs to run every frame only while the global layer is open.
     */
    openTick: function() {
        document.getElementById("inc_cubicPoints").innerHTML = formatNumber(storage.incremental.cubicPoints, 2);
        document.getElementById("inc_cubicPointRate").innerHTML = formatNumber(this.cubicPointRate(), 2);
    },
    tickHandler: function() {
        if (hasInitialized) {
            Incremental.tick(Date.now() - storage.incremental.lastFrame);
            storage.incremental.lastFrame = Date.now();
            if (currentRoom === "incremental") {
                if (storage.incremental.openLayer === "global") {
                    Incremental.openTick();
                } else {
                    Incremental[storage.incremental.openLayer].globalLink.openTick();
                }
            }
        }
    }
}
setInterval(Incremental.tickHandler);