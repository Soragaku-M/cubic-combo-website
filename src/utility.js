// Put functions here that may be useful in a variety of contexts (e.g. maths).

// Generates an array of the integers from 1 to `length`. If `from0` is true all entries are decreased by 1.
function countTo(length, from0 = false) {
    return Array(length).fill(0).map((_, index) => index + (from0 ? 0 : 1));
}

// Returns a random integer in a range.
function ranint(min, max) {
    return Math.floor(min + (max + 1 - min) * Math.random());
}

// Removes a random element from an array and returns that element.
function popRandom(array) {
    return array.splice(ranint(0, array.length - 1), 1)[0];
}