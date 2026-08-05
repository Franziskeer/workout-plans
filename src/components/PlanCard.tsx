import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LEVEL_COLORS } from '../models/exercise';
import type { Plan } from '../models/plan';
import { getPlanExerciseCount } from '../services/planService';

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
    >
      <View style={styles.topRow}>
        <View style={[styles.levelPill, { backgroundColor: levelColors.background }]}>
          <Text style={[styles.levelText, { color: levelColors.text }]}>{plan.level}</Text>
        </View>
        <Text style={styles.summary}>{plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} · {exerciseCount} ejercicios</Text>
      </View>
      <Text style={styles.title}>{plan.name}</Text>
      <Text style={styles.description}>{plan.description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardPressed: { opacity: 0.82 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  levelPill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  levelText: { fontSize: 11, fontWeight: '700' },
  summary: { flex: 1, textAlign: 'right', fontSize: 12, color: '#64748b', fontWeight: '600' },
  title: { marginTop: 12, fontSize: 18, fontWeight: '800', color: '#0f172a' },
  description: { marginTop: 6, fontSize: 14, color: '#475569', lineHeight: 20 },
});