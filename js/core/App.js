import GameEngine from "./GameEngine.js";
import HomeScreen from "../screens/HomeScreen.js";
import GameScreen from "../screens/GameScreen.js";
import ParentScreen from "../screens/ParentScreen.js";
import ResultScreen from "../screens/ResultScreen.js";
import SpeechService from "../services/SpeechService.js";
import StatisticsService from "../services/StatisticsService.js";
import StorageService from "../services/StorageService.js";
import ValidationService from "../services/ValidationService.js";
import WordRepository from "../services/WordRepository.js";
import { clearElement } from "../utils/helpers.js";

class App {
  constructor(root) {
    this.root = root;
    this.storageService = new StorageService();
    this.statisticsService = new StatisticsService(this.storageService);
    this.speechService = new SpeechService();
    this.gameEngine = new GameEngine({
      wordRepository: new WordRepository(),
      validationService: new ValidationService(),
      statisticsService: this.statisticsService
    });
    this.lastResult = null;
  }

  init() {
    this.showHome();
  }

  render(screen) {
    this.speechService.stop();
    clearElement(this.root);
    this.root.appendChild(screen.render());
    this.root.focus();
  }

  showHome() {
    this.render(
      new HomeScreen({
        statistics: this.statisticsService.getStatistics(),
        onStart: (settings) => this.startGame(settings),
        onParents: () => this.showParents()
      })
    );
  }

  startGame(settings) {
    const session = this.gameEngine.start(settings);
    this.showGame(session);
  }

  showGame(session) {
    this.render(
      new GameScreen({
        session,
        speechService: this.speechService,
        onSubmit: (value) => {
          this.gameEngine.answerCurrentWord(value);
          if (!session.isComplete) this.showGame(session);
        },
        onFinish: () => {
          this.lastResult = this.gameEngine.finish();
          this.showResult();
        }
      })
    );
  }

  showResult() {
    this.render(
      new ResultScreen({
        result: this.lastResult,
        onRestart: () => this.showHome(),
        onParents: () => this.showParents()
      })
    );
  }

  showParents() {
    this.render(
      new ParentScreen({
        summary: this.statisticsService.getParentSummary(),
        onBack: () => (this.lastResult ? this.showResult() : this.showHome())
      })
    );
  }
}

const app = new App(document.querySelector("#app"));
app.init();
