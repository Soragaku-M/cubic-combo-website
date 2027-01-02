/**
 * This creates the namespace for xhwzwka's layer of the Cubic Combo Incremental.
 */
Incremental.xhwzwka = {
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
			var lev = Math.floor(Math.log10(Incremental.xhwzwka.save.maxNewpoints));
			return lev<0 ? 0 : lev;
        },
        /**
         * Returns all the data stored by this layer in localStorage.
         * 
         * @returns {Object}
         */
        persistentData: function() {
            return Incremental.xhwzwka.save;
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
			if(Incremental.xhwzwka.save.hasPrestige)
				document.getElementById("xw_prestige").style.display = "inline-block";
        },
        /**
         * This is all the code that needs to run every frame for this layer.
         * @param {number} delta The amount of time, in milliseconds, that has elapsed since the last layer.
         */
        tick: function(delta) {
			if(Incremental.xhwzwka.save.newpoints>Incremental.xhwzwka.save.maxNewpoints)
				Incremental.xhwzwka.save.maxNewpoints = Incremental.xhwzwka.save.newpoints;
        },
        /**
         * This is all the code that needs to run every frame only while this layer is open.
         */
        openTick: function() {
			document.getElementById("xw_newpoints").innerText = Incremental.xhwzwka.save.newpoints;
			document.getElementById("xw_level").innerText = this.layerLevel();
			document.getElementById("xw_nextLevel").innerText = Incremental.xhwzwka.nextLevel();
			document.getElementById("xw_prestigePoints").innerText = Incremental.xhwzwka.save.prestigePoints;

			if(Incremental.xhwzwka.save.newpoints>=100)
				document.getElementById("xw_prestigeButton").innerText = "Prestige for "+Math.floor(Math.log10(Incremental.xhwzwka.save.newpoints)**2)+" prestige points";
			else
				document.getElementById("xw_prestigeButton").innerText = "You need 100 newpoints before you can prestige!";
        }
    },
	/**
	 * The savefile.
	 */
	save: {
		"version": 0, //In case I implement something which is not backward-compatible with previous versions, I can check this value and then update the savefile accordingly.
		"newpoints": 0,
		"maxNewpoints": 0,
		"prestigePoints": 0,
		"hasPrestige": false
	},
	/**
	 * Increments newpoints.
	 */
	increment: function() {
		this.save.newpoints += 1;
	},
	/**
	 * Performs prestige, if applicable.
	 */
	prestige: function() {
		if(this.save.newpoints>=100) {
			this.save.prestigePoints += Math.floor(Math.log10(this.save.newpoints)**2);
			this.save.newpoints = 0;
			this.save.hasPrestige = true;
			document.getElementById("xw_prestige").style.display = "inline-block";
		}
	},
	/**
	 * Returns the newpoints required to reach the next level. Right now this is just the 10-logarithm of the newpoints.
	 */
	nextLevel: function() {
		return 10**(this.globalLink.layerLevel()+1);
	}
};
