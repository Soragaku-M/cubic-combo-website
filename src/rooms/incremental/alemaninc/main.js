/**
 * This creates the namespace for alemaninc's layer of the Cubic Combo Incremental.
 */
Incremental.alemaninc = {
    /**
     * This communicates with the global layer.
     */
    globalLink: {
        /**
         * Returns the "user level" for this feature.
         * 
         * This is used to calculate the global level and point gain. As a rough idea of the range, it should not exceed the hundreds or eventually thousands if the layer becomes particularly big.
         * @returns {number}
         */
        layerLevel: function() {
            return 0;
        },
        /**
         * Returns all the data stored by this layer in localStorage.
         * 
         * @returns {Object}
         */
        persistentData: function() {
            return {};
        },
        /**
         * This is all the code that needs to run as soon as this file is reached.
         */
        boot: async function() {
            let file = await getFile("src/rooms/incremental/alemaninc/data.txt");
            let entities = file.split("\n\n");
            function writeToObject(object, path, value) {
                if (path.length === 0) {
                    return value;
                } else {
                    let out = structuredClone(object ?? {});
                    out[path[0]] = writeToObject(out[path[0]], path.slice(1), value);
                    return out;
                }
            }
            let database = {};
            for (let entity of entities) {
                let lines = entity.split("\n").map(x => x.split(" = "));
                let out = {};
                for (let lineNum = 2; lineNum < lines.length; lineNum++) {
                    out = writeToObject(out, lines[lineNum][0].split("."), lines[lineNum][1]);
                }
                database = writeToObject(database, [lines[0][1], lines[1][1]], out);
            }
            Incremental.alemaninc.database = database;
        },
        /**
         * This is all the code that needs to wait until the Cubic Combo page is fully loaded before it can run.
         */
        initialize: async function() {
            
        },
        /**
         * This is all the code that needs to run every frame for this layer.
         * @param {number} delta The amount of time, in milliseconds, that has elapsed since the last layer.
         */
        tick: function(delta) {

        },
        /**
         * This is all the code that needs to run every frame only while this layer is open.
         */
        openTick: function() {

        }
    },
    /**
     * General class for all the types of object in the layer.
     */
    entity: class {
        constructor() {
            this.id = "id";
            this.name = "name";
        }
    },
    /**
     * Class for all the resources in the layer.
     */
    get resource() {return class extends Incremental.alemaninc.entity {
        constructor() {

        }
    }},
    /**
     * Class for all the worker occupations in the layer.
     */
    get job() {return class extends Incremental.alemaninc.entity {
        constructor() {

        }
    }},
    /**
     * Class for all the buildings in the layer.
     */
    get building() {return class extends Incremental.alemaninc.entity {
        constructor() {

        }
    }},
    /**
     * Class for all the research in the layer.
     */
    get research() {return class extends Incremental.alemaninc.entity {
        constructor() {
            
        }
    }},
    /**
     * Class for all status effects (e.g. weather) in the layer that may be toggled on and off at arbitrary times.
     */
    get statusEffect() {return class extends Incremental.alemaninc.entity {

    }}
};