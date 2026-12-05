# JavascriptInteractiveQuizProject

Coding Legends Trivia: a same-screen team trivia game for CPAN 113. Players enter their names, get split into Team Red and Team Blue, and take turns answering 8 random JavaScript questions. Each question has a 5 second countdown to read it, then the answers appear with 20 seconds to answer, and the whole team can help. Faster correct answers earn more points.

## How to run

1. Open the project folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

The game uses JavaScript modules, so it has to be opened with Live Server. Double-clicking `index.html` will not work.

## API

The API used by our program is Quoterism, it allows us to get a multitude of random motivational quotes.

## Scoring

- Correct answer: 100 points, plus 5 points for every second left on the timer.
- Wrong answer or time up: 0 points.
- The team with the most points after 8 questions wins. Equal points is a tie.

## Files and authors

| File | Author | What it does |
|---|---|---|
| `index.html`, `style.css` | Darren | Page layout and visuals |
| `main.js` | Darren | Connects all the modules |
| `markApi.js` | Mark | Gets the motivational quote from API |
| `markGroupDivision.js` | Mark | Splits the players into two random teams |
| `darrenStartScreen.js` | Darren | Name entry and Start button |
| `darrenTeamScreen.js` | Darren | Team display and countdown |
| `darrenTeams.js` | Darren | `Team`, `RedTeam` and `BlueTeam` classes |
| `darrenQuestionScreen.js` | Darren | Questions, timer, turns and answer checking |
| `darrenPointCounter.js` | Darren | Point calculation and score display |
| `darrenResultScreen.js` | Darren | Winner, results table and saved win record |
| `jefferyQuestions.js` | Jeffery, Darren | The 30 quiz questions |

## Ownership changes from the proposal

| Task | Planned owner | Done by |
|---|---|---|
| Developing the questions | Jeffery | Jeffery (topics), Darren (multiple-choice format and extra questions) |
| Decision logic system | Jeffery | Darren |
| Coding the question system | Mantej | Darren |
| Win / lose conditions | Mantej | Darren |
