import paragraphs from "../data/paragraphs.json" with { type: "json" };

export function getRandomParagraph() {
  const index = Math.floor(Math.random() * paragraphs.length);
  return paragraphs[index];
}
