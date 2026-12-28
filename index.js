
const display = document.getElementById("bar");

function appendtodisplay(input) {
  display.value += input;
}

function cleardisplay(){
  display.value = ""
}

function calculate() {
    try {
        display.value = eval(display.value
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-"));
    }
    catch {
        display.value = "Error";
    }
}