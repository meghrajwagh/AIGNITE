import { recommendMeme } from "@/lib/recommendMeme";
import { memes } from "@/data/memes";

const mockEmotion = {
  happy: 0.1,
  stressed: 0.7,
  anxious: 0.2
};

const meme = recommendMeme(mockEmotion);

export default function Home() {
  const meme = recommendMeme(mockEmotion);

  return (
    <main style={{ padding: 20 }}>
      <h1>AI Meme Guesser</h1>

      {meme && (
        <>
          <img
            src={meme.src}
            alt="meme"
            width={300}
            style={{ marginTop: 20 }}
          />
          <p>{meme.explanation}</p>
        </>
      )}
    </main>
  );
}

