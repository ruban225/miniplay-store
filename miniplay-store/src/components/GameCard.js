import React from "react";

function GameCard({ title, description, onPlay }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h2>{title}</h2>
      <p>{description}</p>
      <button onClick={onPlay}>Play</button>
    </div>
  );
}

export default GameCard;
