import { createElement } from "../utils/helpers.js";

export default class Button {
  static create({ label, icon = "", variant = "primary", size = "normal", ariaLabel, onClick, pressed = false }) {
    const button = createElement("button", {
      className: `button button-${variant} button-${size}`,
      type: "button",
      ariaLabel: ariaLabel || label,
      attributes: { "aria-pressed": String(pressed) }
    });

    if (icon) button.appendChild(createElement("span", { className: "button-icon", text: icon, attributes: { "aria-hidden": "true" } }));
    button.appendChild(createElement("span", { text: label }));
    if (onClick) button.addEventListener("click", onClick);
    return button;
  }
}
