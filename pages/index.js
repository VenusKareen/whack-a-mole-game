import { useState } from "react";
import GameBoard from "../components/gameboard";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(30);
  };

  const endGame = () => {
    setIsPlaying(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🐹 Whack-a-Mole</h1>
      {!isPlaying ? (
        <>
          <p>Click Start to begin!</p>
          <button
            onClick={startGame}
            style={{ padding: "1rem 2rem", fontSize: "1.2rem" }}
          >
            Start Game
          </button>
        </>
      ) : (
        <>
          <h2>Score: {score}</h2>
          <h3>Time Left: {timeLeft}s</h3>
          <GameBoard
            isPlaying={isPlaying}
            score={score}
            setScore={setScore}
            timeLeft={timeLeft}
            setTimeLeft={setTimeLeft}
            endGame={endGame}
          />
        </>
      )}
    </div>
  );
}
