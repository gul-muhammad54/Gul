// let count = 0;

// function increase() {
//     count++;
//     document.getElementById("count").innerHTML = count;
// }

// function decrease() {
//     count--;
//     document.getElementById("count").innerHTML = count;
// }



// var count = 0;

// function increase(params) {
//     document.getElementById(count).innerHTML = count;
//     count++;
// }

// function decrease(params) {
//     document.getElementById('count').innerHTML = count;
//     count--;
// }


// var count = 0;
// function increment() {
//       count++;
//     document.getElementById("count").innerHTML = count;
  
// }
// function decrement(){
//       if (count > 0) {
//          count--;
//         document.getElementById('count').innerHTML = count;

       
//       }

// }

// if (count === 0) {
//     document.getElementById('minus-btn').style.display = "none";

// }

var count = 0;

function increment() {
    count++;
    document.getElementById("count").innerHTML = count;

    // Show the minus button
    document.getElementById("minusBtn").style.display = "inline-block";
}

function decrement() {
    if (count > 0) {
        count--;
        document.getElementById("count").innerHTML = count;
    }

    // Hide the minus button when count is 0
    if (count == 0) {
        document.getElementById("minusBtn").style.display = "none";
    }
}