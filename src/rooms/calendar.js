/*
The calendar displays the date and time in various systems.
It also allows access to the Systemlink at certain times.
*/
"use strict";
function getDayProgress() {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return (now-startOfDay)/86400000;
}

function getYearProgress(date = new Date()) {
  const currentYear = date.getFullYear();
  
  // Start of the current year (Jan 1, 00:00:00)
  const startOfYear = new Date(currentYear, 0, 1);
  
  // Start of the next year (Jan 1 of next year, 00:00:00)
  const startOfNextYear = new Date(currentYear + 1, 0, 1);
  
  const elapsed = date - startOfYear;
  const total = startOfNextYear - startOfYear;
  
  return (elapsed / total);
}
hyperbolicTime()
/**
 * Returns the hyperbolic time at this point in time.
 * @returns {number}
 */
function hyperbolicTime() {
    return Math.floor(10 ** (4.5 - Math.cos(Date.now() / 44031) / 2));
}
/**
 * Determines whether Systemlink can be accessed from the Calendar at this point in time.
 * @returns {boolean}
 */
function calendarSystemlinkActive() {
    return hyperbolicTime() === 10000 || hyperbolicTime() === 99999;
}
setInterval(function() {
    if (currentRoom === "calendar") {
        /* Standard Calendar */
        let standardDate = Math.floor(Date.now() / 86400000 + 25569);
        let standardTime = Math.floor((Date.now() / 864) % 100000); // Stores the beats, not ticks
        document.getElementById("calendarStandardDate").innerText = standardDate;
        document.getElementById("calendarStandardTime").innerText = (standardTime / 100).toFixed(2).padStart(6, "0");
        /* Plasmanian Calendar */
        let plasmanianInternalDate = 1523011668548.89 + (Date.now() / 86400000 + 25569) * 1.743;
        let plasmanianYear = Math.floor((plasmanianInternalDate - 1) / 250);
        document.getElementById("calendarPlasmanianDate").innerText = ((Math.floor(plasmanianInternalDate - 1) % 250) + 1) + " no " + ["Adagumo", "Moriya", "Kurokoma", "Amaginomiya", "Matara", "Yakumo", "Kifuen", "Garyuuen", "Shirigai", "Ashina", "Yafutsu", "Futatsuiwa", "Yamata", "Houjuu", "Sekisei", "Augusta", "Kuragekai", "Kuzu", "Zuifeng", "Senri", "Kirigakure", "Fujiwara", "Komeizi", "Kanpukugu", "Lapislazuli"][plasmanianYear % 25] + " no " + ["Helios", "Lune", "Kairo", "Piscine", "Rorschach", "Vitreus", "Sperico", "Cubico", "Tetraheto", "Yarn", "Umbra", "Charon", "Centaurus", "Frenchfrita", "Marionica", "Terminus"][plasmanianYear % 16] + ", " + Math.ceil(plasmanianInternalDate / 100000);
        let plasmanianDaytime = Math.floor((plasmanianInternalDate % 1) * 900);
        let plasmanianDayPhases = [["Morningtide", 0], ["Basking", 160], ["Dwendelsun", 410], ["Gloaming", 690], ["Eventide", 890]];
        phaseLoop: for (let phaseNum = plasmanianDayPhases.length - 1; phaseNum >= 0; phaseNum--) {
            if (plasmanianDaytime >= plasmanianDayPhases[phaseNum][1]) {
                document.getElementById("calendarPlasmanianTime").innerHTML = plasmanianDayPhases[phaseNum][0] + ", " + ordinalNumber(plasmanianDaytime - plasmanianDayPhases[phaseNum][1] + 1) + " minute"
                break phaseLoop;
            }
        }
        /* Hyperbolic Calendar */
        document.getElementById("calendarHyperbolicDate").innerText = Math.floor(10 ** (7.5 + Math.sin(Date.now() / 120200719) / 2));
        document.getElementById("calendarHyperbolicTime").innerText = hyperbolicTime();
        /* Gremorian Calendar */
        let gremorianDate = new Date(Date.now());
        function twoDigits(num) {
            return String(num).padStart(2, "0");
        }
		
        document.getElementById("calendarGremorianDate").innerText = gremorianDate.getUTCFullYear() + "-" + twoDigits(gremorianDate.getUTCMonth() + 1) + "-" + twoDigits(gremorianDate.getUTCDate());
        document.getElementById("calendarGremorianTime").innerText = twoDigits(gremorianDate.getUTCHours()) + ":" + twoDigits(gremorianDate.getUTCMinutes() ) + ":" + twoDigits(gremorianDate.getUTCSeconds());
        if (calendarSystemlinkActive()) {
            document.getElementById("calendarContainer").style["background-color"] = "#808080";
            document.getElementById("calendarContainer").style.cursor = "pointer";
        } else {
            document.getElementById("calendarContainer").style["background-color"] = "rgba(153, 102, 0, 0.2)";
            document.getElementById("calendarContainer").style.cursor = "inherit";
        }
    }
	/* The ordinal timers go here */
	if (currentRoom === "ordinal_timer_room") {
		/* This is the timer that goes from 0 to omega in 1 day. */
		document.getElementById("oneDay_zero_omega").innerText = Math.floor((1/(1-(getDayProgress())))**5);
		
		document.getElementById("oneYear_zero_omega").innerText = Math.floor((1/(1-(getYearProgress())))**5);
		
		
	}
}, 50);
document.getElementById("calendarContainer").addEventListener("click", function() {
    if (calendarSystemlinkActive()) {
        enterRoom("systemlink");
    }
})