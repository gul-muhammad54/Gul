var card1 = document.getElementById('card1')
var card2 = document.getElementById('card2')
var card3 = document.getElementById('card3');



function flipCards() {
    dice1.classList.add("animate__flip")
    dice2.classList.add("animate__flip")
    dice3.classList.add("animate__flip");
    var randomNumber = Math.ceil(Math.random() * 3);
    if (randomNumber === 1) {
        dice.src = "images/a.png"
        dice.src = "images/a.png"
        dice.src = "images/a.png"
    } else if (randomNumber === 2) {
        dice.src = "images/king.jfif"
        dice.src = "images/king.jfif"
        dice.src = "images/king.jfif"
    } else if (randomNumber === 3) {
        dice.src = "images/joker.jfif"
        dice.src = "images/joker.jfif"
        dice.src = "images/joker.jfif"
    }
}