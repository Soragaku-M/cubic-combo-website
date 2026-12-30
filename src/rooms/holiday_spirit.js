/*
This room displays the time left until certain occasions.
*/
"use strict";
class RepeatingDate {
    /**
     * Creates a date that repeats every year (or some non-one number of times per year).
     * @param {(year: number) => [number, number][]} fromYear The occurrences of the date in a given year, as a list of day-month pairs.
     */
    constructor(fromYear) {
        this.fromYear = fromYear;
    }
    /**
     * Repeats a date once a year, at the same date each year.
     * @param {number} month The month of the occasion.
     * @param {number} day The day of the occasion.
     * @returns {RepeatingDate}
     */
    static fixed(month, day) {
        return new RepeatingDate(year => [[month, day]]);
    }
    /**
     * Merges multiple repeating dates into a single repeating date containing all of their repeating dates.
     * @param {...RepeatingDate} dates The dates to merge.
     * @returns {RepeatingDate}
     */
    static merge(...dates) {
        return new RepeatingDate(year => dates.map(date => date.fromYear(year)).flat());
    }
    /**
     * Returns the number of days until the next occurrence of a repeating date, as well as the year-month-day date of this occurrence.
     */
    get nextOccurrence() {
        let currentYear = new Date().getFullYear();
        let currentMonth = new Date().getMonth();
        let currentDay = new Date().getDate();
        for (let yearToCheck = currentYear - 1; true; yearToCheck++) {
            // Math.round needed here due to random hour jumps from daylight savings
            let days = this.fromYear(yearToCheck).map(date => [date, Math.round((new Date(yearToCheck, date[0] - 1, date[1]).getTime() - new Date(currentYear, currentMonth, currentDay).getTime()) / 86400000)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]);
            if (days.length !== 0) {
                return {
                    days: days[0][1],
                    date: [yearToCheck, ...days[0][0]]
                };
            }
        }
    }
}
const holidaySpiritOccasions = [
    ["Annuation", RepeatingDate.fixed(7, 19)],
    ["Semi-Annuation", RepeatingDate.fixed(1, 18)],
    ["Fireworks Day", RepeatingDate.fixed(12, 31)],
    ["Millennium Day", RepeatingDate.fixed(12, 11)],
    ["Sheet274 Commemoration Day", RepeatingDate.fixed(10, 11)],
    ["Anniversary of <i>Exotic Matter Dimensions</i> alpha", RepeatingDate.fixed(2, 22)],
    ["New Tunnels Cycle", RepeatingDate.merge(RepeatingDate.fixed(3, 1), RepeatingDate.fixed(9, 1))],
    [date => (date[0] - (date[1] === 3 ? 1 : 0)) + "-15-06", RepeatingDate.merge(RepeatingDate.fixed(6, 15), RepeatingDate.fixed(3, 6))],
    ["Day 69", RepeatingDate.fixed(1, 69)],
    ["Pi Day", RepeatingDate.fixed(3, 14)],
    ["Soragaku-M Leaving Day", RepeatingDate.merge(RepeatingDate.fixed(4, 24), RepeatingDate.fixed(9, 8))],
    ["Soragaku-M Returning Day", RepeatingDate.merge(RepeatingDate.fixed(6, 16), RepeatingDate.fixed(10, 24))],
    ["4/20", RepeatingDate.fixed(4, 20)],
    ["6/9", RepeatingDate.merge(...countTo(6).map(x => RepeatingDate.fixed(x * 2, x * 3)))],
    ["National Nutty Fudge Day", RepeatingDate.fixed(5, 12)],
    ["Juneteenth", RepeatingDate.fixed(6, 13)],
    ["Junefirst", RepeatingDate.fixed(6, 21)],
    ["March Equinox", RepeatingDate.fixed(3, 21)],
    ["June Solstice", RepeatingDate.fixed(6, 22)],
    ["September Equinox", RepeatingDate.fixed(9, 23)],
    ["December Solstice", RepeatingDate.fixed(12, 22)],
    ["OMCCDV Memorial Day", RepeatingDate.fixed(7, 23)],
    ["Ghostly Palace Opening Day", RepeatingDate.fixed(8, 22)],
    ["OMCCDV Origins Day", RepeatingDate.fixed(8, 20)],
    ["Ceremony of Faces Day", RepeatingDate.fixed(12, 23)],
    ["Anniversary of <i>Zip Points</i>", RepeatingDate.fixed(12, 17)],
]
/**
 * Creates the HTML of the holiday spirit room.
 * @returns {string}
 */
function holidaySpiritOutputText() {
    holidaySpiritOccasions.sort((a, b) => a[1].nextOccurrence.days - b[1].nextOccurrence.days);
    return "<h4>Get in the holiday spirit!</h4>" + holidaySpiritOccasions.map(function(occasion) {
        let occurrence = occasion[1].nextOccurrence;
        let name = (typeof occasion[0] === "function") ? occasion[0](occurrence.date) : occasion[0];
        let days = occurrence.days;
        return "<div style=\"height: 40px; width: 300px; display: inline-block; text-align: center; vertical-align: top;\">" + ((days === 0) ? (name + " is today!!") : (days + " day" + (days === 1 ? "" : "s") + " until " + name)) + "</div>";
    }).join("");
}
var holidaySpiritLastDay = -1; // Start at an impossible day so the loop runs at least once
createRoomLoop("holiday_spirit", function() {
    let dayToday = new Date().getDate();
    if (dayToday !== holidaySpiritLastDay) {
        document.getElementById("holidaySpiritDisplay").innerHTML = holidaySpiritOutputText();
    }
    holidaySpiritLastDay = dayToday;
})