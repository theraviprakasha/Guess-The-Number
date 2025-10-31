const num = Math.floor(Math.random() * 100) + 1;
alert("🎯 Guess the Number!\n\nI'm thinking of a number between 1 and 100.\nAfter each guess, I'll tell you if it's higher or lower.\nTry to find it in the fewest guesses possible. Good luck!");
let tries = 1, guess = +prompt("Your guess:");

while (guess !== num) {
  guess = +prompt(guess > num ? "Lower! Guess again:" : "Higher! Guess again:");
  tries++;
}

alert(`🎉 Correct! The number was ${num}.\nYou guessed it in ${tries} tries.`);