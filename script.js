
// NEXUS GAMING - LEGENDKING883

console.log("NEXUS GAMING loaded successfully!");

const games = document.querySelectorAll(".game");

// Add interactive effects to game cards
games.forEach(function(game) {
    game.addEventListener("click", function() {
        const gameName = game.querySelector("h3").textContent;
        alert("Welcome to " + gameName + "!");
    });
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to NEXUS GAMING!");
});
