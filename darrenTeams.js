// Author: Darren Nathanael
export class Team {
  constructor(name, players) {
    this.name = name;
    this.players = players;
    this.results = [];
  }

  addResult(correct, points) {
    this.results.push({ correct, points });
  }

  getScore() {
    return this.results.reduce((total, result) => total + result.points, 0);
  }

  getCorrectCount() {
    return this.results.filter((result) => result.correct).length;
  }

  getColour() {
    return 'grey';
  }
}

export class RedTeam extends Team {
  constructor(players) {
    super('Team Red', players);
  }

  getColour() {
    return 'red';
  }
}

export class BlueTeam extends Team {
  constructor(players) {
    super('Team Blue', players);
  }

  getColour() {
    return 'blue';
  }
}
