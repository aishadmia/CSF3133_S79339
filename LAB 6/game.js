// ========================================
// GAME VARIABLES
// ========================================

// Store the game state, scores and round results.
let started = false;

let wins = 0;
let losses = 0;
let draws = 0;

let results = [];


// ========================================
// START GAME
// ========================================

// Validate the player name and record the starting time.
function startGame() {

    const name = document.getElementById("playerName").value.trim();

    // Validate empty name.
    if (name === "") {

        alert("Please enter your name.");

        return;
    }

    // Clear previous game data.
    resetGame();

    // Allow the player to start playing.
    started = true;

    // Escape user input before inserting it with innerHTML.
    const safeName = name
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Display welcome message.
    document.getElementById("welcome").innerHTML =
        "Welcome, " + safeName + "!";

    // Display game starting date and time.
    document.getElementById("startTime").innerHTML =
        "Started on: " + new Date().toLocaleString();

}


// ========================================
// COMPUTER RANDOM CHOICE
// ========================================

// Select one of the three computer choices randomly.
function getComputerChoice() {

    const choices = ["rock", "paper", "scissors"];

    return choices[Math.floor(Math.random() * 3)];

}


// ========================================
// PLAY ROUND
// ========================================

// Determine the round result and update the game interface.
function playRound(playerChoice) {

    // Prevent playing before starting the game.
    if (!started) {

        alert("Click Start Game first.");

        return;
    }

    // Generate the computer's choice.
    const computerChoice = getComputerChoice();

    let result;
    let color;

    // Check whether both choices are the same.
    if (playerChoice === computerChoice) {

        result = "Draw";
        color = "grey";

        draws++;

    }

    // Check all possible winning combinations.
    else if (

        (playerChoice === "rock" &&
         computerChoice === "scissors")

        ||

        (playerChoice === "scissors" &&
         computerChoice === "paper")

        ||

        (playerChoice === "paper" &&
         computerChoice === "rock")

    ) {

        result = "Win";
        color = "green";

        wins++;

    }

    // All remaining combinations are losses.
    else {

        result = "Lose";
        color = "red";

        losses++;

    }


    // ====================================
    // UPDATE GAME IMAGES
    // ====================================

    document.getElementById("playerImg").src =
        playerChoice + ".png";

    document.getElementById("computerImg").src =
        computerChoice + ".png";


    // Update image alternative text.
    document.getElementById("playerImg").alt =
        "Player chose " + playerChoice;

    document.getElementById("computerImg").alt =
        "Computer chose " + computerChoice;


    // ====================================
    // UPDATE CHOICE LABELS
    // ====================================

    document.getElementById("playerChoice").innerHTML =
        playerChoice;

    document.getElementById("computerChoice").innerHTML =
        computerChoice;


    // ====================================
    // UPDATE RESULT AND RESULT COLOUR
    // ====================================

    document.getElementById("result").innerHTML =
        result;

    document.getElementById("result").style.color =
        color;


    // ====================================
    // UPDATE SCOREBOARD
    // ====================================

    updateScore();


    // ====================================
    // STORE ROUND RESULT
    // ====================================

    results.push(result);


    // ====================================
    // UPDATE HISTORY TABLE
    // ====================================

    document.getElementById("historyBody").innerHTML += `

        <tr>

            <td>${results.length}</td>

            <td>${playerChoice}</td>

            <td>${computerChoice}</td>

            <td style="color:${color}">
                ${result}
            </td>

        </tr>

    `;


    // Clear the previous summary after a new round.
    document.getElementById("summary").innerHTML = "";

}


// ========================================
// UPDATE SCOREBOARD
// ========================================

// Display the current scores.
function updateScore() {

    document.getElementById("wins").innerHTML =
        wins;

    document.getElementById("losses").innerHTML =
        losses;

    document.getElementById("draws").innerHTML =
        draws;

}


// ========================================
// SHOW GAME SUMMARY
// ========================================

// Count wins using a for loop and calculate the percentage.
function showSummary() {

    let winCount = 0;

    // Loop through the results array.
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {

            winCount++;

        }

    }

    // Calculate the rounded winning percentage.
    const percentage = results.length === 0
        ? 0
        : Math.round(winCount / results.length * 100);

    // Display the summary.
    document.getElementById("summary").innerHTML =
        `You played ${results.length} rounds and won ${percentage}%`;

}


// ========================================
// RESET GAME
// ========================================

// Clear all game data and return to the initial state.
function resetGame() {

    // Reset game state.
    started = false;

    // Reset all scores.
    wins = 0;
    losses = 0;
    draws = 0;

    // Empty the results array.
    results = [];

    // Update the scoreboard.
    updateScore();

    // Clear game history and messages.
    for (const id of [
        "historyBody",
        "result",
        "summary",
        "welcome",
        "startTime"
    ]) {

        document.getElementById(id).innerHTML = "";

    }

    // Reset the result colour.
    document.getElementById("result").style.color = "";

    // Reset player and computer images.
    document.getElementById("playerImg").src =
        "rock.png";

    document.getElementById("computerImg").src =
        "rock.png";

    // Reset image alternative text.
    document.getElementById("playerImg").alt =
        "Player choice";

    document.getElementById("computerImg").alt =
        "Computer choice";

    // Reset player and computer choice labels.
    document.getElementById("playerChoice").innerHTML =
        "Ready";

    document.getElementById("computerChoice").innerHTML =
        "Ready";

}