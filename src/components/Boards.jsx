import React, { useState } from "react";
import Square from "./Square";
import { Button } from "react-bootstrap";

const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXTurn, setXturn] = useState(true);
  const handleClick = (index) => {
    const copyState = [...state];
    copyState[index] = isXTurn ? "X" : "O";
    setState(copyState);
    setXturn(!isXTurn);
  };

  const winnerLogic = () => {
    const winner = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [6, 4, 2],
    ];
    for (let logic of winner) {
      const [a, b, c] = logic;
      if (
        state[a] != null &&
        state[a] === state[b] &&
        state[b] === state[c] &&
        state[c] === state[a]
      ) {
        return state[a];
      }
    }
    return false;
  };
  const isWinner = winnerLogic();

  const handleReset = () => {
    setState(Array(9).fill(null));
  };

  return (
    <div className="board">
      {isWinner ? (
        <>
          <h1 style={{ color: "white" }}> {isWinner} won the game</h1>{" "}
          <Button variant="warning" onClick={handleReset}>
            Play Again{" "}
          </Button>{" "}
        </>
      ) : (
        <>
          <h1 style={{ color: "white" }}>
            {" "}
            Player {isXTurn ? "X" : "O"} turn{" "}
          </h1>
          <div className="row">
            <Square
              onClick={() => {
                handleClick(0);
              }}
              value={state[0]}
            />
            <Square
              onClick={() => {
                handleClick(1);
              }}
              value={state[1]}
            />
            <Square
              onClick={() => {
                handleClick(2);
              }}
              value={state[2]}
            />
          </div>
          <div className="row">
            <Square
              onClick={() => {
                handleClick(3);
              }}
              value={state[3]}
            />
            <Square
              onClick={() => {
                handleClick(4);
              }}
              value={state[4]}
            />
            <Square
              onClick={() => {
                handleClick(5);
              }}
              value={state[5]}
            />
          </div>
          <div className="row">
            <Square
              onClick={() => {
                handleClick(6);
              }}
              value={state[6]}
            />
            <Square
              onClick={() => {
                handleClick(7);
              }}
              value={state[7]}
            />
            <Square
              onClick={() => {
                handleClick(8);
              }}
              value={state[8]}
            />
          </div>
          <Button onClick={handleReset} className="btn" variant="warning">
            Reset Game
          </Button>
        </>
      )}
    </div>
  );
};
export default Board;
