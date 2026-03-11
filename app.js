let buttons = document.querySelectorAll("button");
let display = document.querySelector(".current");
let histDisplay = document.querySelector(".hist1 p");

let ansNow = document.querySelector(".ansNow2");
let expression = "";
let openingBrac = 0;

buttons.forEach((btn) => {
  btn.addEventListener("click", function check() {
    let type = btn.dataset.type;
    let value = btn.dataset.value;

    if (type === "number") {
      expression += value;
    }

    if (type === "operator") {
      let lastChar = expression.slice(-1);
      let operators = ["+", "-", "*", "/", "%"];
      //No starting with operator
      if (expression === "") return;
      //if the last char is an operator, replace it
      if (operators.includes(lastChar)) {
        expression = expression.slice(0, -1) + value;
      } else {
        expression += value;
      }
    }

    if (type === "decimal") {
      let operators = ["+", "-", "*", "/", "%"];
      let i = expression.length - 1;

      while (i >= 0 && !operators.includes(expression[i])) {
        i--;
      }

      let lastNumber = expression.slice(i + 1);

      if (!lastNumber.includes(".")) {
        if (lastNumber === "") {
          expression += "0.";
        } else {
          expression += ".";
        }
      }
    }

    if (type === "brackets") {
      if (value === "(") {
        let lastChar = expression.slice(-1);
        let numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ")"];
        if (numbers.includes(lastChar)) {
          expression += "*";
        }
        expression += value;
        openingBrac++;
      } else if (value === ")") {
        let lastChar = expression.slice(-1);
        let operators = ["+", "-", "*", "/", "%", "("];
        if (expression === "") {
          return;
        }
        if (openingBrac > 0 && !operators.includes(lastChar)) {
          expression += value;
          openingBrac--;
        }
      }
    }

    if (type === "clear") {
      expression = "";
    }

    if (type === "backspace") {
      let lastChar = expression.slice(-1);

      if (lastChar === "(") {
        openingBrac--;
      }

      if (lastChar === ")") {
        openingBrac++;
      }

      expression = expression.slice(0, -1);
    }

    if (type === "equals") {
      histDisplay.innerText = expression;
      if (expression === "") return;

      let lastChar = expression.slice(-1);
      let operators = ["+", "-", "*", "/", "%"];

      if (operators.includes(lastChar)) return;

      while (openingBrac > 0) {
        expression += ")";
        openingBrac--;
      }

      let result = eval(expression);
      result = parseFloat(result.toFixed(10));

      display.innerText = result;

      ansNow.classList.add("ansNow");
      ansNow.innerText = result;

      expression = result.toString();
    }

    if (type === "hist") {
      let value = btn.innerText;
      expression += value;
    }

    if (type === "action") {
      if (expression === "") {
        expression = "-";
      } else {
        let operators = ["+", "-", "*", "/", "%"];
        let i = expression.length - 1;

        while (i >= 0 && !operators.includes(expression[i])) {
          i--;
        }

        let leftPart = expression.slice(0, i + 1);
        let lastNumber = expression.slice(i + 1);

        if (lastNumber === "") {
          expression += "-";
        } else {
          if (lastNumber.startsWith("-")) {
            lastNumber = lastNumber.slice(1);
          } else {
            lastNumber = "-" + lastNumber;
          }

          expression = leftPart + lastNumber;
        }
      }
    }

    display.innerText = expression;
    display.scrollLeft = display.scrollWidth;
  });
});

document.addEventListener("keydown", function (e) {
  const keyMap = {
    0: 'button[data-value = "0"]',
    1: 'button[data-value = "1"]',
    2: 'button[data-value = "2"]',
    3: 'button[data-value = "3"]',
    4: 'button[data-value = "4"]',
    5: 'button[data-value = "5"]',
    6: 'button[data-value = "6"]',
    7: 'button[data-value = "7"]',
    8: 'button[data-value = "8"]',
    9: 'button[data-value = "9"]',

    "+": 'button[data-value = "+"]',
    "-": 'button[data-value = "-"]',
    "*": 'button[data-value = "*"]',
    "/": 'button[data-value = "/"]',

    ".": 'button[data-type = "decimal"]',

    "(": 'button[data-value = "("]',
    ")": 'button[data-value = ")"]',

    Enter: 'button[data-type = "equals"]',
    Backspace: 'button[data-type = "backspace"]',
    Escape: 'button[data-type = "clear"]',

    x: 'button[data-value = "*"]',
    X: 'button[data-value = "*"]',

    h: 'button[data-type = "hist"]',
    H: 'button[data-type = "hist"]',

    n: 'button[data-type = "action"]',
    N: 'button[data-type = "action"]',
  };

  let buttonSelector = keyMap[e.key];

  if (buttonSelector) {
    if (e.key === "Enter") {
      e.preventDefault();
    }

    document.querySelector(buttonSelector)?.click();
  }
});
