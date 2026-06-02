import { createElement } from "../utils/helpers.js";

const KEY_ROWS = [
  ["q", "w", "e", "r", "t"],
  ["y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g"],
  ["h", "j", "k", "l", "ç"],
  ["z", "x", "c", "v"],
  ["b", "n", "m"],
  ["á", "é", "í", "ó", "ú"],
  ["â", "ê", "ô", "ã", "õ"]
];

export default class MobileKeyboard {
  static create() {
    return createElement("div", {
      className: "mobile-keyboard",
      role: "group",
      attributes: { "aria-label": "Teclado sem corretor" },
      children: [
        ...KEY_ROWS.map((row) =>
          createElement("div", {
            className: `keyboard-row keyboard-row-${row.length}`,
            children: row.map((key) =>
              createElement("button", {
                className: "keyboard-key",
                type: "button",
                text: key,
                ariaLabel: `Letra ${key}`,
                attributes: { "data-key": key }
              })
            )
          })
        ),
        createElement("div", {
          className: "keyboard-row keyboard-tools",
          children: [
            createElement("button", {
              className: "keyboard-key keyboard-action",
              type: "button",
              text: "⌫",
              ariaLabel: "Apagar última letra"
            }),
            createElement("button", {
              className: "keyboard-key keyboard-action",
              type: "button",
              text: "Limpar",
              ariaLabel: "Limpar resposta"
            })
          ]
        })
      ]
    });
  }

  static bind(keyboard, handlers) {
    keyboard.querySelectorAll("[data-key]").forEach((button) => {
      button.addEventListener("click", () => handlers.onKey(button.dataset.key));
    });

    const actions = keyboard.querySelectorAll(".keyboard-action");
    actions[0].addEventListener("click", handlers.onBackspace);
    actions[1].addEventListener("click", handlers.onClear);
  }
}
