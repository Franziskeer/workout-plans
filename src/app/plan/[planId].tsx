import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExerciseCard } from '../../components/ExerciseCard';
import { usePlanCatalog } from '../../hooks/usePlanCatalog';
import { getPlan, getPlanDaysWithExercises, getPlanExerciseCount } from '../../data/plans/repository';
import { colors, fonts, LEVEL_COLORS, radii, spacing } from '../../theme/tokens';

type PlanDetailParams = {
  planId: string;
};

function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Volver"
    >
      <Ionicons name="arrow-back" size={20} color={colors.ink} />
      <Text style={styles.backText}>Volver</Text>
    </Pressable>
  );
}

export default function PlanDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { planId: planIdParam } = useLocalSearchParams<PlanDetailParams>();
  const planId = Array.isArray(planIdParam) ? planIdParam[0] : planIdParam;
  const plan = planId ? getPlan(planId) : undefined;
  const { resolveExercise } = usePlanCatalog();

  if (!plan) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <BackButton onPress={() => router.back()} />
        <Text style={styles.emptyText}>No se encontró el plan.</Text>
      </View>
    );
  }

  const levelColors = LEVEL_COLORS[plan.level];
  const planDays = getPlanDaysWithExercises(plan, resolveExercise);
  const exerciseCount = getPlanExerciseCount(plan);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={() => router.back()} />

        <View style={styles.header}>
          <View style={[styles.levelPill, { backgroundColor: levelColors.background }]}>
            <Text style={[styles.levelText, { color: levelColors.text }]}>{plan.level}</Text>
          </View>
          <Text style={styles.title}>{plan.name}</Text>
          <Text style={styles.meta}>
            {plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} · {exerciseCount} ejercicios
          </Text>
          <Text style={styles.description}>{plan.description}</Text>
        </View>

        {planDays.map((day) => (
          <View key={day.name} style={styles.daySection}>
            <Text style={styles.dayTitle}>{day.name}</Text>
            <Text style={styles.dayFocus}>{day.focus}</Text>
            {day.exercises.map(({ exercise, sets, reps }, index) => (
              <ExerciseCard
                key={`${day.name}-${exercise.id}-${index}`}
                exercise={exercise}
                dose={`${sets} × ${reps}`}
                onPress={() => router.push(`/exercise/${exercise.id}`)}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    minHeight: 44,
    marginBottom: spacing.md,
  },
  backButtonPressed: { opacity: 0.7 },
  backText: { fontSize: 14, fontFamily: fonts.bodyBold, color: colors.ink },
  header: {
    marginBottom: spacing.xl,
  },
  levelPill: {
    alignSelf: 'flex-start',
    borderRadius: radii.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  levelText: { fontSize: 11, fontFamily: fonts.bodyBold },
  title: {
    marginTop: spacing.md,
    fontSize: 30,
    fontFamily: fonts.displayBlack,
    color: colors.ink,
    lineHeight: 36,
  },
  meta: {
    marginTop: spacing.sm,
    fontSize: 13,
    fontFamily: fonts.bodyBold,
    color: colors.support,
  },
  description: {
    marginTop: spacing.md,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 21,
  },
  daySection: {
    marginBottom: spacing.lg,
  },
  dayTitle: {
    fontSize: 17,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  dayFocus: {
    marginTop: 2,
    marginBottom: spacing.sm,
    fontSize: 13,
    fontFamily: fonts.body,
    color: colors.textMuted,
  },
  emptyText: {
    margin: spacing.xl,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.textMuted,
  },
});
