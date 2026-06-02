import Word from "../models/Word.js";
import { CATEGORIES, SENTENCE_TEMPLATES, WORD_BANK } from "../utils/constants.js";
import { shuffle } from "../utils/helpers.js";

export default class WordRepository {
  constructor() {
    this.words = this.buildWords();
  }

  buildWords() {
    return Object.entries(WORD_BANK).flatMap(([year, categories]) =>
      Object.entries(categories).flatMap(([category, words]) =>
        words.map((text, index) =>
          new Word({
            text,
            category,
            year: Number(year),
            difficulty: index < 4 ? "fácil" : index < 8 ? "média" : "desafio",
            sentence: SENTENCE_TEMPLATES[category].replace("{word}", text)
          })
        )
      )
    );
  }

  getCategories() {
    return CATEGORIES;
  }

  getBySettings({ year, category, wordCount }) {
    const categoryFilter = category === "misturado" ? null : category;
    const filtered = this.words.filter((word) => {
      const sameYear = word.year === Number(year);
      const sameCategory = !categoryFilter || word.category === categoryFilter;
      return sameYear && sameCategory;
    });

    return shuffle(filtered).slice(0, Math.min(wordCount, filtered.length));
  }
}
