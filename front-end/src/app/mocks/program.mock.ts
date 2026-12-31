import { Program } from '../models/program.model';
import { Movement } from '../models/movement.model';
import { DISORDER_MOCKS, GENERAL_DISORDER } from './disorder.mock';

export const MOVEMENT_MOCKS: Movement[] = [
  {
    id: 1,
    name: 'Equilibre sur une jambe',
    image: 'assets/exercices/mvt_13.jpg'
  },
  {
    id: 2,
    name: 'Toucher ses jambes',
    image: 'assets/exercices/mvt_21.jpg'
  },
  {
    id: 3,
    name: 'fente avant',
    image: 'assets/exercices/mvt_20.jpg'
  },
  {
    id: 4,
    name: 'Toucher ses genoux',
    image: 'assets/exercices/mvt_32.jpg'
  },
  {
    id: 5,
    name: 'Croiser jambes et mains',
    image: 'assets/exercices/mvt_40.jpg'
  },
  {
    id: 6,
    name: 'Toucher ses epaules',
    image: 'assets/exercices/mvt_35.jpg'
  },
  {
    id: 7,
    name: 'Lever les bras',
    image: 'assets/exercices/mvt_1.jpg'
  },
  {
    id: 8,
    name: 'Sauter sur place',
    image: 'assets/exercices/mvt_2.jpg'
  },
  {
    id: 9,
    name: 'S\'accroupir',
    image: 'assets/exercices/mvt_3.jpg'
  }
];

export const PROGRAM_MOCKS: Program[] = [
  {
    id: 1,
    name: 'Mini-jeux : Bulles',
    targets: [GENERAL_DISORDER],
    image: 'assets/exercices/bulle.png',
    defaultTime: 15,
    movements: [MOVEMENT_MOCKS[0], MOVEMENT_MOCKS[1]]
  },
  {
    id: 2,
    name: 'Coordination haut-bas',
    targets: [DISORDER_MOCKS[4], DISORDER_MOCKS[1]],
    image: 'assets/exercices/mvt_15.jpg',
    defaultTime: 10,
    movements: [MOVEMENT_MOCKS[2], MOVEMENT_MOCKS[3], MOVEMENT_MOCKS[6]]
  },
  {
    id: 3,
    name: 'Coordination croisée',
    targets: [DISORDER_MOCKS[0], DISORDER_MOCKS[1]],
    image: 'assets/exercices/mvt_26.jpg',
    defaultTime: 10,
    movements: [
      MOVEMENT_MOCKS[4],
      MOVEMENT_MOCKS[5],
      MOVEMENT_MOCKS[6],
      MOVEMENT_MOCKS[7],
      MOVEMENT_MOCKS[8]
    ]
  }
];
