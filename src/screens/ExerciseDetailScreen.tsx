import { Platform, ScrollView, StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';
import type { Exercise } from '../data/exercises';

type ExerciseDetailScreenProps = {
  exercise: Exercise;
  onBack: () => void;
};

export function ExerciseDetailScreen({ exercise, onBack }: ExerciseDetailScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={onBack}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>← Volver</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>{exercise.name}</Text>
          <Text style={styles.badge}>{exercise.category}</Text>
          <Text style={styles.description}>{exercise.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Objetivo</Text>
          <Text style={styles.sectionText}>{exercise.goal}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enfoque</Text>
          <Text style={styles.sectionText}>{exercise.focus}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrucciones</Text>
          {exercise.instructions.map((instruction, index) => (
            <Text key={`${exercise.id}-${index}`} style={styles.listItem}>
              • {instruction}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plan sugerido</Text>
          <Text style={styles.sectionText}>Series: {exercise.sets}</Text>
          <Text style={styles.sectionText}>Repeticiones: {exercise.reps}</Text>
          <Text style={styles.sectionText}>Peso inicial: {exercise.weight}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Precauciones</Text>
          <Text style={styles.sectionText}>{exercise.caution}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  backButton: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  backText: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '700',
  },
  safeArea: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 20 : 0,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#94a3b8',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  badge: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
    color: '#2563eb',
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  listItem: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginTop: 6,
  },
  backButtonPressed: {
    opacity: 0.7,
  },
});
