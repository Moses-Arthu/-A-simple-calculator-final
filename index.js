const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Optional: allow pressing Enter or Esc on keyboard
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
