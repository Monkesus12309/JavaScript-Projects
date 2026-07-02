var X = 10; // Defines X as a Global Variable

// Global Adding Functions
function addNumbers_global1() {
    document.write(20 + X + "<br>");
}

function addNumbers_global2() {
    document.write(100 + X);
}


// Local Adding Functions
function addNumbers_local1() {
    var Y = 10;
    document.write(20 + Y + "<br>");
}

function addNumbers_local2() {
    var Y = 10;
    document.write(100 + Y);
}


// Debug Adding Functions
function addNumbers_debug1() {
    var Z = 10;
    console.log(20 + Z);
}

function addNumbers_debug2() { // Variable Z isnt defined here on purpose to Debug in the console
    console.log(100 + Z);
}

function addIfStatment() {
    var Alapine = Math.round(Math.random() * 100);

    if (X > Alapine) {
        document.getElementById("statement").innerHTML = "X Greater than Alapine! " + X + " " + Alapine
    }
    else {
        document.getElementById("statement").innerHTML = X + " " + Alapine
    }
}




function timeFunction() {
    var Time = new Date().getHours();
    var Reply;

    if (Time < 12 == Time > 0) {
        Reply = "It is Morning!";
    }
    else if (Time >= 12 == Time < 18) {
        Reply = "It is Afternoon!";
    }
    else {
        Reply = "It is Evening!";
    }
    document.getElementById("time").innerHTML = Reply
}

