import { MovementResult } from "../models/movement-result.model";
import { MOVEMENT_MOCKS } from "./program.mock";

// Raccourcis
const M0 = MOVEMENT_MOCKS[0]; // Equilibre sur une jambe
const M1 = MOVEMENT_MOCKS[1]; // Toucher ses jambes
const M2 = MOVEMENT_MOCKS[2]; // Fente avant
const M3 = MOVEMENT_MOCKS[3]; // Toucher ses genoux
const M4 = MOVEMENT_MOCKS[4]; // Croiser jambes et mains
const M5 = MOVEMENT_MOCKS[5]; // Toucher ses epaules
const M6 = MOVEMENT_MOCKS[6]; // Levé les bras
const M7 = MOVEMENT_MOCKS[7]; // Sauter sur place
const M8 = MOVEMENT_MOCKS[8]; // S'accroupir


// ─────────────────────────────────────────────
// PROGRAMME 0 (Mini-jeux : Bulles) → M0, M1
// ─────────────────────────────────────────────

export const MR_P0_15s: MovementResult[] = [
  { movement: M0, score: 3 },
  { movement: M1, score: 1 },
  { movement: M0, score: 2 },
];

export const MR_P0_45s: MovementResult[] = [
  { movement: M0, score: 3 },
  { movement: M1, score: 1 },
  { movement: M0, score: 4 },
  { movement: M1, score: 2 },
  { movement: M0, score: 1 },
  { movement: M1, score: 5 },
  { movement: M0, score: 3 },
  { movement: M1, score: 2 },
];

export const MR_P0_60s: MovementResult[] = [
  { movement: M0, score: 4 },
  { movement: M1, score: 2 },
  { movement: M0, score: 1 },
  { movement: M1, score: 5 },
  { movement: M0, score: 3 },
  { movement: M1, score: 2 },
  { movement: M0, score: 4 },
  { movement: M1, score: 5 },
  { movement: M0, score: 3 },
  { movement: M1, score: 1 },
  { movement: M0, score: 5 },
];

// ─────────────────────────────────────────────
// PROGRAMME 1 (Coordination haut-bas) → M2, M3
// ─────────────────────────────────────────────

export const MR_P1_30s: MovementResult[] = [
  { movement: M2, score: 2 },
  { movement: M3, score: 4 },
  { movement: M2, score: 1 },
  { movement: M3, score: 3 },
  { movement: M2, score: 5 },
];

export const MR_P1_45s: MovementResult[] = [
  { movement: M2, score: 3 },
  { movement: M3, score: 5 },
  { movement: M2, score: 2 },
  { movement: M3, score: 4 },
  { movement: M2, score: 1 },
  { movement: M3, score: 3 },
  { movement: M2, score: 5 },
  { movement: M3, score: 2 },
];

export const MR_P1_60s: MovementResult[] = [
  { movement: M2, score: 4 },
  { movement: M7, score: 1 },
  { movement: M7, score: 3 },
  { movement: M3, score: 5 },
  { movement: M6, score: 2 },
  { movement: M8, score: 4 },
  { movement: M2, score: 1 },
  { movement: M6, score: 3 },
  { movement: M8, score: 5 },
  { movement: M3, score: 2 },
  { movement: M2, score: 4 },
];

// ─────────────────────────────────────────────
// PROGRAMME 2 (Coordination croisée) → M4, M5
// ─────────────────────────────────────────────

export const MR_P2_15s: MovementResult[] = [
  { movement: M4, score: 2 },
  { movement: M5, score: 4 },
  { movement: M4, score: 1 },
];

export const MR_P2_30s: MovementResult[] = [
  { movement: M4, score: 3 },
  { movement: M5, score: 1 },
  { movement: M4, score: 5 },
  { movement: M5, score: 2 },
  { movement: M6, score: 4 },
];

export const MR_P2_45s: MovementResult[] = [
  { movement: M4, score: 1 },
  { movement: M5, score: 3 },
  { movement: M4, score: 5 },
  { movement: M5, score: 2 },
  { movement: M4, score: 4 },
  { movement: M5, score: 1 },
  { movement: M4, score: 3 },
  { movement: M5, score: 5 },
];
