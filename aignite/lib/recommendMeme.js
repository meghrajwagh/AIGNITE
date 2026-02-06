import { memes } from "@/data/memes";

export function recommendMeme(emotionVector) {
  let scored = memes.map((meme) => {
    let score = 0;
    meme.emotions.forEach((e) => {
      score += emotionVector[e] || 0;
    });
    return { meme, score };
  });

  const maxScore = Math.max(...scored.map(s => s.score));
  const best = scored.filter(s => s.score === maxScore);

  return best[Math.floor(Math.random() * best.length)].meme;
}

