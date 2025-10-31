//Player 1
const rand1 = Math.floor(Math.random() * 100 + 1)

alert("Player 1, Get Ready!")
let guess1 = parseInt(prompt("Guess the number between 1-100"));
let tries1 = 1;

while (guess1 !== rand1) {
    tries1++
    if (guess1 > rand1) {
        guess1 = parseInt(prompt("Lower, Guess again:"));
    }
    else if (guess1 < rand1) {
        guess1 = parseInt(prompt("Higher, Guess again:"));
    }
}
alert(`You guessed right! The number is: ${rand1}. Numer of tries: ${tries1}`);

//Player 2
const rand2 = Math.floor(Math.random() * 100 + 1)

alert("Player 2, Get Ready!")
let guess2 = parseInt(prompt("Guess the number between 1-100"));
let tries2 = 1;

while (guess2 !== rand2) {
    tries2++
    if (guess2 > rand2) {
        guess2 = parseInt(prompt("Lower, Guess again:"));
    }
    else if (guess2 < rand2) {
        guess2 = parseInt(prompt("Higher, Guess again:"));
    }
}
alert(`You guessed right! The number is: ${rand2}. Numer of tries: ${tries2}`);
alert(`Player 1 - Number of tries: ${tries1}. \nPlayer 2 - Number of tries: ${tries2}.`)

if(tries1>tries2){
    alert("Player 2 won!")
}
else if(tries2>tries1){
    alert("Playe 1 won!")
}
else{
    alert("Match tied.")
}