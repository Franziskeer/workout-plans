# Instrucciones del proyecto

Este repositorio es una app móvil de aprendizaje con React Native y Expo.

## Objetivo
- Crear una app mínima para explorar una biblioteca de ejercicios y, más adelante, sumar progresión y gamificación.
- Mantener el código simple, claro y útil para aprender.

## Reglas importantes
- Usa Expo y TypeScript.
- Prioriza la simplicidad sobre la abstracción innecesaria.
- Evita añadir dependencias nuevas salvo que sean necesarias para el aprendizaje o la funcionalidad real.
- Si cambias la app, mantén una estructura fácil de seguir para alguien que está aprendiendo.
- La versión actual debe permanecer simple y mostrar una biblioteca de ejercicios básica.

## Buenas prácticas de React Native
- Usa componentes modernos y compatibles con la versión actual de React Native/Expo.
- Evita componentes obsoletos como SafeAreaView cuando no sea necesario; prefiera View con padding o layout seguro si el contexto lo requiere.
- Usa StyleSheet para los estilos y mantén los estilos cerca del componente que los necesita.
- Para pantallas principales, considera usar ScrollView o FlatList según el contenido.
- Mantén los componentes pequeños y reutilizables.
- Usa tipos explícitos en props y datos para que el código sea más claro.

## Recomendación de arquitectura
- **Pantallas** en `src/app/` (Expo Router: cada ruta es una page).
- **Componentes** reutilizables en `src/components/`.
- **Hooks** en `src/hooks/`.
- **Datos** en `src/data/` (ejercicios empaquetados en `assets/exercises.json`, planes en `src/data/plans/`).
- **Modelos** en `src/models/`, **utilidades** en `src/lib/`, **tema** en `src/theme/`.
- Prioriza una base simple y fácil de entender sobre una arquitectura excesiva.

### Catálogo de ejercicios
- `assets/exercises.json`: catálogo ya mapeado al modelo `Exercise` (no descargar en runtime).
- Regenerar con `npm run build:exercises` (script en `scripts/build-exercises.mjs`).
- `src/data/exercises/repository.ts`: lectura síncrona por id.

## Compilacion local de Android
- Requisitos: JDK 17+ (`java -version`) y Android SDK con `platform-tools`, `platforms;android-36` y `build-tools;36.0.0` (ajustar versiones a las que imprime Gradle al configurar el proyecto).
- Si `JAVA_HOME` apunta a un JDK viejo (ej. un JDK 8 instalado como dependencia de otra herramienta), Gradle falla con "Gradle requires JVM 17 or later". Comprobar con `echo $JAVA_HOME` y, si hace falta, exportar el JDK 17 correcto antes de compilar: `export JAVA_HOME="<ruta_jdk_17>"`.
- Si no hay SDK instalado, la forma más simple es descargar "Command line tools only" desde https://developer.android.com/studio, extraerlo en `<sdk_root>/cmdline-tools/latest` y con `sdkmanager.bat` desde ahí: aceptar licencias (`--licenses`) e instalar los paquetes de arriba.
- Crear `android/local.properties` (gitignored) con `sdk.dir=<ruta_al_sdk>`.
- Generar la carpeta nativa si no existe: `npx expo prebuild --platform android`.
- Compilar: desde `android`, `./gradlew.bat assembleRelease` (Git Bash) o `.\gradlew.bat assembleRelease` (PowerShell/CMD).
- APK resultante: `android/app/build/outputs/apk/release/app-release.apk`.
- La primera compilación tarda bastante (Gradle descarga NDK/CMake que falten y compila C++ nativo para 4 ABIs); las siguientes son mucho más rápidas por la caché.
