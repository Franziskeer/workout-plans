import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { PlansStackParamList } from '../../../app/navigation/types';
import { usePlanCatalog } from '../../exercises/hooks/usePlanCatalog';
import { getPlan, getPlanDaysWithExercises, getPlanExerciseCount } from '../data/planQueries';
import { colors, fonts, LEVEL_COLORS, radii, shadows, spacing } from '../../../shared/theme/tokens';

type PlanDetailRouteProp = RouteProp<PlansStackParamList, 'PlanDetail'>;
type PlanDetailNavigationProp = NativeStackNavigationProp<PlansStackParamList, 'PlanDetail'>;

export function PlanDetailScreen() {
  const navigation = useNavigation<PlanDetailNavigationProp>();
  const route = useRoute<PlanDetailRouteProp>();
  const plan = getPlan(route.params.planId);
  const { exercises: planCatalogExercises } = usePlanCatalog();

  if (!plan) {
    return (
      <View style={styles.container}>
        <View style={styles.safeArea}><Pressable style={styles.backButton} onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Volver"><Ionicons name="arrow-back" size={20} color={colors.ink} /><Text style={styles.backText}>Volver</Text></Pressable></View>
        <Text style={styles.emptyText}>No se encontró el plan.</Text>
      </View>
    );
  }

  const levelColors = LEVEL_COLORS[plan.level];
  const planDays = getPlanDaysWithExercises(plan, planCatalogExercises);

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        <Pressable style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]} onPress={() => navigation.goBack()} accessibilityRole="button">
          <Ionicons name="arrow-back" size={20} color={colors.ink} />
          <Text style={styles.backText}>Volver</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={[styles.levelPill, { backgroundColor: levelColors.background }]}><Text style={[styles.levelText, { color: levelColors.text }]}>{plan.level}</Text></View>
          <Text style={styles.title}>{plan.name}</Text>
          <Text style={styles.description}>{plan.description}</Text>
          <View style={styles.summaryRow}>
            <Ionicons name="calendar-outline" size={16} color={colors.support} />
            <Text style={styles.summary}>{plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} · {getPlanExerciseCount(plan)} ejercicios</Text>
          </View>
        </View>

        {planDays.map((day) => (
          <View key={day.name} style={styles.daySection}>
            <Text style={styles.dayName}>{day.name}</Text>
            <Text style={styles.dayFocus}>{day.focus}</Text>
            {day.exercises.map(({ exercise, ...planExercise }, index) => (
                <Pressable key={planExercise.exerciseId} style={({ pressed }) => [styles.exerciseRow, pressed && styles.exerciseRowPressed]} onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: exercise.id })} accessibilityRole="button">
                  <Text style={styles.exerciseIndex}>{index + 1}</Text>
                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseFocus}>{exercise.focus}</Text>
                  </View>
                  <View style={styles.exerciseMeta}>
                    <Text style={styles.exerciseDose}>{planExercise.sets} × {planExercise.reps}</Text>
                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                  </View>
                </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  safeArea: { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 20 : 0 },
  backButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.xl },
  backButtonPressed: { opacity: 0.7 },
  backText: { fontSize: 14, fontFamily: fonts.bodyBold, color: colors.ink },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  header: { backgroundColor: colors.surface, borderRadius: radii.medium, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, ...shadows.card },
  levelPill: { alignSelf: 'flex-start', borderRadius: radii.round, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  levelText: { fontSize: 12, fontFamily: fonts.bodyBold },
  title: { marginTop: spacing.md, fontSize: 24, fontFamily: fonts.displayBold, color: colors.ink, lineHeight: 30 },
  description: { marginTop: spacing.sm, fontSize: 14, fontFamily: fonts.body, color: colors.text, lineHeight: 20 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.lg },
  summary: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.support },
  daySection: { marginTop: spacing.md, backgroundColor: colors.surface, borderRadius: radii.medium, padding: spacing.lg, borderWidth: 1, borderColor: colors.border },
  dayName: { fontSize: 18, fontFamily: fonts.bodyBold, color: colors.ink },
  dayFocus: { marginTop: 2, marginBottom: spacing.sm, fontSize: 13, fontFamily: fonts.body, color: colors.textMuted },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, paddingVertical: spacing.md },
  exerciseRowPressed: { opacity: 0.65 },
  exerciseIndex: { width: 24, height: 24, borderRadius: radii.round, overflow: 'hidden', textAlign: 'center', textAlignVertical: 'center', backgroundColor: colors.actionSoft, color: colors.actionPressed, fontSize: 11, fontFamily: fonts.bodyExtraBold },
  exerciseInfo: { flex: 1 },
  exerciseName: { fontSize: 14, color: colors.ink, fontFamily: fonts.bodyBold },
  exerciseFocus: { marginTop: 2, fontSize: 12, fontFamily: fonts.body, color: colors.textMuted },
  exerciseMeta: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  exerciseDose: { maxWidth: 76, fontSize: 12, fontFamily: fonts.bodyBold, color: colors.support, textAlign: 'right' },
  emptyText: { margin: spacing.xl, fontSize: 14, fontFamily: fonts.body, color: colors.textMuted },
});