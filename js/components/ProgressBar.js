import { createElement } from "../utils/helpers.js";

export default class ProgressBar {
  static create(current, total) {
    const progress = total ? Math.round((current / total) * 100) : 0;
    return createElement("div", {
      className: "progress",
      role: "progressbar",
      attributes: {
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": String(progress)
      },
      children: [
        createElement("div", {
          className: "progress-fill",
          attributes: { style: `width: ${progress}%` }
        })
      ]
    });
  }
}
