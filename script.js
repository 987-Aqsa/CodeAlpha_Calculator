const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.id === "clear") {
            display.value = "";
        } else if (button.id === "equals") {
            try {
                display.value = eval(display.value) || "";
            } catch {
                display.value = "Error";
            }
        } else {
            display.value += button.getAttribute("data-value") || "";
        }
    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {
    if ((event.key >= "0" && event.key <= "9") || ["+", "-", "*", "/", "."].includes(event.key)) {
        display.value += event.key;
    } else if (event.key === "Enter") {
        try {
            display.value = eval(display.value) || "";
        } catch {
            display.value = "Error";
        }
    } else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if (event.key.toLowerCase() === "c") {
        display.value = "";
    }
});
