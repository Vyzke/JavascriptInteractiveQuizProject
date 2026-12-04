// Author: Darren Nathanael
import { calculatePoints, showScores } from './darrenPointCounter.js';

const questionScreen = document.querySelector('#questionScreen');
const turnLabel = document.querySelector('#turnLabel');
const questionNumber = document.querySelector('#questionNumber');
const questionText = document.querySelector('#questionText');
const answers = document.querySelector('#answers');
const questionMessage = document.querySelector('#questionMessage');
const timerBar = document.querySelector('#timerBar');
const timerNumber = document.querySelector('#timerNumber');

const READ_TIME = 5;
const QUESTION_TIME = 20;
const colours = ['red', 'blue', 'yellow', 'green'];

let quizQuestions = [];
let teams = [];
let currentIndex = 0;
let secondsLeft = 0;
let canAnswer = false;
let finishQuiz;

export function pickRandomQuestions(allQuestions, amount) {
  const pool = [...allQuestions];
  const picked = [];

  for (let i = 0; i < amount && pool.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(randomIndex, 1)[0]);
  }
  return picked;
}

function getCurrentTeam() {
  return teams[currentIndex % teams.length];
}

function showQuestion() {
  const current = quizQuestions[currentIndex];
  const team = getCurrentTeam();

  canAnswer = false;
  turnLabel.textContent = `${team.name}'s turn`;
  turnLabel.className = team.getColour();
  questionNumber.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
  questionText.textContent = current.question;
  questionMessage.textContent = '';
  answers.innerHTML = '';

  const countdown = document.createElement('p');
  countdown.id = 'readCountdown';
  answers.append(countdown);

  timerNumber.textContent = QUESTION_TIME;
  timerBar.style.width = '100%';
  runReadTime(READ_TIME, currentIndex);
}

function runReadTime(timeLeft, questionIndex) {
  if (questionIndex !== currentIndex) {
    return;
  }

  if (timeLeft === 0) {
    showAnswers();
    return;
  }
  document.querySelector('#readCountdown').textContent = timeLeft;
  setTimeout(() => runReadTime(timeLeft - 1, questionIndex), 1000);
}

function showAnswers() {
  answers.innerHTML = '';
  quizQuestions[currentIndex].choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.classList.add('answer', colours[index]);
    button.textContent = choice;
    answers.append(button);
  });

  canAnswer = true;
  runTimer(QUESTION_TIME, currentIndex);
}

function runTimer(timeLeft, questionIndex) {
  if (!canAnswer || questionIndex !== currentIndex) {
    return;
  }

  secondsLeft = timeLeft;
  timerNumber.textContent = timeLeft;
  timerBar.style.width = `${(timeLeft / QUESTION_TIME) * 100}%`;

  if (timeLeft === 0) {
    checkAnswer(null);
    return;
  }
  setTimeout(() => runTimer(timeLeft - 1, questionIndex), 1000);
}

function checkAnswer(choice) {
  const current = quizQuestions[currentIndex];
  const team = getCurrentTeam();
  const correct = choice === current.answer;
  const points = calculatePoints(correct, secondsLeft);

  canAnswer = false;
  team.addResult(correct, points);
  showScores(teams[0], teams[1]);

  const buttons = document.querySelectorAll('.answer');
  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === current.answer) {
      button.classList.add('correct');
    } else if (button.textContent === choice) {
      button.classList.add('wrong');
    }
  });

  if (correct) {
    questionMessage.textContent = `Correct! +${points} points for ${team.name}`;
  } else if (choice === null) {
    questionMessage.textContent = `Time's up! The answer was: ${current.answer}`;
  } else {
    questionMessage.textContent = `Wrong! The answer was: ${current.answer}`;
  }

  setTimeout(nextQuestion, 2500);
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < quizQuestions.length) {
    showQuestion();
  } else {
    questionScreen.classList.add('hidden');
    finishQuiz();
  }
}

answers.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON' && canAnswer) {
    checkAnswer(event.target.textContent);
  }
});

export function startQuiz(selectedQuestions, playingTeams, onFinish) {
  quizQuestions = selectedQuestions;
  teams = playingTeams;
  currentIndex = 0;
  finishQuiz = onFinish;
  showScores(teams[0], teams[1]);
  questionScreen.classList.remove('hidden');
  showQuestion();
}
