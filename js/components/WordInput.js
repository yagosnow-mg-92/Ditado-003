import { createElement } from "../utils/helpers.js";

export default class WordInput {
  static create({ onSubmit, readonly = false }) {
    const input = createElement("input", {
      className: "word-input",
      type: "text",
      id: "word-answer",
      ariaLabel: "Digite a palavra que você ouviu",
      attributes: {
        autocomplete: "new-password",
        autocorrect: "off",
        autocapitalize: "none",
        spellcheck: "false",
        inputmode: readonly ? "none" : "text",
        maxlength: "48"
      }
    });

    input.readOnly = readonly;

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") onSubmit(input.value);
    });

    return input;
  }
}
