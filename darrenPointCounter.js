// Author: Darren Nathanael
const redScore = document.querySelector('#redScore');
const blueScore = document.querySelector('#blueScore');

const CORRECT_POINTS = 100;
const SPEED_BONUS = 5;

export function calculatePoints(correct, timeLeft) {
  if (!correct) {
    return 0;
  }
  return CORRECT_POINTS + timeLeft * SPEED_BONUS;
}

export function showScores(redTeam, blueTeam) {
  redScore.textContent = redTeam.getScore();
  blueScore.textContent = blueTeam.getScore();
}
