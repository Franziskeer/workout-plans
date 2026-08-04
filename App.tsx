import { useState } from 'react';
import { StatusBar as RNStatusBar } from 'react-native';
import { exercises } from './src/data/exercises';
import { ExerciseDetailScreen } from './src/screens/ExerciseDetailScreen';
import { LibraryScreen } from './src/screens/LibraryScreen';

export default function App() {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);

  const selectedExercise = exercises.find((exercise) => exercise.id === selectedExerciseId) ?? null;

  const openExercise = (exerciseId: string) => {
    setSelectedExerciseId(exerciseId);
  };

  const goBack = () => {
    setSelectedExerciseId(null);
  };

  return (
    <>
      <RNStatusBar barStyle="dark-content" backgroundColor="#f8fafc" translucent={false} />
      {selectedExercise ? (
        <ExerciseDetailScreen exercise={selectedExercise} onBack={goBack} />
      ) : (
        <LibraryScreen onOpenExercise={openExercise} />
      )}
    </>
  );
}
