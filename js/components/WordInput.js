import { createElement } from "../utils/helpers.js";

export default class WordInput {
  static create({ onSubmit }) {
    const input = createElement("input", {
      className: "word-input",
      type: "text",
      id: "word-answer",
      ariaLabel: "Digite a palavra que você ouviu",
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        spellcheck: "false",
        inputmode: "text",
        maxlength: "48"
      }
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") onSubmit(input.value);
    });

    return input;
  }
}
