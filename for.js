//EJERCICIO CHATGPT1

let button = document.getElementById("generateBtn");
let container = document.getElementById("numbers");
button.onclick = generateNumber

function generateNumber() {
    container.textContent="";

    for (let i = 5; i <= 15; i++) {
        let div = document.createElement("div");
        div.textContent = i;
        container.appendChild(div);
    }
    
}

//IF WITH INPUT

let button2 = document.getElementById("generateBtn");
let userInput = document.getElementById("number2");
let container2 = document.getElementById("result");
button2.onclick = generateNumber;

function generateNumber() {
    let  number2 = userInput.value;

    if (number2 > 20) {
        resultContainer.textContent = number2 + "Es mayor que 20";
    } else {
        resultContainer.textContent = number2 + "Es 20 o menor";
    }
}