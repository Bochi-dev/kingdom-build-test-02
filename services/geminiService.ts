
import { GameState } from '../types';

// This function now provides a simple, non-AI based event.
export async function generateGameEvent(gameState: GameState): Promise<string> {
  const backupEvents = [
    "A quiet day dawns over the kingdom.",
    "The wind whispers secrets through the trees.",
    "A travelling merchant passes by, but does not stop.",
    "Your subjects seem content today.",
    "Dark clouds gather on the horizon, a bad omen perhaps."
  ];
  // Using Promise.resolve to maintain the async signature expected by the component
  return Promise.resolve(backupEvents[Math.floor(Math.random() * backupEvents.length)]);
}
