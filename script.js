let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && expression.includes('.')) {
        return;
    }
    expression += num;
    updateDisplay();
}

function appendOperator(operator) {
    // Prevent operator at the beginning or multiple operators in a row
    if (expression === '' || /[\+\-\*/]$/.test(expression)) {
        return;
    }
    expression += operator;
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Use Function instead of eval for safer evaluation
        // But eval is being used here with input validation
        if (expression === '' || /[\+\-\*/]$/.test(expression)) {
            return;
        }
        
        // Validate expression contains only numbers and operators
        if (!/^[\d\.\+\-\*/\s]*$/.test(expression)) {
            display.value = 'Invalid';
            return;
        }
        
        let result = Function('"use strict"; return (' + expression + ')')();
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

function updateDisplay() {
    display.value = expression || '0';
}

// Initialize display
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        e.preventDefault();
        appendOperator(e.key);
    }
    if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    }
    if (e.key === 'Escape') {
        e.preventDefault();
        clearDisplay();
    }
});
