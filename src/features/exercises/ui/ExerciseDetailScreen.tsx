import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { Image, Linking, Platform, ScrollView, StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { LibraryStackParamList, PlansStackParamList } from '../../../app/navigation/types';
import { useExercise } from '../hooks/useExercise';
import { getExerciseMedia } from '../lib/exerciseMedia';
import { colors, fonts, LEVEL_COLORS, radii, shadows, spacing } from '../../../shared/theme/tokens';

type ExerciseDetailRouteProp =
  | RouteProp<LibraryStackParamList, 'ExerciseDetail'>
  | RouteProp<PlansStackParamList, 'ExerciseDetail'>;
type ExerciseDetailNavigationProp =
  | NativeStackNavigationProp<LibraryStackParamList, 'ExerciseDetail'>
  | NativeStackNavigationProp<PlansStackParamList, 'ExerciseDetail'>;

function MediaImage({ uri, label, large }: { uri: string; label: string; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const imageStyle = [styles.mediaImage, large && styles.mediaImageLarge];

  return (
    <View style={styles.mediaItem}>
      {failed ? (
        <View style={[imageStyle, styles.mediaImageFallback]}>
          <Text style={styles.mediaFallbackText}>Imagen no disponible</Text>
        </View>
      ) : (
        <Image
          source={{ uri }}
          style={imageStyle}
          resizeMode={large ? 'contain' : 'cover'}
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
  const exercise = useExercise(route.params.exerciseId);

  if (!exercise) {
    return (
      <View style={styles.container}>
        <View style={styles.safeArea}>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Volver"
          >
            <Ionicons name="arrow-back" size={20} color={colors.ink} />
            <Text style={styles.backText}>Volver</Text>
          </Pressable>
        </View>
        <Text style={styles.sourceText}>No se encontró el ejercicio.</Text>
      </View>
    );
  }

  const levelColors = LEVEL_COLORS[exercise.level];
  const media = getExerciseMedia(exercise);

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <Ionicons name="arrow-back" size={20} color={colors.ink} />
          <Text style={styles.backText}>Volver</Text>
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
            {media.items.map((item) => (
              <MediaImage key={item.uri} uri={item.uri} label={item.label} large={media.items.length === 1} />
            ))}
          </View>
          <Pressable style={styles.mediaCreditButton} onPress={() => Linking.openURL(media.creditUrl)} accessibilityRole="link" accessibilityLabel="Abrir fuente de las imágenes">
            <Text style={styles.mediaCredit}>{media.credit}</Text>
            <Ionicons name="open-outline" size={14} color={colors.action} />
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
          <View style={styles.cautionTitleRow}>
            <Ionicons name="alert-circle-outline" size={19} color={colors.warning} />
            <Text style={styles.cautionTitle}>Precauciones</Text>
          </View>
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
    backgroundColor: colors.canvas,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    minHeight: 44,
    paddingHorizontal: spacing.xl,
  },
  backText: {
    fontSize: 14,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  safeArea: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 20 : 0,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  headerCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    padding: spacing.xl,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  title: {
    fontSize: 24,
    fontFamily: fonts.displayBold,
    color: colors.ink,
    lineHeight: 30,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  badgePill: {
    borderRadius: radii.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  badgePillText: {
    fontSize: 12,
    fontFamily: fonts.bodyBold,
  },
  categoryPill: {
    backgroundColor: colors.actionSoft,
  },
  categoryPillText: {
    fontSize: 12,
    fontFamily: fonts.bodyBold,
    color: colors.actionPressed,
  },
  equipmentPill: {
    backgroundColor: colors.surfaceMuted,
  },
  equipmentPillText: {
    fontSize: 12,
    fontFamily: fonts.bodyBold,
    color: colors.text,
  },
  description: {
    marginTop: spacing.md,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    padding: spacing.lg,
    marginTop: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  sectionText: {
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  instructionIndex: {
    width: 22,
    height: 22,
    borderRadius: radii.round,
    backgroundColor: colors.action,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instructionIndexText: {
    fontSize: 11,
    fontFamily: fonts.bodyExtraBold,
    color: colors.white,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.medium,
    paddingVertical: spacing.sm,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontFamily: fonts.bodyBold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 13,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
    textAlign: 'center',
  },
  cautionSection: {
    backgroundColor: colors.warningSoft,
    borderColor: colors.warning,
  },
  cautionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  cautionTitle: {
    fontSize: 16,
    fontFamily: fonts.bodyBold,
    color: colors.warning,
    marginBottom: spacing.xs,
  },
  cautionText: {
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.warning,
    lineHeight: 20,
  },
  sourceText: {
    marginTop: spacing.md,
    fontSize: 12,
    fontFamily: fonts.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  mediaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  mediaItem: {
    flex: 1,
  },
  mediaImage: {
    width: '100%',
    height: 150,
    borderRadius: radii.medium,
    backgroundColor: colors.surfaceMuted,
  },
  mediaImageLarge: {
    height: 240,
  },
  mediaImageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  mediaFallbackText: {
    fontSize: 12,
    fontFamily: fonts.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  mediaCaption: {
    marginTop: spacing.xs,
    fontSize: 12,
    fontFamily: fonts.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  mediaCreditButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.md,
    minHeight: 32,
  },
  mediaCredit: {
    fontSize: 12,
    fontFamily: fonts.bodyBold,
    color: colors.action,
  },
  backButtonPressed: {
    opacity: 0.7,
  },
});
