import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Exercise } from '../model/exercise';
import { getExerciseThumbnail } from '../lib/exerciseMedia';
import { colors, fonts, LEVEL_COLORS, radii, shadows, spacing } from '../../../shared/theme/tokens';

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
      accessibilityLabel={`Abrir ejercicio: ${exercise.name}`}
      onPress={onPress}
    >
      <Image source={{ uri: getExerciseThumbnail(exercise) }} style={styles.thumbnail} resizeMode="cover" />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.badgeRow}>
            <View style={[styles.badgePill, styles.categoryPill]}>
              <Text style={styles.categoryPillText}>{exercise.category}</Text>
            </View>
            <View style={[styles.badgePill, { backgroundColor: levelColors.background }]}>
              <Text style={[styles.badgePillText, { color: levelColors.text }]}>{exercise.level}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </View>

        <Text style={styles.cardTitle}>{exercise.name}</Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {exercise.description}
        </Text>
        <View style={styles.footer}>
          <View style={[styles.badgePill, styles.equipmentPill]}>
            <Text style={styles.equipmentPillText} numberOfLines={1}>{exercise.equipment}</Text>
          </View>
          <Text style={styles.focus} numberOfLines={1}>{exercise.focus}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadows.card,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  thumbnail: {
    width: '100%',
    height: 156,
    backgroundColor: colors.surfaceMuted,
  },
  content: {
    padding: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    marginTop: spacing.md,
    fontSize: 18,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  badgePill: {
    borderRadius: radii.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgePillText: {
    fontSize: 11,
    fontFamily: fonts.bodyBold,
  },
  categoryPill: {
    backgroundColor: colors.actionSoft,
  },
  categoryPillText: {
    fontSize: 11,
    fontFamily: fonts.bodyBold,
    color: colors.actionPressed,
  },
  equipmentPill: {
    maxWidth: '52%',
    backgroundColor: colors.surfaceMuted,
  },
  equipmentPillText: {
    fontSize: 11,
    fontFamily: fonts.bodyBold,
    color: colors.text,
  },
  cardDescription: {
    marginTop: spacing.sm,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  focus: {
    flex: 1,
    fontSize: 13,
    fontFamily: fonts.bodyBold,
    color: colors.support,
    textAlign: 'right',
  },
});
