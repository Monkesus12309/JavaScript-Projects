function count_to_ten() {
    var Digit = "";
    var X = 1;
    while (X <= 10) {
        Digit += "<br>" + X;
        X++;
    }
    document.getElementById("counting_to_ten").innerHTML = Digit;
}

var instruments = ["Guitar", "Drums", "Piano", "Bass", "Violin", "Trumpet", "Flute"];
var newContent = "";
var Y;
function for_Loop() {
    for (Y = 0; Y < instruments.length; Y++) {
        if (Y === 5) { break; }
    newContent += instruments[Y] + "<br>";
    }
    document.getElementById("list_of_instruments").innerHTML = newContent;
}

function array_Function() {
    var cat_activities = [];
    cat_activities[0] = "sleeping";
    cat_activities[1] = "playing";
    cat_activities[2] = "eating";
    cat_activities[3] = "purring";
    document.getElementById("array").innerHTML = "In this picture, the cat is " + cat_activities[1] + ".";
}


const ConstVariable = 5;
function constant_function() {
    document.getElementById("constant").innerHTML = ConstVariable;
}

function changeConst() { // This Shouldnt work because constants dont change
    ConstVariable = 23;
}


function letFunction() {
    var X = 42;
    console.log(X)
    {
        let X = 33;
        console.log(X);
    }
    console.log(X);

}

let car = {
    make: "Dodge ",
    model: "Viper ",
    year: "2021 ",
    color: "Red ",
    description : function() {
        return "The car is a " + this.year + this.color + this.make + this.model;
    }
};

document.getElementById("car_obj").innerHTML = car.description();