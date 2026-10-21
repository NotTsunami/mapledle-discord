import { useEffect } from "react";
import type { GuessResult } from "./dailyGame";
import { updateGameActivity } from "./discord";
import { GAME_META, type GameMode } from "./games";

/** Rich presence: the board so far, which guess the player is on, and session time. */
export function useGamePresence(
  mode: GameMode,
  puzzleNumber: number,
  answer: string,
  result: GuessResult,
  maxGuesses: number,
): void {
  useEffect(() => {
    updateGameActivity({
      game: GAME_META[mode].title,
      puzzleNumber,
      squares: result.guesses.map((g) => (g === answer ? "🟩" : "🟥")).join(""),
      guessCount: result.guesses.length,
      maxGuesses,
      done: result.done,
      won: result.won,
    });
  }, [mode, puzzleNumber, answer, result, maxGuesses]);
}
