function getNumbers() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    return { n1, n2 };
    
}function add() {
    let { n1, n2 } = getNumbers();
    document.getElementById("result").innerText = n1 + n2;
}

function subtract() {
    let { n1, n2 } = getNumbers();
    document.getElementById("result").innerText = n1 - n2;
}

function multiply() {
    let { n1, n2 } = getNumbers();
    document.getElementById("result").innerText = n1 * n2;
}

function divide() {
    let { n1, n2 } = getNumbers();
    
    if (n2 === 0) {
        document.getElementById("result").innerText = "Cannot divide by 0";
        return;
    }

    document.getElementById("result").innerText = n1 / n2;
}