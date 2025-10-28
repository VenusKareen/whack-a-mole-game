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
    <div
      style={{
        textAlign: "center",
        padding: "2rem",
        backgroundImage: isPlaying ? "none" : "url('/start_game.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: isPlaying ? "#333" : "#fff" }}>
        Whack-a-Mole
      </h1>

      {!isPlaying ? (
        <>
          <p style={{ fontSize: "1.2rem", marginTop: "1rem" }}>
            Click Start to begin!
          </p>

          <button
            onClick={startGame}
            style={{
              marginTop: "1rem",
              padding: "1rem 2rem",
              fontSize: "1.2rem",
              backgroundColor: "#f4a261",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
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
