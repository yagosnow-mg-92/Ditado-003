import Button from "../components/Button.js";
import Card from "../components/Card.js";
import { CATEGORIES, DEFAULT_SETTINGS, VOICE_SPEEDS, WORD_COUNTS, YEARS } from "../utils/constants.js";
import { createElement } from "../utils/helpers.js";

export default class HomeScreen {
  constructor({ statistics, onStart, onParents }) {
    this.settings = { ...DEFAULT_SETTINGS };
    this.statistics = statistics;
    this.onStart = onStart;
    this.onParents = onParents;
  }

  render() {
    return createElement("div", {
      className: "screen home-screen",
      children: [
        this.renderHero(),
        this.renderSettings(),
        this.renderStats()
      ]
    });
  }

  renderHero() {
    return createElement("header", {
      className: "hero",
      children: [
        createElement("div", { className: "hero-badge", text: "Aprendendo Português" }),
        createElement("h1", { text: "DITADO INTELIGENTE" }),
        createElement("p", { text: "Vamos treinar sua escrita!" })
      ]
    });
  }

  renderSettings() {
    const startButton = Button.create({
      label: "Iniciar Ditado",
      icon: "▶",
      size: "large",
      onClick: () => this.onStart({ ...this.settings })
    });

    return Card.create({
      className: "settings-card",
      title: "Configuração do Ditado",
      icon: "📝",
      children: [
        this.renderChoiceGroup("Quantas palavras você deseja praticar?", WORD_COUNTS.map((count) => ({ value: count, label: String(count) })), "wordCount"),
        this.renderChoiceGroup("Escolha o nível", YEARS, "year"),
        this.renderChoiceGroup("Escolha a categoria", CATEGORIES, "category", true),
        this.renderChoiceGroup("Velocidade da voz", VOICE_SPEEDS, "speed"),
        createElement("div", { className: "start-row", children: [startButton] })
      ]
    });
  }

  renderChoiceGroup(label, options, key, showIcons = false) {
    const buttons = options.map((option) => {
      const isActive = this.settings[key] === option.value;
      return Button.create({
        label: option.label,
        icon: showIcons ? option.icon : "",
        variant: isActive ? "choice-active" : "choice",
        ariaLabel: `${label}: ${option.label}`,
        pressed: isActive,
        onClick: (event) => {
          this.settings[key] = option.value;
          const group = event.currentTarget.closest(".choice-group");
          group.querySelectorAll("button").forEach((button) => {
            button.classList.remove("button-choice-active");
            button.classList.add("button-choice");
            button.setAttribute("aria-pressed", "false");
          });
          event.currentTarget.classList.remove("button-choice");
          event.currentTarget.classList.add("button-choice-active");
          event.currentTarget.setAttribute("aria-pressed", "true");
        }
      });
    });

    return createElement("fieldset", {
      className: "choice-group",
      children: [
        createElement("legend", { text: label }),
        createElement("div", { className: "choice-grid", children: buttons })
      ]
    });
  }

  renderStats() {
    const items = [
      { icon: "🏆", label: "Melhor Pontuação", value: `${this.statistics.bestScore}%` },
      { icon: "⭐", label: "Total de Jogos", value: String(this.statistics.totalGames) },
      { icon: "📈", label: "Média Geral", value: `${this.statistics.averageScore}%` }
    ];

    return Card.create({
      className: "stats-card",
      title: "Estatísticas",
      icon: "🏅",
      children: [
        createElement("div", {
          className: "stats-grid",
          children: items.map((item) =>
            createElement("div", {
              className: "stat-pill",
              children: [
                createElement("span", { className: "stat-icon", text: item.icon, attributes: { "aria-hidden": "true" } }),
                createElement("span", { className: "stat-value", text: item.value }),
                createElement("span", { className: "stat-label", text: item.label })
              ]
            })
          )
        }),
        createElement("div", {
          className: "parent-link-row",
          children: [Button.create({ label: "Modo Pais", icon: "📊", variant: "secondary", onClick: this.onParents })]
        })
      ]
    });
  }
}
