import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { PlanCard } from '../components/PlanCard';
import type { PlansStackParamList } from '../navigation/types';
import { getPlans } from '../services/planService';

type PlansScreenNavigationProp = NativeStackNavigationProp<PlansStackParamList, 'Plans'>;

export function PlansScreen() {
  const navigation = useNavigation<PlansScreenNavigationProp>();
  const plans = getPlans();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Planes</Text>
        <Text style={styles.subtitle}>Rutinas predefinidas organizadas por días para que puedas empezar hoy.</Text>
      </View>
      <FlatList
        data={plans}
        keyExtractor={(plan) => plan.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PlanCard plan={item} onPress={() => navigation.navigate('PlanDetail', { planId: item.id })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 56 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  title: { fontSize: 30, fontWeight: '800', color: '#0f172a', letterSpacing: -0.4 },
  subtitle: { marginTop: 6, fontSize: 14, color: '#475569', lineHeight: 20 },
  list: { paddingHorizontal: 20, paddingBottom: 28 },
});