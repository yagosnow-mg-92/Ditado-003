import { createElement } from "../utils/helpers.js";

export default class Card {
  static create({ className = "", title, icon, children = [] }) {
    const content = [];
    if (title || icon) {
      content.push(
        createElement("div", {
          className: "card-title",
          children: [
            icon ? createElement("span", { className: "card-icon", text: icon, attributes: { "aria-hidden": "true" } }) : null,
            title ? createElement("h2", { text: title }) : null
          ]
        })
      );
    }
    content.push(...children);

    return createElement("section", {
      className: `card ${className}`.trim(),
      children: content
    });
  }
}
