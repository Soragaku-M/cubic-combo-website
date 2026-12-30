class Matrix {
    // Creates a matrix from a 2D array.
    constructor(matrix) {
        this.matrix = matrix;
    }
    // Creates a zero matrix given its dimensions.
    static zero(rows, cols) {
        return new Matrix(Array.from({length: rows}, () => Array(cols).fill(0)));
    }
    // Creates an identity matrix given its size.
    static identity(size) {
        let out = Matrix.zero(size, size);
        for (let i = 0; i < size; i++) {
            out.matrix[i][i] = 1;
        }
        return out;
    }
    // Return the number of rows of the matrix.
    // Matrices are entered top-bottom, left-right.
    get rows() {
        return this.matrix.length;
    }
    // Return the number of columns of the matrix.
    get cols() {
        return (this.rows === 0) ? 0 : this.matrix[0].length;
    }
    // Computes the trace of the matrix.
    get trace() {
        if (this.rows !== this.cols) {
            throw "Determinant must be of a square matrix.";
        }
        let out = 0;
        for (let i = 0; i < this.rows; i++) {
            out += this.matrix[i][i];
        }
        return out;
    }
    // Transposes this matrix.
    get transpose() {
        let out = Matrix.zero(this.rows, this.cols);
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                out.matrix[col][row] = this.matrix[row][col];
            }
        }
        return out;
    }
    // Adds this matrix to another matrix.
    add(mtx) {
        if (this.rows === mtx.rows && this.cols === mtx.cols) {
            return this.matrix.map((row, rowNum) => row.map((col, colNum) => col + mtx[rowNum][colNum]));
        } else {
            throw "Matrix addition must be between conformable matrices.";
        }
    }
    // Multiplies this matrix by a scalar.
    scalarMul(num) {
        return new Matrix(this.matrix.map(row => row.map(col => col * num)));
    }
    // Multiplies this matrix by another matrix.
    rightMul(mtx) {
        if (this.rows !== mtx.rows) {
            throw "Matrix multiplication must be between conformable matrices.";
        }
        let out = Matrix.zero(this.rows, mtx.cols);
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < mtx.cols; col++) {
                for (let i = 0; i < this.cols; i++) {
                    out.matrix[row][col] += this.matrix[row][i] * mtx.matrix[i][col];
                }
            }
        }
        return out;
    }
    // Multiplies another matrix by this matrix.
    leftMul(mtx) {
        return mtx.rightMul(this);
    }
    // Returns a minor of the matrix at a given row or column.
    minor(row, col) {
        return new Matrix(this.matrix.filter((_, row_) => row !== row_).map(row_ => row_.filter((_, col_) => col !== col_)))
    }
    // Returns a cofactor of the matrix at a given row or column.
    cofactor(row, col) {
        return this.minor(row, col).determinant * (-1) ** (row + col);
    }
    // Computes the determinant of the matrix using Laplace expansion.
    get determinant() {
        if (this.rows !== this.cols) {
            throw "Determinant must be of a square matrix.";
        }
        if (this.rows === 0) {
            return 1;
        }
        let out = 0;
        for (let i = 0; i < this.rows; i++) {
            out += this.matrix[0][i] * this.cofactor(0, i);
        }
        return out;
    }
    // Inverts the matrix.
    get inverse() {
        if (this.rows !== this.cols) {
            throw "Inverse matrices only exist for square matrices.";
        }
        let det = this.determinant;
        if (det === 0) {
            throw "Inverse matrices only exist for non-singular matrices.";
        }
        let out = Array.from({length: this.rows}, () => Array(this.cols).fill(0));
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                out[row][col] = this.cofactor(col, row) / det;
            }
        }
        return new Matrix(out);
    }
    // Interchanges two rows of the matrix.
    interchangeRows(row1, row2) {
        let out = new Matrix(this.matrix);
        let newR1 = this.matrix[row2];        
        let newR2 = this.matrix[row1];
        out.matrix[row1] = newR1;
        out.matrix[row2] = newR2;
        return out;
    }
    // Multiplies only one row of the matrix by a scalar.
    scalarMulRow(row, num) {
        return new Matrix(this.matrix.map((row_, rowNum) => row === rowNum ? row_.map(col => col * num) : row_));
    }
    // Adds a scalar multiple of one row of the matrix to another row.
    addRowToRow(addingRow, scalar, receivingRow) {
        return new Matrix(this.matrix.map((row_, rowNum) => rowNum === receivingRow ? row_.map((col, colNum) => col + this.matrix[addingRow][colNum] * scalar) : row_));
    }
    // Performs Gaussian elimination on this matrix given an augmenting vector.
    // Returns the solution vector.
    gaussianEliminate(aug) {
        if (this.rows !== this.cols) {
            throw "Gaussian elimination must be on a square matrix.";
        } else if (aug.length !== this.rows) {
            throw "Augmenting vector for Gaussian elimination must be same size as matrix.";
        }
        let mtx = new Matrix(this.matrix); // Clone to prevent overwriting of `this`.
        // First, get the matrix to upper triangular form.
        colLoop: for (let col = 0; col < aug.length - 1; col++) {
            // If the current pivot is zero, we need to swap.
            if (mtx.matrix[col][col] === 0) {
                // If a suitable swap is found, use it; otherwise, we skip this column entirely.
                let willSkip = true;
                rowLoop: for (let row = col + 1; row < aug.length; row++) {
                    if (mtx.matrix[row][col] !== 0) {
                        mtx = mtx.interchangeRows(row, col);
                        let temp = aug[row];
                        aug[row] = aug[col];
                        aug[col] = temp;
                        willSkip = false;
                        break rowLoop;
                    }
                }
                if (willSkip) {
                    continue colLoop;
                }
            }
            // Add multiples of row `col` to all higher-numbered rows to make the
            // relevant columns zero, and do the same to the augmenting vector.
            for (let row = col + 1; row < aug.length; row++) {
                let scalar = -mtx.matrix[row][col] / mtx.matrix[col][col]
                mtx = mtx.addRowToRow(col, scalar, row);
                aug[row] += aug[col] * scalar;
            }
        }
        // Now get the matrix to diagonal form. Same deal as before but now we
        // target lower-numbered rows rather than higher-numbered.
        colLoop: for (let col = aug.length - 1; col > 0; col--) {
            // If the current pivot is zero, we need to swap.
            if (mtx.matrix[col][col] === 0) {
                // If a suitable swap is found, use it; otherwise, we skip this column entirely.
                let willSkip = true;
                rowLoop: for (let row = col - 1; row >= 0; row--) {
                    if (mtx.matrix[row][col] !== 0) {
                        mtx = mtx.interchangeRows(row, col);
                        let temp = aug[row];
                        aug[row] = aug[col];
                        aug[col] = temp;
                        willSkip = false;
                        break rowLoop;
                    }
                }
                if (willSkip) {
                    continue colLoop;
                }
            }
            // Add multiples of row `col` to all higher-numbered rows to make the
            // relevant columns zero, and do the same to the augmenting vector.
            for (let row = col - 1; row >= 0; row--) {
                let scalar = -mtx.matrix[row][col] / mtx.matrix[col][col]
                mtx = mtx.addRowToRow(col, scalar, row);
                aug[row] += aug[col] * scalar;
            }
        }
        // And now simulate turning the matrix into an identity matrix.
        for (let i = 0; i < aug.length; i++) {
            aug[i] /= mtx.matrix[i][i];
        }
        return aug;
    }
}