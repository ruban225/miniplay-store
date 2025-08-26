import React, { useState, useEffect } from "react";
import "../App.css";

function ColorGuess() {
  const colors = [
    { name: "Red", code: "red" },
    { name: "Blue", code: "blue" },
    { name: "Green", code: "green" },
    { name: "Yellow", code: "yellow" },
    { name: "Purple", code: "purple" },
    { name: "Orange", code: "orange" },
    { name: "Pink", code: "pink" },
    { name: "Brown", code: "brown" },
  ];

  const [target, setTarget] = useState({});
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);

  // 🔄 New Round
  const newRound = () => {
    const correct = colors[Math.floor(Math.random() * colors.length)];
    const shuffled = [correct];

    // Add 2 wrong answers
    while (shuffled.length < 3) {
      let random = colors[Math.floor(Math.random() * colors.length)];
      if (!shuffled.includes(random)) shuffled.push(random);
    }

    // Shuffle options
    setOptions(shuffled.sort(() => Math.random() - 0.5));
    setTarget(correct);
    setMessage("");
  };

  useEffect(() => {
    newRound();
  }, []);

  // ✅ Handle Guess
  const handleGuess = (name) => {
    if (name === target.name) {
      setMessage("🎉 Correct!");
      setScore(score + 1);
      setTimeout(() => newRound(), 1000);
    } else {
      setMessage("❌ Wrong, try again!");
      setScore(score > 0 ? score - 1 : 0);
    }
  };
  

  return (
    <div className="color-fullscreen">
      <h1 className="color-title">🎨 Color Guess Game</h1>
      <p className="color-subtitle">Which color is this?</p>

      <div
        className="color-box"
        style={{ backgroundColor: target.code }}
      ></div>

      <div className="color-options-text">
        {options.map((opt, i) => (
          <button
            key={i}
            className="color-btn-text"
            onClick={() => handleGuess(opt.name)}
          >
            {opt.name}
          </button>
        ))}
      </div>

      <p className="color-message">{message}</p>
      <p className="color-score">Score: {score}</p>

      <button className="color-reset" onClick={newRound}>
        🔄 New Color
      </button>
    </div>
  );
}

export default ColorGuess;


