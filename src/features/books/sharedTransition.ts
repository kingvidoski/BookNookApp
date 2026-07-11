import { Easing } from 'react-native-reanimated';

export const BOOK_COVER_TRANSITION_MS = 700;

export const bookCoverEasing = Easing.bezier(0.22, 1, 0.36, 1);

export type CoverSourceLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};
