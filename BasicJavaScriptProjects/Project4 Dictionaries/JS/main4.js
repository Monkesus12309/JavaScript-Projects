function myDictionary() { // Sets up myDictionary Function
    var Beetle = {
        Species:"Hercules beetle",
        Color:"Olive Green",
        Sound:"Low Pitch Fling Drone",
    };
    delete Beetle.Color // Deletes a value before display
    document.getElementById("dictionary").innerHTML = Beetle.Color; // Displays a Value
}