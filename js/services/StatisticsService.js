import Statistics from "../models/Statistics.js";
import { STORAGE_KEYS } from "../utils/constants.js";
import { groupCount, percent } from "../utils/helpers.js";

export default class StatisticsService {
  constructor(storageService) {
    this.storage = storageService;
  }

  getHistory() {
    return this.storage.get(STORAGE_KEYS.history, []);
  }

  getStatistics() {
    const history = this.getHistory();
    if (!history.length) return new Statistics();
    const bestScore = Math.max(...history.map((game) => game.percent));
    const totalGames = history.length;
    const averageScore = Math.round(history.reduce((sum, game) => sum + game.percent, 0) / totalGames);
    return new Statistics({ bestScore, totalGames, averageScore });
  }

  saveSession(session) {
    const correctAnswers = session.answers.filter((answer) => answer.isCorrect).length;
    const errors = session.answers.filter((answer) => !answer.isCorrect);
    const result = {
      id: session.id,
      date: new Date().toISOString(),
      settings: session.settings,
      total: session.answers.length,
      correct: correctAnswers,
      percent: percent(correctAnswers, session.answers.length),
      errors,
      categoryErrors: groupCount(errors, (answer) => answer.category),
      difficultWords: errors.map((answer) => answer.word)
    };

    const history = [result, ...this.getHistory()].slice(0, 30);
    this.storage.set(STORAGE_KEYS.history, history);
    this.storage.set(STORAGE_KEYS.statistics, this.getStatistics());
    return result;
  }

  getParentSummary() {
    const history = this.getHistory();
    const stats = this.getStatistics();
    const allErrors = history.flatMap((game) => game.errors || []);
    return {
      history,
      stats,
      wordErrors: groupCount(allErrors, (answer) => answer.word),
      categoryErrors: groupCount(allErrors, (answer) => answer.category)
    };
  }
}
