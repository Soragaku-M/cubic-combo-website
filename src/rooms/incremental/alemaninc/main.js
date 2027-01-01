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
        }
    },
    /**
     * Class for all the resources in the layer.
     */
    resource: class {
        constructor() {

        }
    },
    /**
     * Class for all the worker occupations in the layer.
     */
    job: class {
        constructor() {

        }
    },
    /**
     * Class for all the buildings in the layer.
     */
    building: class {
        constructor() {

        }
    },
    /**
     * Class for all the research in the layer.
     */
    research: class {
        constructor() {
            
        }
    },
    /**
     * Class for all status effects (e.g. weather) in the layer that may be toggled on and off at arbitrary times.
     */
    statusEffect: class {

    }
};