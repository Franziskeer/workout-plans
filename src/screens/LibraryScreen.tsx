import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ExerciseCard } from '../components/ExerciseCard';
import { exercises, type ExerciseCategory } from '../data/exercises';

const categories: Array<'Todas' | ExerciseCategory> = ['Todas', 'Movilidad', 'Fuerza', 'Cardio'];

type LibraryScreenProps = {
  onOpenExercise: (exerciseId: string) => void;
};

export function LibraryScreen({ onOpenExercise }: LibraryScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | ExerciseCategory>('Todas');

  const filteredExercises = useMemo(() => {
    if (selectedCategory === 'Todas') {
      return exercises;
    }

    return exercises.filter((exercise) => exercise.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Biblioteca</Text>
        <Text style={styles.subtitle}>Base de conocimiento para crear planes de ejercicios sencillos.</Text>
      </View>

      <View style={styles.filters}>
        {categories.map((category) => {
          const isActive = category === selectedCategory;

          return (
            <Pressable
              key={category}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{category}</Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ExerciseCard exercise={item} onPress={() => onOpenExercise(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 56,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  filterChip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#e2e8f0',
    marginRight: 8,
    marginBottom: 8,
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#ffffff',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
});
