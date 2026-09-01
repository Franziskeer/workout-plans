import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Exercise } from '../models/exercise';
import { getExerciseThumbnail } from '../lib/exerciseMedia';
import { colors, fonts, radii, shadows, spacing } from '../theme/tokens';

type ExerciseCardProps = {
  exercise: Exercise;
  onPress?: () => void;
  dose?: string;
  style?: StyleProp<ViewStyle>;
};

export const ExerciseCard = memo(function ExerciseCard({ exercise, onPress, dose, style }: ExerciseCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed, style]}
      accessibilityRole="button"
      accessibilityLabel={`Abrir ejercicio: ${exercise.name}`}
      onPress={onPress}
    >
      <View style={styles.thumbnailFrame}>
        <Image
          source={{ uri: getExerciseThumbnail(exercise) }}
          style={styles.thumbnailImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {exercise.name}
        </Text>

        <View style={styles.badgeRow}>
          <View style={[styles.badgePill, styles.categoryPill]}>
            <Text style={styles.categoryPillText}>{exercise.category}</Text>
          </View>
        </View>

        <Text style={styles.meta} numberOfLines={1}>
          {dose ? `${dose} · ${exercise.equipment}` : `${exercise.equipment} · ${exercise.focus}`}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={styles.chevron} />
    </Pressable>
  );
});

const THUMBNAIL_SIZE = 76;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    paddingRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  thumbnailFrame: {
    width: THUMBNAIL_SIZE,
    height: THUMBNAIL_SIZE,
    borderRadius: radii.medium,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
    lineHeight: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  badgePill: {
    borderRadius: radii.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  categoryPill: {
    backgroundColor: colors.actionSoft,
  },
  categoryPillText: {
    fontSize: 10,
    fontFamily: fonts.bodyBold,
    color: colors.actionPressed,
  },
  meta: {
    fontSize: 12,
    fontFamily: fonts.body,
    color: colors.textMuted,
    lineHeight: 16,
  },
  chevron: {
    flexShrink: 0,
  },
});
