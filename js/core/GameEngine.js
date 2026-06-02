import GameSession from "../models/GameSession.js";

export default class GameEngine {
  constructor({ wordRepository, validationService, statisticsService }) {
    this.wordRepository = wordRepository;
    this.validationService = validationService;
    this.statisticsService = statisticsService;
    this.session = null;
  }

  start(settings) {
    const words = this.wordRepository.getBySettings(settings);
    this.session = new GameSession(settings, words);
    return this.session;
  }

  answerCurrentWord(typedValue) {
    if (!this.session || !this.session.currentWord) return null;
    const answer = this.validationService.buildAnswer(this.session.currentWord, typedValue);
    this.session.addAnswer(answer);
    return answer;
  }

  finish() {
    if (!this.session) return null;
    return this.statisticsService.saveSession(this.session);
  }
}
