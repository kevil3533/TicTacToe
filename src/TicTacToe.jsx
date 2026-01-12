import React, { useEffect, useState } from "react";
import "./App.css";

export default function TicTacToe() {
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState("");

  const handleClick = (index) => {
    if (board[index] !== "" || winner) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    setTurn(turn === "X" ? "O" : "X");
  };

  useEffect(() => {
    const patterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    patterns.forEach(([a, b, c]) => {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
      }
    });
  }, [board]);

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setWinner("");
    setTurn("X");
  };

  return (
    <div className="tic-container">
      <h1>Tic Tac Toe</h1>

      <div className="player-inputs">
        <input
          type="text"
          placeholder="Player X Name"
          value={playerX}
          onChange={(e) => setPlayerX(e.target.value)}
        />
        <input
          type="text"
          placeholder="Player O Name"
          value={playerO}
          onChange={(e) => setPlayerO(e.target.value)}
        />
      </div>

      <h3>
        {winner
          ? `Winner: ${
              winner === "X" ? playerX || "Player X" : playerO || "Player O"
            }`
          : `Turn: ${
              turn === "X" ? playerX || "Player X" : playerO || "Player O"
            }`}
      </h3>

      <div className="board">
        {board.map((val, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {val}
          </div>
        ))}
      </div>

      <button onClick={resetGame}>Reset</button>
    </div>
  );
}
