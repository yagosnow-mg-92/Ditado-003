export default class Statistics {
  constructor({ bestScore = 0, totalGames = 0, averageScore = 0 } = {}) {
    this.bestScore = bestScore;
    this.totalGames = totalGames;
    this.averageScore = averageScore;
  }
}
