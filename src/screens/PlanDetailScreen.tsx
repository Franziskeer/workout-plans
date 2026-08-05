import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { LEVEL_COLORS } from '../models/exercise';
import type { PlansStackParamList } from '../navigation/types';
import { getPlan, getPlanDaysWithExercises, getPlanExerciseCount } from '../services/planService';

type PlanDetailRouteProp = RouteProp<PlansStackParamList, 'PlanDetail'>;
type PlanDetailNavigationProp = NativeStackNavigationProp<PlansStackParamList, 'PlanDetail'>;

export function PlanDetailScreen() {
  const navigation = useNavigation<PlanDetailNavigationProp>();
  const route = useRoute<PlanDetailRouteProp>();
  const plan = getPlan(route.params.planId);

  if (!plan) {
    return (
      <View style={styles.container}>
        <View style={styles.safeArea}><Pressable style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backText}>← Volver</Text></Pressable></View>
        <Text style={styles.emptyText}>No se encontró el plan.</Text>
      </View>
    );
  }

  const levelColors = LEVEL_COLORS[plan.level];
  const planDays = getPlanDaysWithExercises(plan);

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        <Pressable style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]} onPress={() => navigation.goBack()} accessibilityRole="button">
          <Text style={styles.backText}>← Volver</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={[styles.levelPill, { backgroundColor: levelColors.background }]}><Text style={[styles.levelText, { color: levelColors.text }]}>{plan.level}</Text></View>
          <Text style={styles.title}>{plan.name}</Text>
          <Text style={styles.description}>{plan.description}</Text>
          <Text style={styles.summary}>{plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} · {getPlanExerciseCount(plan)} ejercicios</Text>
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
                  <Text style={styles.exerciseDose}>{planExercise.sets} × {planExercise.reps}</Text>
                </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  safeArea: { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 20 : 0 },
  backButton: { alignSelf: 'flex-start', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 },
  backButtonPressed: { opacity: 0.7 },
  backText: { fontSize: 16, color: '#2563eb', fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingBottom: 28 },
  header: { backgroundColor: '#ffffff', borderRadius: 8, padding: 20, borderWidth: 1, borderColor: '#e2e8f0' },
  levelPill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  levelText: { fontSize: 12, fontWeight: '700' },
  title: { marginTop: 12, fontSize: 24, fontWeight: '800', color: '#0f172a', letterSpacing: -0.3 },
  description: { marginTop: 8, fontSize: 14, color: '#475569', lineHeight: 20 },
  summary: { marginTop: 12, fontSize: 13, fontWeight: '700', color: '#2563eb' },
  daySection: { marginTop: 12, backgroundColor: '#ffffff', borderRadius: 8, padding: 16, borderWidth: 1, borderColor: '#e2e8f0' },
  dayName: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  dayFocus: { marginTop: 2, marginBottom: 10, fontSize: 13, color: '#64748b' },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: '#e2e8f0', paddingVertical: 12 },
  exerciseRowPressed: { opacity: 0.65 },
  exerciseIndex: { width: 22, height: 22, borderRadius: 11, overflow: 'hidden', textAlign: 'center', textAlignVertical: 'center', backgroundColor: '#dbeafe', color: '#1d4ed8', fontSize: 11, fontWeight: '800' },
  exerciseInfo: { flex: 1 },
  exerciseName: { fontSize: 14, color: '#0f172a', fontWeight: '700' },
  exerciseFocus: { marginTop: 2, fontSize: 12, color: '#64748b' },
  exerciseDose: { maxWidth: 76, fontSize: 12, fontWeight: '700', color: '#2563eb', textAlign: 'right' },
  emptyText: { margin: 20, fontSize: 14, color: '#64748b' },
});