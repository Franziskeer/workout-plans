import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ExerciseCard } from '../components/ExerciseCard';
import type { ExerciseCategory, ExerciseLevel } from '../models/exercise';
import type { LibraryStackParamList } from '../navigation/types';
import { useExerciseLibrary } from '../hooks/useExerciseLibrary';
import { colors, fonts, radii, spacing } from '../theme/tokens';

type SortOption = 'name' | 'levelAscending' | 'levelDescending';

const levelOptions: ExerciseLevel[] = ['Principiante', 'Intermedio', 'Avanzado'];
const levelOrder: Record<ExerciseLevel, number> = { Principiante: 1, Intermedio: 2, Avanzado: 3 };

type LibraryScreenNavigationProp = NativeStackNavigationProp<LibraryStackParamList, 'Library'>;

const sortLabels: Record<SortOption, string> = {
  name: 'Nombre A-Z',
  levelAscending: 'Nivel: principiante primero',
  levelDescending: 'Nivel: avanzado primero',
};

export function LibraryScreen() {
  const navigation = useNavigation<LibraryScreenNavigationProp>();
  const { exercises } = useExerciseLibrary();
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | ExerciseCategory>('Todas');
  const [selectedLevel, setSelectedLevel] = useState<ExerciseLevel | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('name');
  const [search, setSearch] = useState('');
  const [filtersVisible, setFiltersVisible] = useState(false);
  const deferredSearch = useDeferredValue(search);
  const activeFilterCount = Number(selectedCategory !== 'Todas') + Number(selectedLevel !== null) + Number(selectedEquipment !== null);

  const categories = useMemo<Array<'Todas' | ExerciseCategory>>(
    () => ['Todas', ...Array.from(new Set(exercises.map((exercise) => exercise.category))).sort()],
    [exercises],
  );

  const equipmentOptions = useMemo(
    () => Array.from(new Set(exercises.map((exercise) => exercise.equipment))).sort(),
    [exercises],
  );

  const exerciseSearchTerms = useMemo(
    () =>
      new Map(
        exercises.map((exercise) => [exercise.id, `${exercise.name} ${exercise.focus}`.toLocaleLowerCase()]),
      ),
    [exercises],
  );

  const exercisesBySort = useMemo<Record<SortOption, typeof exercises>>(
    () => ({
      name: [...exercises].sort((first, second) => first.name.localeCompare(second.name, 'es')),
      levelAscending: [...exercises].sort((first, second) => {
        const levelDifference = levelOrder[first.level] - levelOrder[second.level];
        return levelDifference === 0 ? first.name.localeCompare(second.name, 'es') : levelDifference;
      }),
      levelDescending: [...exercises].sort((first, second) => {
        const levelDifference = levelOrder[second.level] - levelOrder[first.level];
        return levelDifference === 0 ? first.name.localeCompare(second.name, 'es') : levelDifference;
      }),
    }),
    [exercises],
  );

  const filteredExercises = useMemo(() => {
    const query = deferredSearch.trim().toLocaleLowerCase();

    return exercisesBySort[sortOption].filter((exercise) => {
      const matchesCategory = selectedCategory === 'Todas' || exercise.category === selectedCategory;
      const matchesLevel = selectedLevel === null || exercise.level === selectedLevel;
      const matchesEquipment = selectedEquipment === null || exercise.equipment === selectedEquipment;
      const matchesSearch = query.length === 0 || exerciseSearchTerms.get(exercise.id)?.includes(query);

      return matchesCategory && matchesLevel && matchesEquipment && matchesSearch;
    });
  }, [deferredSearch, exerciseSearchTerms, exercisesBySort, selectedCategory, selectedEquipment, selectedLevel, sortOption]);

  function resetFilters() {
    setSelectedCategory('Todas');
    setSelectedLevel(null);
    setSelectedEquipment(null);
    setSortOption('name');
  }

  function resetSearchAndFilters() {
    resetFilters();
    setSearch('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>MOVIMIENTO / BIBLIOTECA</Text>
        <Text style={styles.title}>Encuentra tu próximo ejercicio</Text>
        <Text style={styles.subtitle}>Explora por objetivo, experiencia y el material que tienes disponible.</Text>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search-outline" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Nombre o músculo"
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
            clearButtonMode="while-editing"
            accessibilityLabel="Buscar ejercicios por nombre o músculo"
          />
          {search.length > 0 && (
            <Pressable style={styles.iconButton} onPress={() => setSearch('')} accessibilityRole="button" accessibilityLabel="Limpiar búsqueda">
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </Pressable>
          )}
        </View>
        <Pressable style={({ pressed }) => [styles.filterButton, pressed && styles.buttonPressed]} onPress={() => setFiltersVisible(true)} accessibilityRole="button" accessibilityLabel="Abrir filtros y orden">
          <Ionicons name="options-outline" size={20} color={colors.ink} />
          {activeFilterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>{filteredExercises.length} {filteredExercises.length === 1 ? 'ejercicio' : 'ejercicios'}</Text>
        {activeFilterCount > 0 && <Text style={styles.resultsContext}>Filtros activos</Text>}
      </View>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={28} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>Sin coincidencias</Text>
            <Text style={styles.emptyText}>Prueba otra búsqueda o elimina los filtros aplicados.</Text>
            <Pressable style={styles.resetButton} onPress={resetSearchAndFilters} accessibilityRole="button">
              <Text style={styles.resetButtonText}>Restablecer búsqueda y filtros</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: item.id })}
          />
        )}
      />

      <Modal visible={filtersVisible} animationType="slide" transparent onRequestClose={() => setFiltersVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.filterSheet}>
            <View style={styles.sheetHeader}>
              <View>
                <Text style={styles.sheetEyebrow}>EXPLORAR</Text>
                <Text style={styles.sheetTitle}>Filtros y orden</Text>
              </View>
              <Pressable style={styles.iconButton} onPress={() => setFiltersVisible(false)} accessibilityRole="button" accessibilityLabel="Cerrar filtros">
                <Ionicons name="close" size={24} color={colors.ink} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetContent}>
              <Text style={styles.filterSectionTitle}>Categoría</Text>
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <Pressable key={category} style={[styles.selectionOption, isSelected && styles.selectionOptionSelected]} onPress={() => setSelectedCategory(category)} accessibilityRole="button" accessibilityState={{ selected: isSelected }}>
                    <Text style={[styles.categorySelectionLabel, isSelected && styles.categorySelectionLabelSelected]}>{category}</Text>
                    <Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={21} color={isSelected ? colors.action : colors.textMuted} />
                  </Pressable>
                );
              })}

              <Text style={styles.filterSectionTitle}>Nivel</Text>
              {levelOptions.map((level) => {
                const isSelected = selectedLevel === level;
                return (
                  <Pressable key={level} style={[styles.selectionOption, isSelected && styles.selectionOptionSelected]} onPress={() => setSelectedLevel(isSelected ? null : level)} accessibilityRole="button" accessibilityState={{ selected: isSelected }}>
                    <Text style={[styles.selectionLabel, isSelected && styles.selectionLabelSelected]}>{level}</Text>
                    <Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={21} color={isSelected ? colors.action : colors.textMuted} />
                  </Pressable>
                );
              })}

              <Text style={styles.filterSectionTitle}>Equipamiento</Text>
              {equipmentOptions.map((equipment) => {
                const isSelected = selectedEquipment === equipment;
                return (
                  <Pressable key={equipment} style={[styles.selectionOption, isSelected && styles.selectionOptionSelected]} onPress={() => setSelectedEquipment(isSelected ? null : equipment)} accessibilityRole="button" accessibilityState={{ selected: isSelected }}>
                    <Text style={[styles.selectionLabel, isSelected && styles.selectionLabelSelected]}>{equipment}</Text>
                    <Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={21} color={isSelected ? colors.action : colors.textMuted} />
                  </Pressable>
                );
              })}

              <Text style={styles.filterSectionTitle}>Ordenar por</Text>
              {(Object.keys(sortLabels) as SortOption[]).map((option) => {
                const isSelected = sortOption === option;
                return (
                  <Pressable key={option} style={[styles.selectionOption, isSelected && styles.selectionOptionSelected]} onPress={() => setSortOption(option)} accessibilityRole="button" accessibilityState={{ selected: isSelected }}>
                    <Text style={[styles.selectionLabel, isSelected && styles.selectionLabelSelected]}>{sortLabels[option]}</Text>
                    <Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={21} color={isSelected ? colors.action : colors.textMuted} />
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.sheetFooter}>
              <Pressable style={styles.clearFiltersButton} onPress={resetFilters} accessibilityRole="button">
                <Text style={styles.clearFiltersText}>Restablecer</Text>
              </Pressable>
              <Pressable style={styles.applyButton} onPress={() => setFiltersVisible(false)} accessibilityRole="button">
                <Text style={styles.applyButtonText}>Ver {filteredExercises.length} resultados</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
    paddingTop: 48,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  eyebrow: {
    fontSize: 11,
    fontFamily: fonts.bodyExtraBold,
    color: colors.action,
    letterSpacing: 0.8,
  },
  title: {
    marginTop: spacing.sm,
    fontSize: 22,
    fontFamily: fonts.displayBlack,
    color: colors.ink,
    lineHeight: 28,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.medium,
  },
  searchInput: {
    flex: 1,
    minHeight: 46,
    fontSize: 15,
    fontFamily: fonts.body,
    color: colors.ink,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 36,
    minHeight: 36,
  },
  buttonPressed: {
    opacity: 0.72,
  },
  filterButton: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 46,
    minHeight: 46,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.medium,
  },
  filterBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.action,
  },
  filterBadgeText: {
    fontSize: 10,
    fontFamily: fonts.bodyBold,
    color: colors.white,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  resultsCount: {
    fontSize: 13,
    color: colors.ink,
    fontFamily: fonts.bodyExtraBold,
  },
  resultsContext: {
    fontSize: 12,
    color: colors.support,
    fontFamily: fonts.bodyBold,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    paddingTop: 52,
  },
  emptyTitle: {
    marginTop: spacing.md,
    fontSize: 18,
    fontFamily: fonts.displayBold,
    color: colors.ink,
  },
  emptyText: {
    marginTop: spacing.sm,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
    lineHeight: 20,
  },
  resetButton: {
    marginTop: spacing.lg,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radii.medium,
    backgroundColor: colors.action,
  },
  resetButtonText: {
    fontSize: 13,
    fontFamily: fonts.bodyBold,
    color: colors.white,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 116,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(29, 27, 24, 0.36)',
  },
  filterSheet: {
    maxHeight: '86%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.medium,
    borderTopRightRadius: radii.medium,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sheetEyebrow: {
    fontSize: 11,
    fontFamily: fonts.bodyExtraBold,
    color: colors.action,
    letterSpacing: 0.8,
  },
  sheetTitle: {
    marginTop: spacing.xs,
    fontSize: 22,
    fontFamily: fonts.displayBold,
    color: colors.ink,
  },
  sheetContent: {
    gap: spacing.sm,
    padding: spacing.xl,
  },
  filterSectionTitle: {
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
    fontSize: 15,
    fontFamily: fonts.bodyExtraBold,
    color: colors.ink,
  },
  categorySelectionLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
  categorySelectionLabelSelected: {
    fontWeight: '700',
    color: colors.ink,
  },
  selectionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    minHeight: 46,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.medium,
  },
  selectionOptionSelected: {
    backgroundColor: colors.actionSoft,
    borderColor: colors.action,
  },
  selectionLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.body,
    color: colors.text,
  },
  selectionLabelSelected: {
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  sheetFooter: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  clearFiltersButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.medium,
    backgroundColor: colors.surfaceMuted,
  },
  clearFiltersText: {
    fontSize: 14,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  applyButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radii.medium,
    backgroundColor: colors.action,
  },
  applyButtonText: {
    fontSize: 14,
    fontFamily: fonts.bodyBold,
    color: colors.white,
  },
});
