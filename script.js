const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "0";

function updateDisplay() {
  display.textContent = currentInput;
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("number")) {
      if (currentInput === "0") {
        currentInput = value;
      } else {
        currentInput += value;
      }
    } else if (button.classList.contains("operator")) {
      currentInput += " " + value + " ";
    } else if (button.classList.contains("clear")) {
      currentInput = "0";
    } else if (button.classList.contains("equals")) {
      try {
        // Replace × and ÷ with * and / for calculation
        currentInput = eval(
          currentInput.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
        ).toString();
      } catch {
        currentInput = "Error";
      }
    }

    updateDisplay();
  });
});

// ✅ Keyboard Support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || key === ".") {
    if (currentInput === "0") currentInput = key;
    else currentInput += key;
  } else if (["+", "-", "*", "/"].includes(key)) {
    currentInput += " " + key + " ";
  } else if (key === "Enter" || key === "=") {
    try {
      currentInput = eval(currentInput).toString();
    } catch {
      currentInput = "Error";
    }
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1) || "0";
  } else if (key.toLowerCase() === "c") {
    currentInput = "0";
  }

  updateDisplay();
});

updateDisplay();
