function returnFunction(X) {
    return "Your age is " + X;
}

function displayReturn() {
    var newAge = document.querySelector('input').value;
    document.getElementById("return").innerHTML = returnFunction(newAge)
}
