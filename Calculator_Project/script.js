let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstNumber = '';
let shouldResetDisplay = false;

function press(value) {
    // If display shows 'Error', reset first
    if (display.textContent === 'Error') {
        resetCalculator();
    }
    
    // If we just calculated a result and user presses a number, start fresh
    if (shouldResetDisplay && value !== '+' && value !== '-' && value !== '*' && value !== '/') {
        currentInput = '';
        shouldResetDisplay = false;
    }
    
    if (value === '+' || value === '-' || value === '*' || value === '/') {
        // If there's already a pending operation, calculate it first
        if (operator && currentInput) {
            calculate();
        }
        firstNumber = currentInput || display.textContent;
        operator = value;
        currentInput = '';
        display.textContent = firstNumber + ' ' + getSymbol(value) + ' ';
        shouldResetDisplay = false;
    } else {
        currentInput += value;
        display.textContent = currentInput;
        shouldResetDisplay = false;
    }
}

function getSymbol(op) {
    switch(op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '÷';
        default: return op;
    }
}

function calculate() {
    if (!operator || !firstNumber) {
        // If no operator, just return the current number
        if (currentInput) {
            display.textContent = currentInput;
        }
        return;
    }
    
    let secondNumber = currentInput;
    if (!secondNumber) {
        // If no second number, use the first number again
        secondNumber = firstNumber;
    }
    
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);
    let result;
    
    // Check for valid numbers
    if (isNaN(num1) || isNaN(num2)) {
        display.textContent = 'Error';
        resetCalculator();
        return;
    }
    
    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                display.textContent = 'Error';
                resetCalculator();
                return;
            }
            result = num1 / num2;
            break;
        default:
            return;
    }
    
    // Round to avoid floating point issues
    result = Math.round(result * 1000000) / 1000000;
    
    display.textContent = result;
    currentInput = result.toString();
    firstNumber = '';
    operator = '';
    shouldResetDisplay = true;
}

function clearDisplay() {
    resetCalculator();
    display.textContent = '0';
}

function resetCalculator() {
    currentInput = '';
    operator = '';
    firstNumber = '';
    shouldResetDisplay = false;
}

// Handle keyboard input (optional bonus)
document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (key >= '0' && key <= '9') {
        press(key);
    } else if (key === '.') {
        press('.');
    } else if (key === '+') {
        press('+');
    } else if (key === '-') {
        press('-');
    } else if (key === '*') {
        press('*');
    } else if (key === '/') {
        press('/');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'c' || key === 'C' || key === 'Escape') {
        clearDisplay();
    }
});