import { Disorder } from "../models/disorder.model";

export const GENERAL_DISORDER: Disorder = { id: 0, name: 'Mini-jeu', hidden: true };

export const DISORDER_MOCKS: Disorder[] = [
    GENERAL_DISORDER,
  { id: 1, name: 'TDAH' },
  { id: 3, name: 'Dyspraxie' },
  { id: 4, name: 'Dysgraphie' },
  { id: 5, name: 'Troubles Moteurs' }
];
