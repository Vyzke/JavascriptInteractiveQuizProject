// Author: Darren Nathanael (uses Mark Onyshchenko's groupDivision)
import { groupDivision } from './markGroupDivision.js';
import { questions } from './jefferyQuestions.js';
import { RedTeam, BlueTeam } from './darrenTeams.js';
import { setUpStartScreen } from './darrenStartScreen.js';
import { showTeams } from './darrenTeamScreen.js';
import { pickRandomQuestions, startQuiz } from './darrenQuestionScreen.js';
import { showResults, setUpResultScreen } from './darrenResultScreen.js';

const QUESTIONS_PER_GAME = 8;

const startScreen = document.querySelector('#startScreen');

function startGame(players) {
  const groups = groupDivision(players);
  const redTeam = new RedTeam(groups[0]);
  const blueTeam = new BlueTeam(groups[1]);
  const gameQuestions = pickRandomQuestions(questions, QUESTIONS_PER_GAME);

  showTeams(redTeam.players, blueTeam.players, () => {
    startQuiz(gameQuestions, [redTeam, blueTeam], () => {
      showResults(redTeam, blueTeam);
    });
  });
}

setUpStartScreen(startGame);
setUpResultScreen(() => {
  startScreen.classList.remove('hidden');
});
