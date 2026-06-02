export default class SpeechService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voice = null;
    this.loadVoice();
    if (this.synth) {
      this.synth.addEventListener("voiceschanged", () => this.loadVoice());
    }
  }

  loadVoice() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    this.voice =
      voices.find((voice) => voice.lang.toLocaleLowerCase().startsWith("pt-br")) ||
      voices.find((voice) => voice.lang.toLocaleLowerCase().startsWith("pt")) ||
      null;
  }

  speak(text, rate = 0.95) {
    if (!this.synth || !text) return;
    this.synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = rate;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    if (this.voice) utterance.voice = this.voice;
    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) this.synth.cancel();
  }
}
