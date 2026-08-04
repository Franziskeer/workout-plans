import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LEVEL_COLORS, type Exercise } from '../models/exercise';
import { getExerciseImages } from '../services/exerciseService';

type ExerciseCardProps = {
  exercise: Exercise;
  onPress?: () => void;
};

export function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  const levelColors = LEVEL_COLORS[exercise.level];

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      onPress={onPress}
    >
      <Image source={{ uri: getExerciseImages(exercise.id)[0] }} style={styles.thumbnail} resizeMode="cover" />

      <Text style={styles.cardTitle}>{exercise.name}</Text>

      <View style={styles.badgeRow}>
        <View style={[styles.badgePill, styles.categoryPill]}>
          <Text style={styles.categoryPillText}>{exercise.category}</Text>
        </View>
        <View style={[styles.badgePill, { backgroundColor: levelColors.background }]}>
          <Text style={[styles.badgePillText, { color: levelColors.text }]}>{exercise.level}</Text>
        </View>
        <View style={[styles.badgePill, styles.equipmentPill]}>
          <Text style={styles.equipmentPillText}>{exercise.equipment}</Text>
        </View>
      </View>

      <Text style={styles.cardDescription} numberOfLines={2}>
        {exercise.description}
      </Text>
      <Text style={styles.focus} numberOfLines={1}>
        Enfoque: {exercise.focus}
      </Text>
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
  thumbnail: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  badgePill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgePillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  categoryPill: {
    backgroundColor: '#dbeafe',
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  equipmentPill: {
    backgroundColor: '#e2e8f0',
  },
  equipmentPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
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
});
