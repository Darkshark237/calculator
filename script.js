class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    // Resets the calculator back to default values
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    // Deletes the very last number typed
    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') this.currentOperand = '0';
    }

    // Appends a clicked number to the screen
    appendNumber(number) {
        // Prevent typing multiple decimals
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // If it's a fresh start, replace the default '0' instead of stacking on it
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    // Sets up the operation (+, -, ×, ÷)
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        // If there's already a previous equation waiting, calculate it first
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // Toggles the number between positive and negative
    toggleSign() {
        if (this.currentOperand === '0') return;
        this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
    }

    // Converts the current number into a percentage
    percentage() {
        if (this.currentOperand === '0') return;
        this.currentOperand = (parseFloat(this.currentOperand) / 100).toString();
    }

    // Takes the stored values and calculates the result
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        // If the user hits equals without entering numbers, abort
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−': // Uses the mathematical minus sign matching your HTML
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Nice try! You can't divide by zero.");
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    // Updates the values inside the actual HTML elements on the screen
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.currentOperand;
        
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// --- DOM SELECTION ---
// Select all the buttons and display elements using your data-attributes
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const toggleSignButton = document.querySelector('[data-toggle-sign]');
const percentageButton = document.querySelector('[data-percentage]');

const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');

// Initialize the Calculator Class
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// --- EVENT LISTENERS ---

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.getAttribute('data-operation'));
        calculator.updateDisplay();
    });
});

equalsButton.addEventListener('click', button => {
    calculator.compute();
    calculator.updateDisplay();
});

allClearButton.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
});

deleteButton.addEventListener('click', button => {
    calculator.delete();
    calculator.updateDisplay();
});

toggleSignButton.addEventListener('click', button => {
    calculator.toggleSign();
    calculator.updateDisplay();
});

percentageButton.addEventListener('click', button => {
    calculator.percentage();
    calculator.updateDisplay();
});