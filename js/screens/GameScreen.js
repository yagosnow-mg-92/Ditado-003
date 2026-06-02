import Button from "../components/Button.js";
import ProgressBar from "../components/ProgressBar.js";
import WordInput from "../components/WordInput.js";
import { VOICE_SPEEDS } from "../utils/constants.js";
import { createElement } from "../utils/helpers.js";

export default class GameScreen {
  constructor({ session, speechService, onSubmit, onFinish }) {
    this.session = session;
    this.speechService = speechService;
    this.onSubmit = onSubmit;
    this.onFinish = onFinish;
    this.input = null;
  }

  render() {
    const word = this.session.currentWord;
    const current = this.session.currentIndex + 1;
    const total = this.session.totalWords;
    const rate = VOICE_SPEEDS.find((speed) => speed.value === this.session.settings.speed)?.rate || 0.95;

    const speakWord = () => this.speechService.speak(word.text, rate);
    const speakSentence = () => this.speechService.speak(word.sentence, Math.max(0.68, rate - 0.05));

    this.input = WordInput.create({
      onSubmit: (value) => this.submit(value)
    });

    window.setTimeout(() => {
      speakWord();
      this.input.focus();
    }, 300);

    return createElement("div", {
      className: "screen game-screen",
      children: [
        createElement("header", {
          className: "game-top",
          children: [
            createElement("p", { className: "word-counter", text: `Palavra ${current} de ${total}` }),
            ProgressBar.create(current - 1, total)
          ]
        }),
        createElement("section", {
          className: "dictation-panel",
          children: [
            createElement("div", { className: "listen-orb", text: "🔊", attributes: { "aria-hidden": "true" } }),
            createElement("h1", { text: "Ouça e escreva" }),
            createElement("div", {
              className: "audio-actions",
              children: [
                Button.create({ label: "Ouvir Novamente", icon: "🔊", variant: "secondary", onClick: speakWord }),
                Button.create({ label: "Ouvir em uma frase", icon: "💬", variant: "secondary", onClick: speakSentence })
              ]
            }),
            createElement("label", { className: "input-label", text: "Sua resposta", attributes: { for: "word-answer" } }),
            this.input,
            Button.create({ label: "Confirmar", icon: "✓", size: "large", onClick: () => this.submit(this.input.value) })
          ]
        })
      ]
    });
  }

  submit(value) {
    if (!value.trim()) {
      this.input.focus();
      this.input.classList.add("shake");
      window.setTimeout(() => this.input.classList.remove("shake"), 350);
      return;
    }

    this.onSubmit(value);
    if (this.session.isComplete) {
      this.onFinish();
    }
  }
}
