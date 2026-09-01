import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRouter } from 'expo-router';
import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, useTransition } from 'react';
import {
  Animated,
  BackHandler,
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExerciseCard } from '../../components/ExerciseCard';
import { useExerciseLibrary } from '../../hooks/useExerciseLibrary';
import { countExercises, filterExercises } from '../../lib/exerciseLibrary';
import type { Exercise, ExerciseCategory } from '../../models/exercise';
import { colors, fonts, radii, spacing } from '../../theme/tokens';

const LIST_ITEM_HEIGHT = 92;
const SHEET_HIDDEN_OFFSET = Dimensions.get('window').height;

type FilterPillsProps<T extends string> = {
  options: readonly T[];
  isSelected: (value: T) => boolean;
  onPress: (value: T) => void;
  getLabel?: (value: T) => string;
};

function FilterPills<T extends string>({ options, isSelected, onPress, getLabel }: FilterPillsProps<T>) {
  return (
    <View style={styles.pillRow}>
      {options.map((option) => {
        const selected = isSelected(option);
        const label = getLabel ? getLabel(option) : option;

        return (
          <Pressable
            key={option}
            style={({ pressed }) => [styles.pill, selected && styles.pillSelected, pressed && styles.pillPressed]}
            onPress={() => onPress(option)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function toggleSetValue<T>(current: Set<T>, value: T): Set<T> {
  const next = new Set(current);
  if (next.has(value)) {
    next.delete(value);
  } else {
    next.add(value);
  }
  return next;
}

export default function LibraryScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const tabBarHeight = 60 + insets.bottom;
  const { index } = useExerciseLibrary();
  const [, startTransition] = useTransition();
  const [selectedCategories, setSelectedCategories] = useState<Set<ExerciseCategory>>(new Set());
  const [selectedEquipment, setSelectedEquipment] = useState<Set<string>>(new Set());
  const [draftCategories, setDraftCategories] = useState<Set<ExerciseCategory>>(new Set());
  const [draftEquipment, setDraftEquipment] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [filtersVisible, setFiltersVisible] = useState(false);
  const sheetTranslateY = useRef(new Animated.Value(SHEET_HIDDEN_OFFSET)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const deferredSearch = useDeferredValue(search);
  const activeFilterCount = selectedCategories.size + selectedEquipment.size;

  useLayoutEffect(() => {
    navigation.setOptions({
      tabBarStyle: filtersVisible
        ? { display: 'none' }
        : {
            height: tabBarHeight,
            paddingTop: spacing.sm,
            paddingBottom: Math.max(insets.bottom, spacing.sm),
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
    });
  }, [filtersVisible, insets.bottom, navigation, tabBarHeight]);

  const closeFilters = useCallback(() => {
    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(sheetTranslateY, {
        toValue: SHEET_HIDDEN_OFFSET,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setFiltersVisible(false);
      }
    });
  }, [backdropOpacity, sheetTranslateY]);

  const openFilters = useCallback(() => {
    setDraftCategories(new Set(selectedCategories));
    setDraftEquipment(new Set(selectedEquipment));
    sheetTranslateY.setValue(SHEET_HIDDEN_OFFSET);
    backdropOpacity.setValue(0);
    setFiltersVisible(true);
  }, [backdropOpacity, selectedCategories, selectedEquipment, sheetTranslateY]);

  const applyFilters = useCallback(() => {
    startTransition(() => {
      setSelectedCategories(new Set(draftCategories));
      setSelectedEquipment(new Set(draftEquipment));
    });
  }, [draftCategories, draftEquipment]);

  const applyFiltersAndClose = useCallback(() => {
    applyFilters();
    closeFilters();
  }, [applyFilters, closeFilters]);

  useEffect(() => {
    if (!filtersVisible) {
      return;
    }

    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(sheetTranslateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 24,
        stiffness: 220,
        mass: 0.85,
      }),
    ]).start();
  }, [filtersVisible, backdropOpacity, sheetTranslateY]);

  useEffect(() => {
    if (!filtersVisible) {
      return;
    }

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      closeFilters();
      return true;
    });

    return () => subscription.remove();
  }, [closeFilters, filtersVisible]);

  const { equipmentOptions } = index;

  const categoryOptions = useMemo(
    () => index.categories.filter((category): category is ExerciseCategory => category !== 'Todas'),
    [index.categories],
  );

  const appliedFilters = useMemo(
    () => ({
      categories: selectedCategories,
      equipment: selectedEquipment,
    }),
    [selectedCategories, selectedEquipment],
  );

  const draftFilters = useMemo(
    () => ({
      categories: draftCategories,
      equipment: draftEquipment,
    }),
    [draftCategories, draftEquipment],
  );

  const filteredExercises = useMemo(
    () => filterExercises(appliedFilters, deferredSearch),
    [appliedFilters, deferredSearch],
  );

  const listExercises = useDeferredValue(filteredExercises);

  const draftResultCount = useMemo(
    () => countExercises(draftFilters, search),
    [draftFilters, search],
  );

  const openExercise = useCallback(
    (exerciseId: string) => {
      router.push(`/exercise/${exerciseId}`);
    },
    [router],
  );

  const getItemLayout = useCallback(
    (_data: ArrayLike<Exercise> | null | undefined, itemIndex: number) => ({
      length: LIST_ITEM_HEIGHT,
      offset: LIST_ITEM_HEIGHT * itemIndex,
      index: itemIndex,
    }),
    [],
  );

  const renderExercise = useCallback(
    ({ item }: { item: Exercise }) => (
      <ExerciseCard exercise={item} onPress={() => openExercise(item.id)} />
    ),
    [openExercise],
  );

  function resetAppliedFilters() {
    setSelectedCategories(new Set());
    setSelectedEquipment(new Set());
  }

  function resetDraftFilters() {
    setDraftCategories(new Set());
    setDraftEquipment(new Set());
  }

  function toggleDraftCategory(category: 'Todas' | ExerciseCategory) {
    if (category === 'Todas') {
      setDraftCategories(new Set());
      return;
    }

    setDraftCategories((current) => toggleSetValue(current, category));
  }

  function isDraftCategorySelected(category: 'Todas' | ExerciseCategory) {
    if (category === 'Todas') {
      return draftCategories.size === 0;
    }

    return draftCategories.has(category);
  }

  function resetSearchAndFilters() {
    resetAppliedFilters();
    setSearch('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>MOVIMIENTO / BIBLIOTECA</Text>
          <Text style={styles.title}>Encuentra tu próximo ejercicio</Text>
          <Text style={styles.subtitle}>Explora por categoría y el material que tienes disponible.</Text>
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
          <Pressable style={({ pressed }) => [styles.filterButton, pressed && styles.buttonPressed]} onPress={openFilters} accessibilityRole="button" accessibilityLabel="Abrir filtros y orden">
            <Ionicons name="options-outline" size={20} color={colors.ink} />
            {activeFilterCount > 0 && (
              <View style={styles.filterBadge} pointerEvents="none">
                <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
              </View>
            )}
          </Pressable>
        </View>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>{filteredExercises.length} {filteredExercises.length === 1 ? 'ejercicio' : 'ejercicios'}</Text>
          {activeFilterCount > 0 && <Text style={styles.resultsContext}>Filtros activos</Text>}
        </View>
      </View>

      <FlatList
        style={styles.list}
        data={listExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={10}
        maxToRenderPerBatch={8}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        getItemLayout={getItemLayout}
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
        renderItem={renderExercise}
      />

      {filtersVisible ? (
        <View style={styles.filterPortal}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeFilters} accessibilityRole="button" accessibilityLabel="Cerrar filtros">
            <Animated.View style={[styles.modalBackdrop, { opacity: backdropOpacity }]} />
          </Pressable>

          <Animated.View
            style={[
              styles.filterSheet,
              {
                transform: [{ translateY: sheetTranslateY }],
                paddingBottom: Math.max(insets.bottom, spacing.lg),
              },
            ]}
          >
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <View>
                <Text style={styles.sheetEyebrow}>EXPLORAR</Text>
                <Text style={styles.sheetTitle}>Filtros y orden</Text>
              </View>
              <Pressable style={styles.iconButton} onPress={closeFilters} accessibilityRole="button" accessibilityLabel="Cerrar filtros">
                <Ionicons name="close" size={24} color={colors.ink} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetContent}>
              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Categoría</Text>
                <FilterPills
                  options={['Todas', ...categoryOptions]}
                  isSelected={isDraftCategorySelected}
                  onPress={toggleDraftCategory}
                />
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Equipamiento</Text>
                <FilterPills
                  options={equipmentOptions}
                  isSelected={(equipment) => draftEquipment.has(equipment)}
                  onPress={(equipment) => setDraftEquipment((current) => toggleSetValue(current, equipment))}
                />
              </View>
            </ScrollView>

            <View style={styles.sheetFooter}>
              <Pressable style={styles.clearFiltersButton} onPress={resetDraftFilters} accessibilityRole="button">
                <Text style={styles.clearFiltersText}>Restablecer</Text>
              </Pressable>
              <Pressable style={styles.applyButton} onPress={applyFiltersAndClose} accessibilityRole="button">
                <Text style={styles.applyButtonText}>Ver {draftResultCount} resultados</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
    paddingTop: 48,
  },
  controls: {
    zIndex: 2,
    elevation: 2,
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
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 116,
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(29, 27, 24, 0.36)',
  },
  filterPortal: {
    ...StyleSheet.absoluteFill,
    zIndex: 20,
    elevation: 20,
    justifyContent: 'flex-end',
  },
  filterSheet: {
    width: '100%',
    maxHeight: '86%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.medium,
    borderTopRightRadius: radii.medium,
    overflow: 'hidden',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    marginTop: spacing.sm,
    borderRadius: radii.round,
    backgroundColor: colors.border,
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
    gap: spacing.lg,
    padding: spacing.xl,
    paddingBottom: spacing.md,
  },
  filterSection: {
    gap: spacing.sm,
  },
  filterSectionTitle: {
    marginBottom: spacing.xs,
    fontSize: 15,
    fontFamily: fonts.bodyExtraBold,
    color: colors.ink,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.round,
    backgroundColor: colors.surfaceMuted,
  },
  pillSelected: {
    backgroundColor: colors.actionSoft,
  },
  pillPressed: {
    opacity: 0.85,
  },
  pillText: {
    fontSize: 13,
    fontFamily: fonts.body,
    color: colors.text,
  },
  pillTextSelected: {
    fontFamily: fonts.bodyBold,
    color: colors.actionPressed,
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
