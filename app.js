let mode = '';
let players = [];

function setMode(selectedMode) {
  mode = selectedMode;
  players = [];
  document.getElementById('menu').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');

  const titles = {
    americana: 'Americana',
    parejas: 'Americana por parejas',
    flexible: 'Americana flexible',
    rey: 'Rey de la pista'
  };

  document.getElementById('modeTitle').innerText = titles[mode];
  renderPlayers();
}

function addPlayer() {
  const input = document.getElementById('nameInput');
  if (input.value.trim() === '') return;

  players.push({ name: input.value, points: 0 });
  input.value = '';
  renderPlayers();
}

function renderPlayers() {
  const list = document.getElementById('players');
  list.innerHTML = '';

  players.forEach((p, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${p.name}</strong><br>
      Puntos: ${p.points}<br><br>
      <button onclick="addPoint(${i})">+1 punto</button>
    `;
    list.appendChild(li);
  });
}

function addPoint(index) {
  players[index].points++;
  renderPlayers();
}

function showWinner() {
  if (players.length === 0) return;

  let winner = players[0];
  players.forEach(p => {
    if (p.points > winner.points) winner = p;
  });

  document.getElementById('winner').innerText =
    `🏆 Ganador: ${winner.name} (${winner.points} puntos)`;
}

function resetGame() {
  location.reload();
}
