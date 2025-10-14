import { useEffect, useState } from "react";
import Hole from "./Hole";

export default function GameBoard({
  isPlaying,
  score,
  setScore,
  timeLeft,
  setTimeLeft,
  endGame,
}) {
  const [activeMole, setActiveMole] = useState(null);

  useEffect(() => {
    if (!isPlaying) return;

    // Timer countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    // Mole pop logic
    const moleInterval = setInterval(() => {
      const randomHole = Math.floor(Math.random() * 9);
      setActiveMole(randomHole);

      // Mole disappears after 800ms
      setTimeout(() => setActiveMole(null), 800);
    }, 1200);

    return () => clearInterval(moleInterval);
  }, [isPlaying]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 120px)",
        gridGap: "15px",
        justifyContent: "center",
        marginTop: "2rem",
      }}
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <Hole
          key={i}
          index={i}
          active={i === activeMole}
          score={score}
          setScore={setScore}
        />
      ))}
    </div>
  );
}
