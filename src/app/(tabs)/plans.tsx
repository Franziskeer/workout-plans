import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { PlanCard } from '../../components/PlanCard';
import { getPlans } from '../../data/plans/repository';
import { colors, fonts, spacing } from '../../theme/tokens';

export default function PlansScreen() {
  const router = useRouter();
  const plans = getPlans();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>RUTINAS GUIADAS</Text>
        <Text style={styles.title}>Entrena con un plan</Text>
        <Text style={styles.subtitle}>Rutinas predefinidas organizadas por días para que puedas empezar hoy.</Text>
      </View>
      <FlatList
        data={plans}
        keyExtractor={(plan) => plan.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PlanCard plan={item} onPress={() => router.push(`/plan/${item.id}`)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas, paddingTop: 48 },
  header: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg },
  eyebrow: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.action, letterSpacing: 0.8 },
  title: { marginTop: spacing.sm, fontSize: 30, fontFamily: fonts.displayBlack, color: colors.ink, lineHeight: 36 },
  subtitle: { marginTop: spacing.sm, fontSize: 14, fontFamily: fonts.body, color: colors.text, lineHeight: 20 },
  list: { paddingHorizontal: spacing.xl, paddingBottom: 116 },
});