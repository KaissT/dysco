import { Disorder } from "./disorder.model";
import { Program } from "./program.model";
import { Game } from "./game.model";

export interface Child {
  id: number;
  firstName: string;
  pseudo: string;
  disorders: number[];
  photo?: string;
  programs?: Program[];
  timePerExercice?: number;
  history?: Game[];
}
