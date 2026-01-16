import { Square } from "./Square";

export function WinnerModal({
  winner,
  resetGame,
}: {
  winner: string | boolean | null;
  resetGame: () => void;
}) {
  if (winner === null) return null;
  const winnerText = winner === false ? "Empate" : "El ganador es:";
  return (
    <section className="winner">
      <div className="text">
        <h2>{winnerText}</h2>

        <header className="win">{winner && <Square>{winner}</Square>}</header>

        <footer>
          <button onClick={resetGame}>Reiniciar Juego</button>
        </footer>
      </div>
    </section>
  );
}
