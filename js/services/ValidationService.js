import { normalizeText, sanitizeInput } from "../utils/helpers.js";

export default class ValidationService {
  buildAnswer(word, typedValue) {
    const typed = sanitizeInput(typedValue);
    const expected = word.text;
    const isCorrect = normalizeText(typed) === normalizeText(expected);

    return {
      word: expected,
      typed,
      category: word.category,
      year: word.year,
      sentence: word.sentence,
      isCorrect,
      comparison: this.compareLetters(typed, expected)
    };
  }

  compareLetters(typedValue, expectedValue) {
    const typed = Array.from(normalizeText(typedValue));
    const expected = Array.from(normalizeText(expectedValue));
    const maxLength = Math.max(typed.length, expected.length);
    const typedParts = [];
    const expectedParts = [];

    for (let index = 0; index < maxLength; index += 1) {
      const typedChar = typed[index] || "";
      const expectedChar = expected[index] || "";
      const state = typedChar && expectedChar && typedChar === expectedChar ? "correct" : "error";

      if (typedChar) {
        typedParts.push({ char: typedChar, state: expectedChar ? state : "extra" });
      } else if (expectedChar) {
        typedParts.push({ char: "·", state: "missing" });
      }

      if (expectedChar) {
        expectedParts.push({ char: expectedChar, state });
      }
    }

    return { typedParts, expectedParts };
  }
}
