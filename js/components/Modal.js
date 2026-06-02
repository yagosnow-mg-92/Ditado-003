import Button from "./Button.js";
import { createElement } from "../utils/helpers.js";

export default class Modal {
  static create({ title, message, onClose }) {
    const close = Button.create({ label: "Entendi", icon: "✓", onClick: onClose });
    return createElement("div", {
      className: "modal-backdrop",
      role: "dialog",
      attributes: { "aria-modal": "true" },
      children: [
        createElement("div", {
          className: "modal",
          children: [
            createElement("h2", { text: title }),
            createElement("p", { text: message }),
            close
          ]
        })
      ]
    });
  }
}
