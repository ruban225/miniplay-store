import React, { useState, useEffect, useRef } from "react";
import "../App.css"; // we’ll add extra styles here later

const gridSize = 20;   // size of each block
const canvasSize = 400; // width & height of game

function SnakeGame() {
  const canvasRef = useRef(null);
  const [snake, setSnake] = useState([{ x: 9, y: 9 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState("RIGHT");
  const [speed, setSpeed] = useState(200); // lower = faster
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // 🎮 Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowUp" && direction !== "DOWN") setDirection("UP");
      if (e.key === "ArrowDown" && direction !== "UP") setDirection("DOWN");
      if (e.key === "ArrowLeft" && direction !== "RIGHT") setDirection("LEFT");
      if (e.key === "ArrowRight" && direction !== "LEFT") setDirection("RIGHT");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  // 🐍 Game Loop
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      moveSnake();
    }, speed);

    return () => clearInterval(interval);
  });

  // 🐍 Move snake
  const moveSnake = () => {
    const newSnake = [...snake];
    let head = { ...newSnake[0] };

    if (direction === "UP") head.y -= 1;
    if (direction === "DOWN") head.y += 1;
    if (direction === "LEFT") head.x -= 1;
    if (direction === "RIGHT") head.x += 1;

    // Check walls
    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= canvasSize / gridSize ||
      head.y >= canvasSize / gridSize
    ) {
      setGameOver(true);
      return;
    }

    // Check self-collision
    for (let part of newSnake) {
      if (head.x === part.x && head.y === part.y) {
        setGameOver(true);
        return;
      }
    }

    newSnake.unshift(head);

    // Eating food
    if (head.x === food.x && head.y === food.y) {
      setScore(score + 1);
      generateFood();
      // Increase speed slightly
      if (speed > 50) setSpeed(speed - 10);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  // 🍎 Generate random food
  const generateFood = () => {
    const x = Math.floor(Math.random() * (canvasSize / gridSize));
    const y = Math.floor(Math.random() * (canvasSize / gridSize));
    setFood({ x, y });
  };

  // 🎨 Draw snake & food
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#000"; // background
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw snake
    ctx.fillStyle = "lime";
    snake.forEach((part) => {
      ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
    });

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Draw score
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("Score: " + score, 10, 20);
  }, [snake, food, score]);

  // 🔄 Restart game
  const restartGame = () => {
    setSnake([{ x: 9, y: 9 }]);
    setFood({ x: 5, y: 5 });
    setDirection("RIGHT");
    setSpeed(200);
    setScore(0);
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <h2>🐍 Snake Game</h2>
      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        className="game-canvas"
      />
      {gameOver && (
        <div className="game-over">
          <h3>Game Over!</h3>
          <p>Your Score: {score}</p>
          <button onClick={restartGame}>Restart</button>
        </div>
      )}
    </div>
  );
}

export default SnakeGame;
