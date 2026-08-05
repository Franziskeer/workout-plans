import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ExerciseCard } from '../components/ExerciseCard';
import type { ExerciseCategory } from '../models/exercise';
import type { LibraryStackParamList } from '../navigation/types';
import { getExercises } from '../services/exerciseService';

const exercises = getExercises();
const categories: Array<'Todas' | ExerciseCategory> = [
  'Todas',
  ...Array.from(new Set(exercises.map((exercise) => exercise.category))).sort(),
];

type LibraryScreenNavigationProp = NativeStackNavigationProp<LibraryStackParamList, 'Library'>;

export function LibraryScreen() {
  const navigation = useNavigation<LibraryScreenNavigationProp>();
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | ExerciseCategory>('Todas');
  const [search, setSearch] = useState('');

  const filteredExercises = useMemo(() => {
    const query = search.trim().toLowerCase();

    return exercises.filter((exercise) => {
      const matchesCategory = selectedCategory === 'Todas' || exercise.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        exercise.name.toLowerCase().includes(query) ||
        exercise.focus.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Biblioteca</Text>
        <Text style={styles.subtitle}>Base de conocimiento para crear planes de ejercicios sencillos.</Text>
      </View>

      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o músculo..."
          placeholderTextColor="#94a3b8"
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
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

      <Text style={styles.resultsCount}>
        {filteredExercises.length} {filteredExercises.length === 1 ? 'ejercicio' : 'ejercicios'}
      </Text>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>No encontramos ejercicios con esos filtros.</Text>
        }
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: item.id })}
          />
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
  searchWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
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
  resultsCount: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  emptyText: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 14,
    color: '#94a3b8',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
});
