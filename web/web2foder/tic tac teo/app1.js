
// var box1 = document.getElementById("box1")
// var box2 = document.getElementById("box2")
// var box3 = document.getElementById("box3")
// var box4 = document.getElementById("box4")
// var box5 = document.getElementById("box5")
// var box6 = document.getElementById("box6")
// var box7 = document.getElementById("box7")
// var box8 = document.getElementById("box8")
// var box9 = document.getElementById("box9")

// var count = "0";
// var text = "o";

// function game(input){

// winningchecker();
// checkcondition();
// checkrendering(input);

// if(count === 9){
//    alert("reset");
//     reset();
    
// }

// reset();


// }


// function checkcondition(){

// if(count % 2 === 0){
// text = "o";

// }
// else{
//    text = "x";
    
// }
// }



// function winningchecker(input){

// if(box1 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }


// else if(box2 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box3 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box4 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box5 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box6 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box7 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box8 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }

// else if(box9 === "o"&& input === "o"){

// console.log("o user win");
// reset();
// }



// // xxxxxxxxxxxxxxxxxxxx

//  if(box1 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }

// else if(box2 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }
// else if(box4 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }
// else if(box5 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }
// else if(box6 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }
// else if(box7 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }
// else if(box8 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }

// else if(box9 === "x" && input === "x"){
// console.log("x user win");
// reset()

// }


// }


// function checkrendering(input){

// if(box1.innerHTML = "" && input === "box1"){
//     box1.innerHTML = "text";
//     count++;
// }
// else if(box2.innerHTML = "" && input === "box2"){
//     box2.innerHTML = "text";
//       count++;
// }
// else if(box3.innerHTML = "" && input ==="box3"){
//     box3.innerHTML = "text";
//       count++;
// }
// else if(box4.innerHTML = "" && input === "box4"){
//     box4.innerHTML = "text";
//       count++;
    
// }
// else if(box5.innerHTML === "" && input === "box5"){
//     box5.innerHTML = "text";
//       count++;
// }


// else if(box6.innerHTML === "" && input === "box6"){
//     box6.innerHTML = "text";
//       count++;
// }
// else if(box7.innerHTML === "" && input === "box7"){
//     box7.innerHTML = "text";
//       count++;
// }
// else if(box8.innerHTML === "" && input === "box8"){
//     box8.innerHTML = "text";
//       count++;
// }
// else if(box9.innerHTML === "" && input === "box9"){
//     box9.innerHTML = "text";
//       count++;
// }


// }

// function reset(){

// var box1 = document.getElementById("")
// var box2 = document.getElementById("")
// var box3 = document.getElementById("")
// var box4 = document.getElementById("")
// var box5 = document.getElementById("")
// var box6 = document.getElementById("")
// var box7 = document.getElementById("")
// var box8 = document.getElementById("")
// var box9 = document.getElementById("")

// count = 0;

// }




// cchat gpt  wlaw=======================================================================================

var box1 = document.getElementById("box1")
var box2 = document.getElementById("box2")
var box3 = document.getElementById("box3")
var box4 = document.getElementById("box4")
var box5 = document.getElementById("box5")
var box6 = document.getElementById("box6")
var box7 = document.getElementById("box7")
var box8 = document.getElementById("box8")
var box9 = document.getElementById("box9")

var count = 0;
var text = "o";

function game(input){

checkcondition();
checkrendering(input);
winningchecker();

if(count === 9){
    alert("Draw");
    reset();
}

}

function checkcondition(){

if(count % 2 === 0){
    text = "o";
}
else{
    text = "x";
}

}

function winningchecker(){

if(
(box1.innerHTML === "o" && box2.innerHTML === "o" && box3.innerHTML === "o") ||
(box4.innerHTML === "o" && box5.innerHTML === "o" && box6.innerHTML === "o") ||
(box7.innerHTML === "o" && box8.innerHTML === "o" && box9.innerHTML === "o")
){
    alert("O User Win");
    reset();
}

if(
(box1.innerHTML === "x" && box2.innerHTML === "x" && box3.innerHTML === "x") ||
(box4.innerHTML === "x" && box5.innerHTML === "x" && box6.innerHTML === "x") ||
(box7.innerHTML === "x" && box8.innerHTML === "x" && box9.innerHTML === "x")
){
    alert("X User Win");
    reset();
}

}

function checkrendering(input){

if(box1.innerHTML === "" && input === "box1"){
    box1.innerHTML = text;
    count++;
}
else if(box2.innerHTML === "" && input === "box2"){
    box2.innerHTML = text;
    count++;
}
else if(box3.innerHTML === "" && input === "box3"){
    box3.innerHTML = text;
    count++;
}
else if(box4.innerHTML === "" && input === "box4"){
    box4.innerHTML = text;
    count++;
}
else if(box5.innerHTML === "" && input === "box5"){
    box5.innerHTML = text;
    count++;
}
else if(box6.innerHTML === "" && input === "box6"){
    box6.innerHTML = text;
    count++;
}
else if(box7.innerHTML === "" && input === "box7"){
    box7.innerHTML = text;
    count++;
}
else if(box8.innerHTML === "" && input === "box8"){
    box8.innerHTML = text;
    count++;
}
else if(box9.innerHTML === "" && input === "box9"){
    box9.innerHTML = text;
    count++;
}

}

function reset(){

box1.innerHTML = "";
box2.innerHTML = "";
box3.innerHTML = "";
box4.innerHTML = "";
box5.innerHTML = "";
box6.innerHTML = "";
box7.innerHTML = "";
box8.innerHTML = "";
box9.innerHTML = "";

count = 0;

}










