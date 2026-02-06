import { memes } from "@/data/memes";

export function recommendMeme(emotionVector) {
  let bestMeme = null;
  let bestScore = -1;

  memes.forEach((meme) => {
    let score = 0;
    meme.emotions.forEach((e) => {
      score += emotionVector[e] || 0;
    });

    if (score > bestScore) {
      bestScore = score;
      bestMeme = meme;
    }
  });

  return bestMeme;
}

