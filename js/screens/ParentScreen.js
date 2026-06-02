import Button from "../components/Button.js";
import { CATEGORIES } from "../utils/constants.js";
import { createElement, formatDateTime, getTopEntries } from "../utils/helpers.js";

export default class ParentScreen {
  constructor({ summary, onBack }) {
    this.summary = summary;
    this.onBack = onBack;
  }

  render() {
    return createElement("div", {
      className: "screen parent-screen",
      children: [
        createElement("header", {
          className: "parent-header",
          children: [
            createElement("div", {
              children: [
                createElement("p", { className: "section-kicker", text: "Área exclusiva" }),
                createElement("h1", { text: "Modo Pais" })
              ]
            }),
            Button.create({ label: "Voltar", icon: "←", variant: "secondary", onClick: this.onBack })
          ]
        }),
        this.renderSummary(),
        this.renderCharts(),
        this.renderHistory()
      ]
    });
  }

  renderSummary() {
    const stats = this.summary.stats;
    const items = [
      { label: "Jogos", value: stats.totalGames },
      { label: "Média", value: `${stats.averageScore}%` },
      { label: "Melhor", value: `${stats.bestScore}%` }
    ];
    return createElement("section", {
      className: "parent-summary",
      children: items.map((item) =>
        createElement("div", {
          className: "summary-tile",
          children: [
            createElement("strong", { text: String(item.value) }),
            createElement("span", { text: item.label })
          ]
        })
      )
    });
  }

  renderCharts() {
    const categoryLabels = Object.fromEntries(CATEGORIES.map((category) => [category.value, category.label]));
    const topWords = getTopEntries(this.summary.wordErrors, 6);
    const topCategories = getTopEntries(this.summary.categoryErrors, 6);
    const recent = [...this.summary.history].reverse().slice(-8);

    return createElement("section", {
      className: "card parent-card",
      children: [
        createElement("h2", { text: "Evolução" }),
        createElement("div", {
          className: "line-chart",
          children: recent.length
            ? recent.map((game) =>
                createElement("div", {
                  className: "chart-bar",
                  attributes: { style: `height: ${Math.max(12, game.percent)}%` },
                  children: [createElement("span", { text: `${game.percent}%` })]
                })
              )
            : [createElement("p", { className: "empty-state", text: "Nenhum jogo registrado ainda." })]
        }),
        createElement("div", {
          className: "parent-lists",
          children: [
            this.renderList("Palavras mais erradas", topWords),
            this.renderList(
              "Categorias mais difíceis",
              topCategories.map(([category, count]) => [categoryLabels[category] || category, count])
            )
          ]
        })
      ]
    });
  }

  renderList(title, entries) {
    return createElement("div", {
      className: "parent-list",
      children: [
        createElement("h3", { text: title }),
        entries.length
          ? createElement("ol", {
              children: entries.map(([label, count]) =>
                createElement("li", {
                  children: [
                    createElement("span", { text: label }),
                    createElement("strong", { text: String(count) })
                  ]
                })
              )
            })
          : createElement("p", { className: "empty-state", text: "Sem dados por enquanto." })
      ]
    });
  }

  renderHistory() {
    return createElement("section", {
      className: "card history-card",
      children: [
        createElement("h2", { text: "Histórico dos últimos 30 jogos" }),
        this.summary.history.length
          ? createElement("div", {
              className: "history-list",
              children: this.summary.history.map((game) =>
                createElement("article", {
                  className: "history-item",
                  children: [
                    createElement("strong", { text: `${game.percent}%` }),
                    createElement("span", { text: `${game.correct}/${game.total} palavras` }),
                    createElement("time", { text: formatDateTime(game.date), attributes: { datetime: game.date } })
                  ]
                })
              )
            })
          : createElement("p", { className: "empty-state", text: "O histórico aparecerá após o primeiro ditado." })
      ]
    });
  }
}
