let display = document.getElementById("display");
let typing = false;

function typeText(text) {
    if (typing) return;
    typing = true;

    let i = 0;
    let current = display.value;

    let interval = setInterval(() => {
        display.value = current + text.slice(0, i + 1);
        i++;

        if (i === text.length) {
            clearInterval(interval);
            typing = false;
        }
    }, 50); // typing speed (smaller = faster)
}

function appendValue(value) {
    typeText(value);
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
