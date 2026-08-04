import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExerciseDetailScreen } from '../screens/ExerciseDetailScreen';
import { LibraryScreen } from '../screens/LibraryScreen';
import { PlanDetailScreen } from '../screens/PlanDetailScreen';
import { PlansScreen } from '../screens/PlansScreen';
import { colors, fonts, spacing } from '../theme/tokens';
import type { LibraryStackParamList, PlansStackParamList, RootTabParamList } from './types';

const LibraryStack = createNativeStackNavigator<LibraryStackParamList>();
const PlansStack = createNativeStackNavigator<PlansStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function LibraryNavigator() {
  return (
    <LibraryStack.Navigator screenOptions={{ headerShown: false }}>
      <LibraryStack.Screen name="Library" component={LibraryScreen} />
      <LibraryStack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
    </LibraryStack.Navigator>
  );
}

function PlansNavigator() {
  return (
    <PlansStack.Navigator screenOptions={{ headerShown: false }}>
      <PlansStack.Screen name="Plans" component={PlansScreen} />
      <PlansStack.Screen name="PlanDetail" component={PlanDetailScreen} />
      <PlansStack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
    </PlansStack.Navigator>
  );
}

export function RootNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.action,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingTop: spacing.sm,
          paddingBottom: Math.max(insets.bottom, spacing.sm),
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: fonts.bodyBold,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'BibliotecaTab' ? 'barbell-outline' : 'calendar-outline'}
            color={color}
            size={size}
          />
        ),
      })}
    >
      <Tab.Screen name="BibliotecaTab" component={LibraryNavigator} options={{ title: 'Biblioteca' }} />
      <Tab.Screen name="PlanesTab" component={PlansNavigator} options={{ title: 'Planes' }} />
    </Tab.Navigator>
  );
}
