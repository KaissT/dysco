import { Game } from "../models/game.model";
import { PROGRAM_MOCKS } from "./program.mock";
import {
  MR_P0_15s, MR_P0_45s, MR_P0_60s,
  MR_P1_30s, MR_P1_45s, MR_P1_60s,
  MR_P2_15s, MR_P2_30s, MR_P2_45s
} from "./movement-result.mock";

// Historique de Léo (id: 1) — progression régulière
export const HISTORY_LEO: Game[] = [
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-01'), score: 30, time: 15, movementResults: [] },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-05'), score: 40, time: 15, movementResults: [] },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-03-08'), score: 55, time: 30, movementResults: MR_P1_30s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-12'), score: 50, time: 15, movementResults: [] },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-15'), score: 45, time: 30, movementResults: MR_P2_30s },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-03-20'), score: 65, time: 30, movementResults: MR_P1_30s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-25'), score: 60, time: 45, movementResults: [] },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-04-01'), score: 70, time: 45, movementResults: [] },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-04-05'), score: 60, time: 30, movementResults: MR_P2_30s },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-04-10'), score: 80, time: 60, movementResults: MR_P1_60s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-04-14'), score: 75, time: 60, movementResults: [] },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-04-18'), score: 85, time: 60, movementResults: [] },
];

// Historique de Mia (id: 2) — bonne progression, pratique variée
export const HISTORY_MIA: Game[] = [
  { program: PROGRAM_MOCKS[1], date: new Date('2026-03-03'), score: 60, time: 30, movementResults: MR_P1_30s },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-07'), score: 50, time: 15, movementResults: MR_P2_15s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-10'), score: 45, time: 15, movementResults: [] },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-03-14'), score: 70, time: 30, movementResults: MR_P1_30s },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-03-18'), score: 75, time: 45, movementResults: MR_P1_45s },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-22'), score: 65, time: 30, movementResults: MR_P2_30s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-28'), score: 55, time: 45, movementResults: [] },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-04-03'), score: 80, time: 60, movementResults: MR_P1_60s },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-04-08'), score: 70, time: 45, movementResults: MR_P2_45s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-04-12'), score: 65, time: 60, movementResults: [] },
];

// Historique de Hugo (id: 3) — débutant, scores plus faibles mais en progression
export const HISTORY_HUGO: Game[] = [
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-15'), score: 20, time: 15, movementResults: MR_P2_15s },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-19'), score: 25, time: 15, movementResults: MR_P2_15s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-03-23'), score: 30, time: 15, movementResults: [] },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-03-27'), score: 35, time: 30, movementResults: MR_P2_30s },
  { program: PROGRAM_MOCKS[1], date: new Date('2026-04-01'), score: 40, time: 30, movementResults: MR_P1_30s },
  { program: PROGRAM_MOCKS[2], date: new Date('2026-04-06'), score: 45, time: 30, movementResults: MR_P2_30s },
  { program: PROGRAM_MOCKS[0], date: new Date('2026-04-11'), score: 50, time: 45, movementResults: [] },
];

// Kais (id: 4) — aucune partie jouée
export const HISTORY_KAIS: Game[] = [];

// Tableau regroupant tous les historiques dans l'ordre des enfants (index = id - 1)
export const HISTORY_MOCKS: Game[][] = [
  HISTORY_LEO,   // index 0 → enfant id: 1
  HISTORY_MIA,   // index 1 → enfant id: 2
  HISTORY_HUGO,  // index 2 → enfant id: 3
  HISTORY_KAIS,  // index 3 → enfant id: 4
];
