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
- Mantén la separación actual en: componentes, datos y pantallas.
- Si la app crece, añade carpetas específicas para hooks, utils y navegación, pero sin complicar la estructura inicial.
- Prioriza una base simple y fácil de entender sobre una arquitectura excesiva.
