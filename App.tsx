import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { Fraunces_700Bold, Fraunces_900Black } from '@expo-google-fonts/fraunces';
import { Sora_400Regular, Sora_700Bold, Sora_800ExtraBold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { StatusBar as RNStatusBar, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExerciseDataGate } from './src/components/ExerciseDataGate';
import { ExerciseDataProvider } from './src/context/exerciseData/ExerciseDataProvider';
import { RootNavigator } from './src/navigation/RootNavigator';
import { colors } from './src/theme/tokens';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.canvas,
    card: colors.surface,
    text: colors.ink,
    border: colors.border,
    primary: colors.action,
  },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Fraunces_700Bold,
    Fraunces_900Black,
    Sora_400Regular,
    Sora_700Bold,
    Sora_800ExtraBold,
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: colors.canvas }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RNStatusBar barStyle="dark-content" backgroundColor={colors.canvas} translucent={false} />
        <ExerciseDataProvider>
          <ExerciseDataGate>
            <NavigationContainer theme={navigationTheme}>
              <RootNavigator />
            </NavigationContainer>
          </ExerciseDataGate>
        </ExerciseDataProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
