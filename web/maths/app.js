
// var number = 10.6;
// console.log(Math.ceil(number));

// console.log(Math.round(number));
// console.log(Math.floor(number));


// var random = Math.ceil(Math.random()*10);
// console.log(random);


// var number = 12000.00;
// console.log(number.toString());

// console.log(number.toFixed(1));

var birthday = new Date("May 4, 2006");
var today = new Date("November 12, 2026");

var millisecond = today - birthday;
console.log(millisecond);

var days = millisecond / (1000 * 60 * 60 * 24);
console.log(days);