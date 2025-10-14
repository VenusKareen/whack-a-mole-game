export default function Hole({ index, active, score, setScore }) {
  const handleClick = () => {
    if (active) {
      setScore(score + 1);
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        width: "120px",
        height: "120px",
        backgroundColor: "#654321",
        borderRadius: "50%",
        position: "relative",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      {active && (
        <img
          src="/mole.png"
          alt="Mole"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      )}
    </div>
  );
}
