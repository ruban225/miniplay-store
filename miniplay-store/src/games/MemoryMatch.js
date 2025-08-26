import React, { useState, useEffect } from "react";
import "../App.css";

function MemoryMatch() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // 🎴 Symbols (can be emoji or icons)
  const cardSymbols = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🥝"];

  // 🔄 Initialize deck
  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    let deck = [...cardSymbols, ...cardSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
      }));

    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameOver(false);
  };

  // 🃏 Flip card
  const handleFlip = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      checkMatch(newFlipped);
    }
  };

  // ✅ Check match
  const checkMatch = (flippedCards) => {
    const [first, second] = flippedCards;
    if (cards[first].symbol === cards[second].symbol) {
      setMatched((prev) => [...prev, first, second]);
      setFlipped([]);
    } else {
      setTimeout(() => {
        setFlipped([]);
      }, 1000);
    }
  };

  // 🎯 Check win
  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setGameOver(true);
    }
  }, [matched, cards]);

  return (
    <div className="memory-fullscreen">
      <h1 className="memory-title">🃏 Memory Match</h1>
      <p className="memory-moves">Moves: {moves}</p>

      <div className="memory-grid-full">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={card.id}
              className={`memory-card-full ${isFlipped ? "flipped" : ""}`}
              onClick={() => handleFlip(index)}
            >
              {isFlipped ? card.symbol : "❓"}
            </div>
          );
        })}
      </div>

      {gameOver && (
        <div className="memory-overlay">
          <h2>🎉 You Win!</h2>
          <p>Total Moves: {moves}</p>
          <button onClick={startGame} className="memory-btn">Play Again</button>
        </div>
      )}
    </div>
  );
}

export default MemoryMatch;
