import Button from "../components/Button.js";
import ResultCard from "../components/ResultCard.js";
import { CATEGORIES, MEDALS } from "../utils/constants.js";
import { createElement, getTopEntries } from "../utils/helpers.js";

export default class ResultScreen {
  constructor({ result, onRestart, onParents }) {
    this.result = result;
    this.onRestart = onRestart;
    this.onParents = onParents;
  }

  render() {
    const medal = MEDALS.find((item) => this.result.percent >= item.min);
    const errors = this.result.errors || [];
    return createElement("div", {
      className: "screen result-screen",
      children: [
        createElement("section", {
          className: "result-hero",
          children: [
            createElement("div", { className: "confetti", text: "🎉 ⭐ 🎊", attributes: { "aria-hidden": "true" } }),
            createElement("div", { className: "medal", text: medal.icon, attributes: { "aria-hidden": "true" } }),
            createElement("h1", { text: "Parabéns!" }),
            createElement("p", { text: `Você acertou ${this.result.correct} de ${this.result.total} palavras` }),
            createElement("strong", { className: "score-percent", text: `${this.result.percent}%` }),
            createElement("span", { className: "medal-label", text: `${medal.name} - ${medal.message}` })
          ]
        }),
        this.renderErrors(errors),
        this.renderPedagogy(errors),
        createElement("div", {
          className: "result-actions",
          children: [
            Button.create({ label: "Novo Ditado", icon: "↻", size: "large", onClick: this.onRestart }),
            Button.create({ label: "Modo Pais", icon: "📊", variant: "secondary", onClick: this.onParents })
          ]
        })
      ]
    });
  }

  renderErrors(errors) {
    if (!errors.length) {
      return createElement("section", {
        className: "card",
        children: [
          createElement("h2", { text: "Relatório de Erros" }),
          createElement("p", { className: "empty-state", text: "Nenhuma palavra errada nesta rodada." })
        ]
      });
    }

    return createElement("section", {
      className: "card",
      children: [
        createElement("h2", { text: "Relatório de Erros" }),
        createElement("div", {
          className: "error-table",
          role: "table",
          children: [
            createElement("div", {
              className: "error-table-head",
              role: "row",
              children: [
                createElement("span", { text: "Você escreveu", role: "columnheader" }),
                createElement("span", { text: "Correto", role: "columnheader" })
              ]
            }),
            ...errors.map((answer) =>
              createElement("div", {
                className: "error-table-row",
                role: "row",
                children: [
                  ResultCard.createLetters(answer.comparison.typedParts),
                  ResultCard.createLetters(answer.comparison.expectedParts)
                ]
              })
            )
          ]
        }),
        createElement("div", {
          className: "error-cards",
          children: errors.map((answer) => ResultCard.createError(answer))
        })
      ]
    });
  }

  renderPedagogy(errors) {
    const categoryLabels = Object.fromEntries(CATEGORIES.map((category) => [category.value, category.label]));
    const categories = getTopEntries(this.result.categoryErrors || {}, 7);
    const difficultWords = [...new Set(errors.map((answer) => answer.word))].slice(0, 8);

    return createElement("section", {
      className: "card pedagogy-card",
      children: [
        createElement("h2", { text: "Análise Pedagógica" }),
        createElement("div", {
          className: "analysis-grid",
          children: [
            createElement("div", {
              className: "analysis-box",
              children: [
                createElement("h3", { text: "Palavras mais difíceis" }),
                createElement("p", { text: difficultWords.length ? difficultWords.join(", ") : "Nenhuma nesta rodada." })
              ]
            }),
            createElement("div", {
              className: "analysis-box",
              children: [
                createElement("h3", { text: "Categorias com mais erros" }),
                createElement("p", {
                  text: categories.length
                    ? categories.map(([category, count]) => `${categoryLabels[category]}: ${count}`).join(" | ")
                    : "Sem erros por categoria."
                })
              ]
            })
          ]
        })
      ]
    });
  }
}
