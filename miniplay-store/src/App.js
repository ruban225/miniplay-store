import React, { useState } from "react";
import GameCard from "./components/GameCard";
import SnakeGame from "./games/SnakeGame";
import MemoryMatch from "./games/MemoryMatch";
import ColorGuess from "./games/ColorGuess";

function App() {
  const [selectedGame, setSelectedGame] = useState(null);

  if (selectedGame === "snake") return <SnakeGame />;
  if (selectedGame === "memory") return <MemoryMatch />;
  if (selectedGame === "color") return <ColorGuess />;

  return (
    <div>
      <h1>🎮 Mini Play Store</h1>
      <GameCard
        title="Snake Game"
        description="Classic snake arcade"
        onPlay={() => setSelectedGame("snake")}
      />
      <GameCard
        title="Memory Match"
        description="Flip cards and match pairs"
        onPlay={() => setSelectedGame("memory")}
      />
      <GameCard
        title="Color Guess"
        description="Guess the hidden color"
        onPlay={() => setSelectedGame("color")}
      />
    </div>
  );
}

export default App;
