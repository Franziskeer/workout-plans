import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ExerciseDetailScreen } from '../screens/ExerciseDetailScreen';
import { LibraryScreen } from '../screens/LibraryScreen';
import { PlanDetailScreen } from '../screens/PlanDetailScreen';
import { PlansScreen } from '../screens/PlansScreen';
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
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#2563eb', tabBarInactiveTintColor: '#64748b' }}>
      <Tab.Screen name="BibliotecaTab" component={LibraryNavigator} options={{ title: 'Biblioteca' }} />
      <Tab.Screen name="PlanesTab" component={PlansNavigator} options={{ title: 'Planes' }} />
    </Tab.Navigator>
  );
}
