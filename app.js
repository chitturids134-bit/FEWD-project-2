// Initial players
let players = [
  { name: "Virat Kohli", score: 90 },
  { name: "Rohit Sharma", score: 75 },
  { name: "Jasprit Bumrah", score: 40 }
];

// Function to add or update score
function addOrUpdateScore() {
  const name = document.getElementById("playerName").value.trim();
  const score = parseInt(document.getElementById("playerScore").value);

  if (name === "" || isNaN(score)) {
    alert("Please enter valid player name and score");
    return;
  }

  // Check if player exists
  let player = players.find(p => p.name.toLowerCase() === name.toLowerCase());
  if (player) {
    player.score = score; // Update
  } else {
    players.push({ name: name, score: score }); // Add new
  }

  renderPlayers();
  showTopScorer();
  document.getElementById("playerName").value = "";
  document.getElementById("playerScore").value = "";
}

// Render player list
function renderPlayers() {
  const scoreboard = document.getElementById("scoreboard");
  scoreboard.innerHTML = "";
  players.forEach(p => {
    let div = document.createElement("div");
    div.textContent = ${p.name}: ${p.score} runs;
    scoreboard.appendChild(div);
  });
}

// Show top scorer
function showTopScorer() {
  if (players.length === 0) return;
  let top = players.reduce((max, p) => (p.score > max.score ? p : max));
  document.getElementById("topScorer").innerHTML =
    <div class="top">Top Scorer: ${top.name}</div>;
}

// Initial render
renderPlayers();
showTopScorer();