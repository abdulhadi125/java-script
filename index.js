function getComputerChoice() {
    const choices = ['S', 'W', 'G'];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

let play = confirm("Do you want to play Snake Water Gun?");

if (play) {
    let userChoice = prompt("Enter S for Snake, W for Water, or G for Gun:");
    userChoice = userChoice.toUpperCase();

    let computerChoice = getComputerChoice();
    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a draw.";
    } else if (
        (userChoice === 'S' && computerChoice === 'W') ||
        (userChoice === 'W' && computerChoice === 'G') ||
        (userChoice === 'G' && computerChoice === 'S')
    ) {
        result = "You win!";
    } else {
        result = "You lose!";
    }

    alert(
        "Your choice: " + userChoice +
        "\nComputer chose: " + computerChoice +
        "\n" + result
    );
} else {
    alert("Maybe next time!");
}
