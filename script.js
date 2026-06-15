const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = null;

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function operate(operator, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (operator) {
        case "+":
            return add(a, b);
            case "-":
                return subtract(a, b);
                case "×":
                    return multiply(a, b);
                    case "÷":
                        return divide(a, b);
                        default:
                            return null;
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            firstNumber = "";
            secondNumber = "";
            operator = "";
            result = null;
            display.textContent = "0";

        } else if (value === "=") {
            if (firstNumber && operator && secondNumber) {
                result = operate(operator, firstNumber, secondNumber);
                display.textContent = result;
                firstNumber = result.toString();
                secondNumber = "";
                operator = "";
            }

        } else if (!isNaN(value) || value === ".") {
            if (operator === "") {
                firstNumber += value;
                display.textContent = firstNumber;
            } else {
                secondNumber += value;
                display.textContent = secondNumber;
            }

        } else if (value === "+" || value === "-" || value === "×" || value === "÷") {
            if (firstNumber) {
                operator = value;
                display.textContent = value;
            }

        } else if (value === "←") {
            if (operator === "") {
                firstNumber = firstNumber.slice(0, -1);
                display.textContent = firstNumber || "0";
            } else {
                secondNumber = secondNumber.slice(0, -1);
                display.textContent = secondNumber || "0";
            }
        }

    });
});