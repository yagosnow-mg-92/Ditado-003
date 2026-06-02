import { createElement } from "../utils/helpers.js";

export default class ResultCard {
  static createError(answer) {
    return createElement("article", {
      className: "error-card",
      children: [
        createElement("div", {
          className: "error-field",
          children: [
            createElement("span", { className: "error-label", text: "Você escreveu" }),
            this.createLetters(answer.comparison.typedParts)
          ]
        }),
        createElement("div", {
          className: "error-field",
          children: [
            createElement("span", { className: "error-label", text: "Correto" }),
            this.createLetters(answer.comparison.expectedParts)
          ]
        })
      ]
    });
  }

  static createLetters(parts) {
    return createElement("div", {
      className: "letter-row",
      children: parts.map((part) =>
        createElement("span", {
          className: `letter-mark ${part.state}`,
          text: part.char
        })
      )
    });
  }
}
