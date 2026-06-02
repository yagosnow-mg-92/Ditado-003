export default class GameSession {
  constructor(settings, words) {
    this.id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    this.settings = settings;
    this.words = words;
    this.answers = [];
    this.startedAt = new Date().toISOString();
    this.finishedAt = null;
    this.currentIndex = 0;
  }

  get currentWord() {
    return this.words[this.currentIndex] || null;
  }

  get totalWords() {
    return this.words.length;
  }

  get isComplete() {
    return this.currentIndex >= this.words.length;
  }

  addAnswer(answer) {
    this.answers.push(answer);
    this.currentIndex += 1;
    if (this.isComplete) this.finishedAt = new Date().toISOString();
  }
}
