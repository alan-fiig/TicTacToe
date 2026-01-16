import { WINNER_COMBOS } from "../constants";

export const chekWinner = (boardToCheck: Array<string | null>) => {
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo;
      if (
        boardToCheck[a] &&
        boardToCheck[a] === boardToCheck[b] &&
        boardToCheck[a] === boardToCheck[c]
      ) {
        return boardToCheck[a];
      }
    }
    return null;
  };

export const checkEndGame = (newBoard: Array<string | null>) => {
    return newBoard.every((cell) => cell !== null);
  };

  