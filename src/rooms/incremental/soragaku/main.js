/**
 * This creates the namespace for soragaku's layer of the Cubic Combo Incremental.
 */
Incremental.soragaku = {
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
    }
};