import { Program } from "./program.model";
import { MovementResult } from "./movement-result.model";

export interface Game {
  id?: number
  program: Program
  date: Date
  score: number
  scoreMax: number
  timer: number  
  movementResults: MovementResult[]
}
