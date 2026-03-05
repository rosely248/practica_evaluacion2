//MULTIPLICATION TABLE

let button = document.getElementById("generateBtn");
let userInput = document.getElementById("numberInput");
let container = document.getElementById("result");
button.onclick = generateTable;

function generateTable() {
    let number = userInput.value;

    for (let i = 1; i <=10; i++) {
       let div = document.createElement("div");
        div.textContent = number + "x" + i + "=" + number * i;
        container.appendChild(div);
    }
}
