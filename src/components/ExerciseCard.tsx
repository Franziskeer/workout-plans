import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Exercise } from '../data/exercises';

type ExerciseCardProps = {
  exercise: Exercise;
};

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
    >
      <View style={styles.row}>
        <Text style={styles.cardTitle}>{exercise.name}</Text>
        <Text style={styles.badge}>{exercise.category}</Text>
      </View>
      <Text style={styles.cardDescription}>{exercise.description}</Text>
      <Text style={styles.level}>Nivel: {exercise.level}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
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
    fontSize: 18,
    fontWeight: '600',
    color: '#102542',
    flex: 1,
  },
  badge: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '700',
    color: '#3b82f6',
  },
  cardDescription: {
    marginTop: 8,
    fontSize: 14,
    color: '#4b5d78',
  },
  level: {
    marginTop: 8,
    fontSize: 12,
    color: '#64748b',
  },
});
