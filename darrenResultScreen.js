// Author: Darren Nathanael
const endScreen = document.querySelector('#endScreen');
const winnerText = document.querySelector('#winnerText');
const resultBody = document.querySelector('#resultBody');
const winRecord = document.querySelector('#winRecord');
const playAgainButton = document.querySelector('#playAgainButton');

const STORAGE_KEY = 'triviaWinRecord';

function addRow(tableBody, values) {
  const row = document.createElement('tr');
  values.forEach((value) => {
    const cell = document.createElement('td');
    cell.textContent = value;
    row.append(cell);
  });
  tableBody.append(row);
}

function getWinner(redTeam, blueTeam) {
  if (redTeam.getScore() > blueTeam.getScore()) {
    return redTeam;
  } else if (blueTeam.getScore() > redTeam.getScore()) {
    return blueTeam;
  }
  return null;
}

function showWinner(winner) {
  if (winner === null) {
    winnerText.textContent = "It's a tie!";
    winnerText.className = '';
  } else {
    winnerText.textContent = `${winner.name} wins!`;
    winnerText.className = winner.getColour();
  }
}

function showGameResults(teams) {
  const ranked = [...teams].sort((a, b) => b.getScore() - a.getScore());

  resultBody.innerHTML = '';
  ranked.forEach((team) => {
    addRow(resultBody, [
      team.name,
      team.players.join(', '),
      `${team.getCorrectCount()} of ${team.results.length}`,
      team.getScore()
    ]);
  });
}

function loadWinRecord() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { red: 0, blue: 0, ties: 0 };
  } catch (error) {
    return { red: 0, blue: 0, ties: 0 };
  }
}

function updateWinRecord(winner) {
  const record = loadWinRecord();

  if (winner === null) {
    record.ties++;
  } else {
    record[winner.getColour()]++;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  winRecord.textContent = `Wins so far: Team Red ${record.red}, Team Blue ${record.blue}, Ties ${record.ties}`;
}

export function showResults(redTeam, blueTeam) {
  const winner = getWinner(redTeam, blueTeam);

  showWinner(winner);
  showGameResults([redTeam, blueTeam]);
  updateWinRecord(winner);
  endScreen.classList.remove('hidden');
}

export function setUpResultScreen(onPlayAgain) {
  playAgainButton.addEventListener('click', () => {
    endScreen.classList.add('hidden');
    onPlayAgain();
  });
}
