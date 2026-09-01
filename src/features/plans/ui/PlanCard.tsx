import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Plan } from '../model/plan';
import { getPlanExerciseCount } from '../data/planQueries';
import { colors, fonts, LEVEL_COLORS, radii, shadows, spacing } from '../../../shared/theme/tokens';

type PlanCardProps = {
  plan: Plan;
  onPress: () => void;
};

export function PlanCard({ plan, onPress }: PlanCardProps) {
  const levelColors = LEVEL_COLORS[plan.level];
  const exerciseCount = getPlanExerciseCount(plan);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Abrir plan: ${plan.name}`}
    >
      <View style={styles.topRow}>
        <View style={[styles.levelPill, { backgroundColor: levelColors.background }]}>
          <Text style={[styles.levelText, { color: levelColors.text }]}>{plan.level}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
      </View>
      <Text style={styles.title}>{plan.name}</Text>
      <Text style={styles.description}>{plan.description}</Text>
      <View style={styles.summaryRow}>
        <Ionicons name="calendar-outline" size={16} color={colors.support} />
        <Text style={styles.summary}>{plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} · {exerciseCount} ejercicios</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardPressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  levelPill: { borderRadius: radii.round, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  levelText: { fontSize: 11, fontFamily: fonts.bodyBold },
  title: { marginTop: spacing.md, fontSize: 20, fontFamily: fonts.bodyBold, color: colors.ink },
  description: { marginTop: spacing.sm, fontSize: 14, fontFamily: fonts.body, color: colors.text, lineHeight: 20 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.lg },
  summary: { fontSize: 13, color: colors.support, fontFamily: fonts.bodyBold },
});