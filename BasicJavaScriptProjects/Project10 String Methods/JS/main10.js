function fullSentence() {
    var p1 = "I have ";
    var p2 = "made this ";
    var p3 = "into a complete ";
    var p4 = "sentence.";
    var whole_sentence = p1.concat(p2, p3, p4);
    document.getElementById("concatenate").innerHTML = whole_sentence;
}

function sliceMethod() {
    var sentence = "All work and no play makes Johnny a dull boy.";
    var section = sentence.slice(13, 20);
    document.getElementById("slice").innerHTML = section;
}

function changeCasings() {
    var OldSentence = document.getElementById("uppercase").innerHTML;
    var UpperSentence = let = OldSentence.toUpperCase("sentence");
    document.getElementById("uppercase").innerHTML = UpperSentence
}

function searchWord() {
    let SearchSentence = document.getElementById("searchtext").innerHTML;
    let NewWord = SearchSentence.search("Jupiter");
    document.getElementById("searchResult").innerHTML = NewWord;
}

function string_Method() {
    var X = 182;
    document.getElementById("Numbers_to_string").innerHTML = X.toString();
}

function precision_Method() {
    var X = 45842.05295023;
    document.getElementById("Precision").innerHTML = X.toPrecision(6);
}

function fix_Method() {
    var X = 556;
    let Y = X.toFixed(10);
    document.getElementById("fix_number").innerHTML = Y;
}

function value_Method() {
    var X = "Hello, World!";
    let result = X.valueOf();
    document.getElementById("value_text").innerHTML = result;
}