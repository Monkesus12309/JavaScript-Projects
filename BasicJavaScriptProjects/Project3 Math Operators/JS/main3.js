var X = 5 // Defines X Variable for Incrementing and Decrementing

function addfunc() { // Addition Function
    var addsum = X + 67;
    document.getElementById("Math").innerHTML = X + " + 67 = " + addsum;
    refreshvalue();
}

function subfunc() { //  Subtraction Function
    var subsum = X - 74;
    document.getElementById("Math").innerHTML = X +  " - 74 = " + subsum;
    refreshvalue();
}

function multifunc() { // Multiplcation Function
    var multisum = X * 128;
    document.getElementById("Math").innerHTML = X +  " * 128 = " + multisum;
    refreshvalue();
}

function divfunc() { // Division Function
    var divsum = X / 5;
    document.getElementById("Math").innerHTML = X +  " / 5 = " + divsum;
    refreshvalue();
}

function allfunc() { // Utilizes Main 4 Math Operations in one Function
    var allsum = (3 - 5) + 4 * 2 / -2;
    document.getElementById("Math").innerHTML = "(3 - 5) + 4 * 2 / -2 = " + allsum;
    refreshvalue();
}

function modfunc() { // Modulus Function
    var modsum = X % 4;
    document.getElementById("Math").innerHTML = X +" % 2 = " + modsum;
    refreshvalue();
}

function negfunc() { // Turn Positive Operand into a Negative
    var negsum = X = -X;
    document.getElementById("Math").innerHTML = negsum;
    refreshvalue();
}

function incfunc() { // Increment X Variable
    var value = X++;
    document.getElementById("Math").innerHTML ="Increment = "+ X;
    refreshvalue();
}

function decfunc() { // Decrements X Variable
    var value = X--;
    document.getElementById("Math").innerHTML ="Decrement = "+ X;
    refreshvalue();
}

function randfunc() { // Gets Random Number within 0 to 100
    var randsum = Math.round(Math.random() * 100);
    X = randsum
    refreshvalue();
}

function refreshvalue() {
    document.getElementById("value-text").innerHTML = X;
}