export function calculateStats(target, typed, elapsedSeconds) {
  let correctChars = 0;
  const comparedLength = Math.min(target.length, typed.length);

  for (let i = 0; i < comparedLength; i++) {
    if (target[i] === typed[i]) correctChars++;
  }

  const incorrectChars = typed.length - correctChars;
  const minutes = elapsedSeconds / 60;
  const wpm = minutes > 0 ? (typed.length / 5) / minutes : 0;
  const accuracy = typed.length > 0
    ? (correctChars / typed.length) * 100
    : 0;

  return {
    wpm: Number(wpm.toFixed(1)),
    accuracy: Number(accuracy.toFixed(1)),
    correctChars,
    incorrectChars,
    totalChars: typed.length,
    elapsedSeconds: Number(elapsedSeconds.toFixed(1))
  };
}
