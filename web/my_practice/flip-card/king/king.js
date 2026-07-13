var card1 = document.getElementById("card1");
var card2 = document.getElementById("card2");
var card3 = document.getElementById("card3");


function flipcards() {

card1.classList.add("animate__animated")
card2.classList.add('animate__animated');
card3.classList.add('animate__animated');

var randomnumbers = Math.ceil(Math.random() * 3);

if(randomnumbers === 1){
    card1.src="../image/2602f66227982a0800b708a600a3cfa6.jpg";
     card2.src="../image/2602f66227982a0800b708a600a3cfa6.jpg";
      card3.src="../image/2602f66227982a0800b708a600a3cfa6.jpg";
}

if(randomnumbers === 2){
   card2.src="../image/26883b3321184617249f928ab9dc8122.jpg"
      card2.src="../image/26883b3321184617249f928ab9dc8122.jpg"
         card2.src="../image/26883b3321184617249f928ab9dc8122.jpg"
}
if(randomnumbers === 3){
   
card3.src="../image/4f1007f577a838a0a48a7afb8b53d23a.jpg"
card3.src="../image/4f1007f577a838a0a48a7afb8b53d23a.jpg"
card3.src="../image/4f1007f577a838a0a48a7afb8b53d23a.jpg"
}
}