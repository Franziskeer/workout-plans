// Rutas del stack principal. Cuando lleguen los planes de ejercicio,
// se pueden sumar aquí (p. ej. 'Plans', 'PlanDetail') o mover a un
// navegador propio (tabs/stack anidado) sin tocar las pantallas actuales.
export type RootStackParamList = {
  Library: undefined;
  ExerciseDetail: { exerciseId: string };
};
