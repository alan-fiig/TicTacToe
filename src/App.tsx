import "./App.css";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Square } from "./components/Square";
import { TURNS } from "./constants";
import { chekWinner, checkEndGame } from "./logic/board";
import { WinnerModal } from "./components/WinnerModal";

function App() {
  const [board, setBoard] = useState<(string | null)[]>(() => {
    const boardFromStorage = window.localStorage.getItem("board");
    return boardFromStorage
      ? (JSON.parse(boardFromStorage) as (string | null)[])
      : Array(9).fill(null);
  });
  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem("turn");
    return turnFromStorage ? (JSON.parse(turnFromStorage) as string) : TURNS.X;
  });
  const [winner, setWinner] = useState<string | null | false>(null);
  const [winsX, setWinsX] = useState(() => {
    const winsFromStorage = window.localStorage.getItem("winsX");
    return winsFromStorage ? parseInt(winsFromStorage) : 0;
  });
  const [winsO, setWinsO] = useState(() => {
    const winsFromStorage = window.localStorage.getItem("winsO");
    return winsFromStorage ? parseInt(winsFromStorage) : 0;
  });

  useEffect(() => {
    const newWinner = chekWinner(board);
    if (newWinner) {
      setWinner(newWinner);
    } else if (checkEndGame(board)) {
      setWinner(false);
    }
  }, []);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null);
    window.localStorage.removeItem("board");
    window.localStorage.removeItem("turn");
  };

  const updateBoard = (index: number) => {
    // No actualizar si ya hay algo en la posición
    if (board[index] || winner) return;

    // Actualiza el tablero
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    // Cambiar turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);

    // Guardar partida
    window.localStorage.setItem("board", JSON.stringify(newBoard));
    window.localStorage.setItem("turn", JSON.stringify(newTurn));

    // Revisar si hay un ganador o empate
    const newWinner = chekWinner(newBoard);
    if (newWinner) {
      confetti();
      setWinner(newWinner);
      if (newWinner === TURNS.X) {
        setWinsX((prev) => {
          const newWins = prev + 1;
          window.localStorage.setItem("winsX", newWins.toString());
          return newWins;
        });
      } else if (newWinner === TURNS.O) {
        setWinsO((prev) => {
          const newWins = prev + 1;
          window.localStorage.setItem("winsO", newWins.toString());
          return newWins;
        });
      }
    } else if (checkEndGame(newBoard)) {
      setWinner(false);
    }
  };

  return (
    <main className="board">
      <h1>Tic Tac Toe</h1>
      <button onClick={resetGame} className="close">
        Reiniciar
      </button>
      <section className="game">
        {board.map((square, index) => (
          <Square key={index} index={index} updateBoard={updateBoard}>
            {square}
          </Square>
        ))}
      </section>

      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>

      <section className="count-wins">
        <h3>Contador de Victorias</h3>
        <p>✕ : {winsX}</p>
        <p>〇 : {winsO}</p>
      </section>

      <WinnerModal resetGame={resetGame} winner={winner} />
    </main>
  );
}

export default App;
