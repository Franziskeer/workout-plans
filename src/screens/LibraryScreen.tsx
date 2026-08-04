import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ExerciseCard } from '../components/ExerciseCard';
import { exercises } from '../data/exercises';

export function LibraryScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Biblioteca</Text>
        <Text style={styles.subtitle}>Ejercicios básicos para empezar con técnica y progresión.</Text>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ExerciseCard exercise={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
    paddingTop: 48,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#102542',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#4b5d78',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
