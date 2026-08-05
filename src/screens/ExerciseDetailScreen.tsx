import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { Image, Linking, Platform, ScrollView, StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';
import { LEVEL_COLORS } from '../models/exercise';
import type { LibraryStackParamList, PlansStackParamList } from '../navigation/types';
import { EXERCISE_MEDIA_CREDIT, getExerciseImages, getExercises } from '../services/exerciseService';

type ExerciseDetailRouteProp =
  | RouteProp<LibraryStackParamList, 'ExerciseDetail'>
  | RouteProp<PlansStackParamList, 'ExerciseDetail'>;
type ExerciseDetailNavigationProp =
  | NativeStackNavigationProp<LibraryStackParamList, 'ExerciseDetail'>
  | NativeStackNavigationProp<PlansStackParamList, 'ExerciseDetail'>;

function MediaImage({ uri, label }: { uri: string; label: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.mediaItem}>
      {failed ? (
        <View style={[styles.mediaImage, styles.mediaImageFallback]}>
          <Text style={styles.mediaFallbackText}>Imagen no disponible</Text>
        </View>
      ) : (
        <Image
          source={{ uri }}
          style={styles.mediaImage}
          resizeMode="cover"
          onError={() => setFailed(true)}
        />
      )}
      <Text style={styles.mediaCaption}>{label}</Text>
    </View>
  );
}

export function ExerciseDetailScreen() {
  const navigation = useNavigation<ExerciseDetailNavigationProp>();
  const route = useRoute<ExerciseDetailRouteProp>();
  const exercise = getExercises().find((item) => item.id === route.params.exerciseId);

  if (!exercise) {
    return (
      <View style={styles.container}>
        <View style={styles.safeArea}>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
          >
            <Text style={styles.backText}>← Volver</Text>
          </Pressable>
        </View>
        <Text style={styles.sourceText}>No se encontró el ejercicio.</Text>
      </View>
    );
  }

  const levelColors = LEVEL_COLORS[exercise.level];
  const [startImage, endImage] = getExerciseImages(exercise.id);

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>← Volver</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>{exercise.name}</Text>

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

          <Text style={styles.description}>{exercise.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cómo se ve</Text>
          <View style={styles.mediaRow}>
            <MediaImage uri={startImage} label="Posición inicial" />
            <MediaImage uri={endImage} label="Posición final" />
          </View>
          <Pressable onPress={() => Linking.openURL('https://github.com/yuhonas/free-exercise-db')}>
            <Text style={styles.mediaCredit}>{EXERCISE_MEDIA_CREDIT} · ver fuente</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Objetivo</Text>
          <Text style={styles.sectionText}>{exercise.goal}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enfoque muscular</Text>
          <Text style={styles.sectionText}>{exercise.focus}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrucciones</Text>
          {exercise.instructions.map((instruction, index) => (
            <View key={`${exercise.id}-${index}`} style={styles.instructionRow}>
              <View style={styles.instructionIndex}>
                <Text style={styles.instructionIndexText}>{index + 1}</Text>
              </View>
              <Text style={styles.instructionText}>{instruction}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plan sugerido</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Series</Text>
              <Text style={styles.statValue}>{exercise.sets}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Repeticiones</Text>
              <Text style={styles.statValue}>{exercise.reps}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Peso</Text>
              <Text style={styles.statValue}>{exercise.weight}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.cautionSection]}>
          <Text style={styles.cautionTitle}>⚠️ Precauciones</Text>
          <Text style={styles.cautionText}>{exercise.caution}</Text>
        </View>

        <Text style={styles.sourceText}>Fuente: {exercise.source}</Text>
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
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  badgePill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgePillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  categoryPill: {
    backgroundColor: '#dbeafe',
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  equipmentPill: {
    backgroundColor: '#e2e8f0',
  },
  equipmentPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  description: {
    marginTop: 12,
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
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 10,
  },
  instructionIndex: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  instructionIndexText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ffffff',
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  cautionSection: {
    backgroundColor: '#fffbeb',
    borderColor: '#fde68a',
  },
  cautionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400e',
    marginBottom: 6,
  },
  cautionText: {
    fontSize: 14,
    color: '#92400e',
    lineHeight: 20,
  },
  sourceText: {
    marginTop: 14,
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  mediaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  mediaItem: {
    flex: 1,
  },
  mediaImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  mediaImageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  mediaFallbackText: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  mediaCaption: {
    marginTop: 6,
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
  mediaCredit: {
    marginTop: 12,
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },
  backButtonPressed: {
    opacity: 0.7,
  },
});
