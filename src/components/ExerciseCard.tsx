import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Exercise } from '../data/exercises';

type ExerciseCardProps = {
  exercise: Exercise;
  onPress?: () => void;
};

export function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      onPress={onPress}
    >
      <View style={styles.row}>
        <Text style={styles.cardTitle}>{exercise.name}</Text>
        <Text style={styles.badge}>{exercise.category}</Text>
      </View>

      <Text style={styles.cardDescription}>{exercise.description}</Text>
      <Text style={styles.focus}>Enfoque: {exercise.focus}</Text>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>Nivel: {exercise.level}</Text>
        <Text style={styles.meta}>{exercise.sets}</Text>
      </View>

      <Text style={styles.meta}>Repeticiones: {exercise.reps}</Text>
      <Text style={styles.meta}>Peso inicial: {exercise.weight}</Text>
      <Text style={styles.meta}>Objetivo: {exercise.goal}</Text>
      <Text style={styles.caution}>Precaución: {exercise.caution}</Text>
      <Text style={styles.source}>Fuente: {exercise.source}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#94a3b8',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    flex: 1,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563eb',
  },
  cardDescription: {
    marginTop: 8,
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  focus: {
    marginTop: 6,
    fontSize: 13,
    color: '#2563eb',
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  meta: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 18,
  },
  caution: {
    marginTop: 8,
    fontSize: 12,
    color: '#b45309',
    fontWeight: '600',
  },
  source: {
    marginTop: 6,
    fontSize: 11,
    color: '#94a3b8',
  },
});
