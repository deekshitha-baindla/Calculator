
  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll("button");

  let currentInput = "";
  let previousInput = "";
  let operator = "";

  function updateDisplay() {
    display.innerText =
      previousInput + operator+ currentInput || "0";
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.innerText;

      // AC
      if (value === "AC") {
        currentInput = "";
        previousInput = "";
        operator = "";
        updateDisplay();
        return;
      }

      // =
      if (value === "=") {
        if (previousInput && operator && currentInput) {
          const result = calculate(previousInput, operator, currentInput);
          currentInput = result.toString();
          previousInput = "";
          operator = "";
          updateDisplay();
        }
        return;
      }

      // Operators
      if (["+", "-", "x", "/"].includes(value)) {
        if (!currentInput) return;
        operator = value;
        previousInput = currentInput;
        currentInput = "";
        updateDisplay();
        return;
      }

      // Dot
      if (value === "." && currentInput.includes(".")) return;

      // Numbers
      currentInput += value;
      updateDisplay();
    });
  });

  function calculate(a, op, b) {
    a = parseFloat(a);
    b = parseFloat(b);

    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "x": return a * b;
      case "/": return b === 0 ? "Error" : a / b;
    }
  }

  updateDisplay();