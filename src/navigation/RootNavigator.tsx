import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ExerciseDetailScreen } from '../screens/ExerciseDetailScreen';
import { LibraryScreen } from '../screens/LibraryScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Library" component={LibraryScreen} />
      <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
    </Stack.Navigator>
  );
}
