function typeOf() {
    document.write(typeof Boolean); // displays type of value
}

function greaterThan() {
    console.log(5 * 2 / 4 > 3) //displays greater than statment in console
    alert("Its displayed in the console in the F12 menu.") //alerts user that its been diplayed in console
}

function doubleEquals() {
    alert(15 == 15); // Equals statment
}

function tripleEquals() {
    var X = "Hi";
    var Y = "Hello";
    document.write(X === Y); //Checks if X is the same as Y and displays it
}

function andOperator() {
    document.write(5 > 2 && 2 == 4); //Does greater and also equals statment
}

function notOperator() {
    document.getElementById("not").innerHTML = !(5 >= 5); //displays not greater than equal statment
}