let teams = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generateTeams() {
  const playersInput = document.getElementById("players").value.trim();
  const teamSize = parseInt(document.getElementById("teamSize").value);

  const players = shuffle(playersInput.split(/\n+/).map(p => p.trim()).filter(p => p));

  teams = [];
  for (let i = 0; i < players.length; i += teamSize) {
    teams.push(players.slice(i, i + teamSize));
  }

  const teamsDiv = document.getElementById("teams");
  teamsDiv.innerHTML = teams.length > 0
    ? teams.map((team, i) => `<div>Team ${i + 1}: ${team.join(", ")}</div>`).join("")
    : "<p>Belum ada tim.</p>";

  document.getElementById("bracket").innerHTML = ""; // reset bracket
}

function generateBracket() {
  const bracketDiv = document.getElementById("bracket");
  const courtCount = parseInt(document.getElementById("courtCount").value);

  if (teams.length === 0) {
    bracketDiv.innerHTML = "<p>Buat tim dulu ya!</p>";
    return;
  }

  const matches = [];
  const totalPlayingTeams = courtCount * 2;
  const playingTeams = teams.slice(0, totalPlayingTeams);
  const byeTeams = teams.slice(totalPlayingTeams);

  for (let i = 0; i < playingTeams.length; i += 2) {
    const t1 = playingTeams[i] ? `Team ${i + 1}` : "BYE";
    const t2 = playingTeams[i + 1] ? `Team ${i + 2}` : "BYE";
    matches.push(`<div class='match'><strong>Lapangan ${(i / 2) + 1}:</strong> ${t1} vs ${t2}</div>`);
  }

  if (byeTeams.length > 0) {
    matches.push("<h3>Tim Bye (lanjut ke ronde 2)</h3>");
    byeTeams.forEach((team, i) => {
      matches.push(`<div class='bye'>Team ${totalPlayingTeams + i + 1}: ${team.join(", ")}</div>`);
    });
  }

  bracketDiv.innerHTML = matches.join("");
}
