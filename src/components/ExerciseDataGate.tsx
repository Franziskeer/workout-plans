import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useExerciseDataContext } from '../context/exerciseData/ExerciseDataProvider';
import { colors, fonts, spacing } from '../theme/tokens';

export function ExerciseDataGate({ children }: { children: ReactNode }) {
  const { isLoading, error, retry } = useExerciseDataContext();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.action} />
        <Text style={styles.message}>Cargando biblioteca de ejercicios…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>No se pudieron cargar los ejercicios</Text>
        <Text style={styles.message}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={retry} accessibilityRole="button">
          <Text style={styles.retryText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.canvas,
  },
  message: {
    marginTop: spacing.md,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 20,
  },
  errorTitle: {
    fontSize: 18,
    fontFamily: fonts.displayBold,
    color: colors.ink,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: spacing.lg,
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.action,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: {
    fontSize: 14,
    fontFamily: fonts.bodyBold,
    color: colors.white,
  },
});
