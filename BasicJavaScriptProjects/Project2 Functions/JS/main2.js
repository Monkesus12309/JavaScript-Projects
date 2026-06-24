 var A = "FUCTIONS WORK! ", B = " B Value!"; // Assigns A and B values to strings

 document.write(A + B) // Writes A and B on page

function displayText() { // Creates Function "displayText()"
    B += " Added After Button Press"; // Adds new text to variable B
    document.getElementById("button").innerHTML = document.write(A + B); // Displays new B variable
}