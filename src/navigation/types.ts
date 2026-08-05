import type { NavigatorScreenParams } from '@react-navigation/native';

// ExerciseDetail se usa tal cual (mismo componente, mismos params) dentro de
// dos stacks distintos (Biblioteca y Planes), por eso su forma de params
// vive acá como un tipo compartido en vez de duplicarla en cada stack.
export type ExerciseDetailParams = { exerciseId: string };

export type LibraryStackParamList = {
  Library: undefined;
  ExerciseDetail: ExerciseDetailParams;
};

export type PlansStackParamList = {
  Plans: undefined;
  PlanDetail: { planId: string };
  ExerciseDetail: ExerciseDetailParams;
};

// Navegador raíz: pestañas abajo, cada una con su propio stack interno para
// poder navegar a detalles sin perder la pestaña activa.
export type RootTabParamList = {
  BibliotecaTab: NavigatorScreenParams<LibraryStackParamList>;
  PlanesTab: NavigatorScreenParams<PlansStackParamList>;
};
