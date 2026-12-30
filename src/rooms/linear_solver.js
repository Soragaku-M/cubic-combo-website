/*
This solves systems of arbitrarily many equations in the same number of variables.
*/
(function(){
    // We will store coefficients even if they are not used by the current problem, to have something to
    // auto-fill when the size is increased.
    var cachedCoefficients = [ // Placeholders
        [1, 1, 1],
        [1, 2, 3],
        [2, 3, 5]
    ];
    var cachedSums = [15, 32, 56];
    var currentProblemSize = 3;
    /**
     * Returns the list of variables used given a number of equations.
     * @param {number} size The number of equations, which is equal to the number of variables.
     */
    function variableList(size) {
        if (size < 27) {
            return "xyzwvutsrqponmlkjihgfedcba".substring(0, size).split("");
        } else {
            return countTo(size).map(x => "x<sub>" + x + "</sub>");
        }
    }
    var grid = document.getElementById("linearSolverVariableGrid");
    /**
     * Updates the HTML given a new size of the problem.
     * @param {*} size 
     */
    function changeSize(size) {
        let variables = variableList(size);
        grid.innerHTML = "";
        for (let row = 0; row < size; row++) {
            let tr = document.createElement("tr");
            // Amount of columns needed is 2 * size + 1. For example, at 3:
            // [1, x +, 1, y +, 1, z =, 14]
            for (let varNum = 0; varNum < size; varNum++) {
                let td1 = document.createElement("td");
                td1.style.textAlign = "right";
                let td1Input = document.createElement("input");
                td1Input.id = "linearSolverInput_" + row + "_" + varNum;
                td1Input.style.width = "60px";
                td1Input.style.textAlign = "right";
                td1Input.type = "number";
                td1Input.step = 1;
                td1Input.value = cachedCoefficients[row][varNum];
                td1.appendChild(td1Input);
                tr.appendChild(td1);
                let td2 = document.createElement("td");
                td2.innerText = variables[varNum] + " " + (varNum === size - 1 ? "=" : "+");
                tr.appendChild(td2);
            }
            let td = document.createElement("td");
            td.style.textAlign = "right";
            let tdInput = document.createElement("input");
            tdInput.id = "linearSolverInput_" + row + "_EQ";
            tdInput.style.width = "60px";
            tdInput.style.textAlign = "right";
            tdInput.type = "number";
            tdInput.step = 1;
            tdInput.value = cachedSums[row];
            td.appendChild(tdInput);
            tr.appendChild(td);
            grid.appendChild(tr);
        }
    }
    changeSize(currentProblemSize);
    /**
     * Updates the values of `cachedCoefficients` and `cachedSums`.
     */
    function updateModel() {
        for (let row = 0; row < currentProblemSize; row++) {
            for (let col = 0; col < currentProblemSize; col++) {
                cachedCoefficients[row][col] = Number(document.getElementById("linearSolverInput_" + row + "_" + col).value);
            }
            cachedSums[row] = Number(document.getElementById("linearSolverInput_" + row + "_EQ").value);
        }
        console.log(JSON.stringify(cachedCoefficients));
    }
    /**
     * Decreases the number of variables or equations by 1, to a minimum of 2.
     */
    function decreaseProblemSize() {
        updateModel();
        currentProblemSize = Math.max(currentProblemSize - 1, 2);
        changeSize(currentProblemSize);
    }
    /**
     * Increases the size of `cachedCoefficients` and `cachedSums` if needed.
     */
    function increaseProblemModel() {
        for (let row = 0; row < cachedCoefficients.length; row++) {
            while (cachedCoefficients[row].length < currentProblemSize) {
                cachedCoefficients[row].push(extrapolateSequence(cachedCoefficients[row]));
            }
        }
        if (cachedCoefficients.length < currentProblemSize) {
            cachedCoefficients.push(countTo(currentProblemSize, true).map(col => extrapolateSequence(countTo(currentProblemSize - 1, true).map(row => cachedCoefficients[row][col]))));
        }
        if (cachedSums.length < currentProblemSize) {
            cachedSums.push(extrapolateSequence(cachedSums));
        }
        console.log(JSON.stringify(cachedCoefficients));
    }
    /**
     * Increases the number of variables or equations by 1, to a maximum of 12.
     */
    function increaseProblemSize() {
        updateModel();
        currentProblemSize = Math.min(currentProblemSize + 1, 12);
        increaseProblemModel();
        changeSize(currentProblemSize);
    }
    /**
     * Extrapolates a polynomial sequence to find the next term.
     * @param {number[]} array The list of terms in the sequence
     * @return {number}
     */
    function extrapolateSequence(array) {
        return (array.length === 0) ? 0 : (array[array.length - 1] + extrapolateSequence(countTo(array.length - 1, true).map(i => array[i + 1] - array[i])))
    }
    /**
     * Formats, for example, 6.428571428571429 as "45 / 7".
     * @param {number} number A solution to the system of equations.
     * @param {number} denominator The highest possible denominator of the number. This is equal to the determinant of the matrix in the equation.
     * @returns {string}
     */
    function formatNumberUpToDenominator(number, denominator) {
        let numerator = Math.round(number * denominator);
        if (numerator === 0) {
            return "0";
        }
        if (denominator < 0) {
            numerator = -numerator;
            denominator = -denominator;
        }
        let factors = Array.from(new Set(primeFactors(denominator)));
        for (let factor of factors) {
            while (primeFactors(Math.abs(numerator)).includes(factor) && primeFactors(denominator).includes(factor)) {
                numerator /= Number(factor);
                denominator /= Number(factor);
            }
        }
        return (denominator === 1) ? String(numerator) : (String(numerator) + " / " + String(denominator));
    }
    function calculate() {
        updateModel();
        let matrix = new Matrix(cachedCoefficients.slice(0, currentProblemSize).map(row => row.slice(0, currentProblemSize)));
        let determinant = matrix.determinant;
        if (determinant === 0) {
            document.getElementById("linearSolverOutput").innerHTML = "No unique solution."
        } else {
            document.getElementById("linearSolverOutput").innerHTML = "(" + variableList(currentProblemSize).join(", ") + ") = (" + matrix.gaussianEliminate(cachedSums.slice(0, currentProblemSize)).map(solution => formatNumberUpToDenominator(solution, determinant)).join(", ") + ")";
        }
    }
    document.getElementById("linearSolverDecreaseSize").addEventListener("click", decreaseProblemSize);
    document.getElementById("linearSolverCalculate").addEventListener("click", calculate);
    document.getElementById("linearSolverIncreaseSize").addEventListener("click", increaseProblemSize);
})()