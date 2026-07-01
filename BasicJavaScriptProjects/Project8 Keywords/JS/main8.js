function Vehicle(Make, Model, Year, Color) { // Declares Vehicle Function
    this.Make = Make;
    this.Color = Color;
    this.Year = Year;
    this.Model = Model;
}

var car1 = new Vehicle("Ford", "Corolla", 2006, "Gray"); // Sets car1 Variable using Vehicle Function
var car2 = new Vehicle("Volkswagen", "Polo", 2014, "Red"); // Sets car2 Variable using Vehicle Function
var car3 = new Vehicle("Mercedes", "Benz", 1968, "Black"); // Sets car3 Variable using Vehicle Function

function keyFunction(car) { // Declares Function that contains Keys
    this.car = car;
    document.getElementById("keywords").innerHTML = "This car is " + car.Make + " and color is " + car.Color
}


function countFunction() { // Declares Counting Function
    document.getElementById("counting").innerHTML = Count(); // Gets id from HTML file
    function Count() { // Declares Count Function
        var start_point = 8;
        function increment() {start_point += 1;} // Function That Adds 1 to start_point Variable
        increment(); // Runs Increment
        return start_point; // Returns new Variable
    }
}
