import React, { useState, useEffect } from "react";
import "./frogger.css"

const gridSize = 10;
const initialFrogPosition = { x: 5, y: 9 };

const Frogger: React.FC = () => {
  const [frogPosition, setFrogPosition] = useState(initialFrogPosition);

  const handleKeyDown = (event: KeyboardEvent) => {
    setFrogPosition((prev) => {
      let newPosition = { ...prev };
      if (event.key === "ArrowUp" && prev.y > 0) newPosition.y -= 1;
      if (event.key === "ArrowDown" && prev.y < gridSize - 1) newPosition.y += 1;
      if (event.key === "ArrowLeft" && prev.x > 0) newPosition.x -= 1;
      if (event.key === "ArrowRight" && prev.x < gridSize - 1) newPosition.x += 1;
      return newPosition;
    });
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="page frogger">
        <div className="grid-container">
        {[...Array(gridSize * gridSize)].map((_, index) => {
            const x = index % gridSize;
            const y = Math.floor(index / gridSize);
            return (
            <div
                key={index}
                className={`grid-cell ${frogPosition.x === x && frogPosition.y === y ? "frog" : ""}`}
            />
            );
        })}
        </div>
    </div>
  );
};

export default Frogger;