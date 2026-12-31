import { Child } from "../models/child.model";
import { DISORDER_MOCKS } from "./disorder.mock";
import { HISTORY_LEO, HISTORY_MIA, HISTORY_HUGO, HISTORY_KAIS } from "./game.mock";

export const CHILD_MOCKS: Child[] = [
  {
    id: 1,
    firstName: 'Léo',
    pseudo: 'Martin',
    disorders: [DISORDER_MOCKS[0]],
    photo: 'assets/portraits/Portraits_01.png',
    timePerExercice: 15,
    history: HISTORY_LEO,
  },
  {
    id: 2,
    firstName: 'Mia',
    pseudo: 'Bernard',
    disorders: [DISORDER_MOCKS[1], DISORDER_MOCKS[0]],
    timePerExercice: 20,
    history: HISTORY_MIA,
  },
  {
    id: 3,
    firstName: 'Hugo',
    pseudo: 'Dubois',
    photo: 'assets/portraits/Portraits_02.png',
    disorders: [DISORDER_MOCKS[2]],
    history: HISTORY_HUGO,
  },
  {
    id: 4,
    firstName: 'Kais',
    pseudo: 'Triki',
    history: HISTORY_KAIS,
    disorders: [DISORDER_MOCKS[4]],
  }
];
