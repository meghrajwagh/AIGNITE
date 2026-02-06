"use client";

import { useState } from "react";
import WebcamEmotion from "@/components/WebcamEmotion";
import { recommendMeme } from "@/lib/recommendMeme";

export default function Home() {
  const [emotion, setEmotion] = useState(null);
  const [reload, setReload] = useState(0);

  const meme = emotion ? recommendMeme(emotion) : null;

  function handleDetect(exp) {
    setEmotion({
      happy: exp.happy,
      sad: exp.sad,
      stressed: exp.angry + exp.fearful,
      confused: exp.surprised,
      neutral: exp.neutral
    });
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>AI Meme Guesser</h1>

      <WebcamEmotion onDetect={handleDetect} />

      <button onClick={() => setReload(r => r + 1)}>
        New Meme
      </button>

      {meme && (
        <>
          <img key={reload} src={meme.src} width={300} />
          <p>{meme.explanation}</p>
        </>
      )}
    </main>
  );
}

