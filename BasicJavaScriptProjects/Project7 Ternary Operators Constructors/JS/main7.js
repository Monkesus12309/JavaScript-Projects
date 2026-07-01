function enterClub() {
    var age, Can_enter;
    age = document.getElementById("age").value;
    Can_enter = (age < 18) ? "You arent above age.":"Come on through."
    document.getElementById("output").innerHTML = Can_enter;
}