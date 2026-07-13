

// var numbers = [1,2,3,5,6,7]
// var totals = 0;

// for(var i = 0; i < numbers; i++){

// totals +=  numbers;
// i++;
// }

// console.log(totals);


// var numbers = [1,2,3,4,5,6,7]
// var totals = 0;
// for(var i = 0; i<numbers.length; i++){
// totals += numbers[i];

// }
// console.log(totals);


// var numbers = [1,2,3,4,5,6,7]
// var odd = []
// var even = []

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] % 2 === 0) {
//   even.push(numbers[i]);
//   }
//   else{
//    odd.push(numbers[i])
//   }
    
// }
// console.log("odd numbers",odd);
// console.log("even numbers",even);






// var numbers = [1,35,4,3,5,3,5,5,23,6,9,8,0,1]
// var odd = []
// var even = []
// for(var i = 0; i<numbers.length; i++){
    
// if (numbers[i] % 2 === 0) {
//     even.push(numbers[i])
    
// }
// else{
//     odd.push(numbers[i])
// }


// }
// console.log("even numbers",even);
// console.log("odd numbers",odd);



//  var numbers = [1,35,4,3,5,3,5,5,23,6,9,8,0,1]

//  var largestNumber = numbers[0];
//  for(var i = 1; i < numbers.length; i++){
   
// if (numbers[i] > largestNumber) {
    
// largestNumber = numbers[i]
//  }
// }
// console.log(largestNumber);

 

// var numbers = [1,35,4,3,5,3,5,5,23,6,9,8,0,1];

// var largestNumber = numbers[0];

// for (var i = 1; i < numbers.length; i++) {
//     if (numbers[i] > largestNumber) {
//         largestNumber = numbers[i];
//     }
// }

// console.log(largestNumber);




// var numbers = [5,4,,6,8,8,5,3,99,64,4266,5555,24]
// var largestNum = numbers[0]
// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] > largestNum) {
//     largestNum = numbers[i];
//   }
    
// }
// console.log(largestNum);



// var numbers = [1, 2, 3, 4, 2, 5, 6, 3, 7, 1];
// var duplicates = [];

// for (var i = 0; i < numbers.length; i++) {

//     for (var j = i + 1; j < numbers.length; j++) {

//         if (numbers[i] === numbers[j]) {

//             if (!duplicates.includes(numbers[i])) {
//                 duplicates.push(numbers[i]);
//             }

//         }

//     }

// }

// console.log(duplicates);


// var numbers = [1,2,3,7,7,5,6,3,6,3,4,2,5,6,3,7,1,9,]
// var duplicates = []
// for (let i = 0; i < numbers.length; i++) {
//   for (var j = i+1; j < numbers.length; j++) {
  
// if (!duplicates.includes(numbers[i])) {
//     duplicates.push(numbers[i]);
// }
    
// }
    
// }
// console.log(duplicates);


// var numbers = [1,2,3,4,4,3,2,5,6,7,6,7,9,9]
// var duplicates = []
// for (let i = 0; i < numbers.length; i++) {
//   for (let j = i+1; j < numbers.length; j++) {
//    if (!duplicates.includes(numbers[i])) {
//     duplicates.push(numbers[i])
//    }
    
//   }
    
// }
// console.log(duplicates);


// var numbers = [1,2,3,4,4,-300000,2,-5,6,7,6,7,-9,-9999]
// var smallestnumber = [0]
// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] < smallestnumber) {
//     smallestnumber = numbers[i]
//   }
    
// }
// console.log(smallestnumber);


// var numbers = [3,4,6,7,946,,74,7,-456,-76,35,-88,-66,-44]
// var positive = []
// var negative = []
// for (var i = 0; i < numbers.length; i++) {
//    if (numbers[i] >= 0) {
//     positive.push(numbers[i])
//    }
//    else{
//     negative.push(numbers[i])
//    }
    
// }
// console.log("postive numbers",positive);
// console.log("negative numbers",negative);

// function powernumber(num) {

// return num*num;

    
// }
// var result = powernumber(100)
// powernumber(result);
// console.log(result);


// function powernumber(num) {
//     return num * num;
// }

// var result = powernumber(100);

// powernumber(result)
// console.log(result);


//   var matchFound = "no";  
//    for (var i = 0; i <= 4; i++);   
//      if (cityToCheck === cleanestCities[i])
//          {              matchFound = "yes";
//              alert("It's one of the cleanest cities"); }  
//                 if (matchFound === "no") 
//                     {     alert("It's not on the list");  }

// var cleanestCities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];

// var cityToCheck = prompt("Enter your city:");

// var matchFound = "no";

// for (var i = 0; i < cleanestCities.length; i++) {

//     if (cityToCheck === cleanestCities[i]) {
//         matchFound = "yes";
//         alert("It's one of the cleanest cities.");
//         break;
//     }

// }

// if (matchFound === "no") {
//     alert("It's not on the list.");
// }


// var cleanestCities = ["peshawar","waziristan","ladda","kanigurm","shawal"];

// var cityToCheck = prompt("enter yor city:");
// var matchFound = "no";
// for(var i = 0; i < cleanestCities.length; i++){
// if(cityToCheck === cleanestCities[i]){
//     matchFound = "yes";
//     alert("its one of the bright and codest place")
//     break;
// }


// }
// if (matchFound === "no") {
//     alert("its not on the list")
    
// }

var text = "Lorem ipsum dolor sit, amet second consectetur second adipisicing elit. Reiciendis a second quis provident, debit";


// for (var i = 0; i < text.length; i++) {
//     var statments = text.slice(i,i+6)
//      var previoustaxt = text.slice(0,i)
//     if (statments === "second") {
//         var nsxttext = text.slice(i+6)
//          text = previoustaxt + "2nd" + nsxttext;

//     }
// }
// console.log(text);


var text = "Lorem ipsum dolor sit, amet second consectetur second adipisicing  seocnd elit. Reiciendis a second quis provident, debit";
// console.log(text.replace(/second/g, "2nd"));

// console.log(text.replace(/second/g, "2rd"));

// console.log(text.replace(/second/g,"3rd"));


// var randomaaNumbers = Math.random();
// var convertintointeger = Math.ceil(randomaaNumbers*20)
// console.log(convertintointeger);

var fruits = ["banana", "mango", "peach", "mulberry", "pinegranate"];

var isfind = false;

var userfruit = prompt("Enter name of fruit".toLowerCase());

for (var i = 0; i < fruits.length; i++) {

    if (fruits[i] === userfruit) {
        isfind = true;
        break;
    }
}

if (isfind) {
    console.log("Yes, it's available.");
} else {
    console.log("No,it's not available.");
}