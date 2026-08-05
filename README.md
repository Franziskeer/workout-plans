# Fitness App

Aplicación móvil de aprendizaje hecha con React Native y Expo.

## Objetivo del proyecto
Crear una app mínima para trabajar una biblioteca de ejercicios y, más adelante, incorporar:
- progresión por puntos
- rutinas sencillas
- guía visual de ejercicios
- gamificación básica

## Visión del producto
La app pretende ser una guía práctica para apoyar la transición desde el movimiento diario y la movilidad hacia una base más sólida de fuerza y preparación para el gimnasio.

## Alcance inicial
La versión actual está enfocada en:
- mostrar una biblioteca de ejercicios básicos
- permitir explorar ejercicios por categoría
- ofrecer información útil por ejercicio: objetivo, enfoque, instrucciones, series, repeticiones, peso inicial y precauciones
- servir como base de conocimiento para construir planes de ejercicios más adelante

## Funcionalidades ya implementadas
- Pantalla de biblioteca
- Filtros por categoría: Todas, Movilidad, Fuerza y Cardio
- Pantalla de detalle por ejercicio
- Estructura organizada por componentes, datos y pantallas

## Modelo de datos de ejercicio
Cada ejercicio incluye:
- id
- nombre
- categoría
- nivel
- descripción
- enfoque
- objetivo
- instrucciones
- series
- repeticiones
- peso inicial
- precaución
- fuente

## Estructura del proyecto
- App.tsx: punto de entrada de la app
- src/components/: componentes reutilizables
- src/data/: datos estáticos del proyecto
- src/screens/: pantallas principales
- assets/: recursos visuales del proyecto

## Tecnologías
- React Native
- Expo
- TypeScript

## Créditos de la biblioteca de ejercicios
Esta app usa datos de ejercicios procedentes de Free Exercise DB, una base pública y gratuita de ejercicios.

- Fuente: https://github.com/yuhonas/free-exercise-db
- Licencia: Unlicense (dominio público)
- Los datos se adaptaron para esta app y se tradujeron al español para el contenido mostrado.

## Siguiente paso recomendado
Ampliar la biblioteca con:
1. una pantalla de rutina o plan semanal
2. imágenes o iconos visuales por ejercicio
3. más ejercicios y progresiones
4. una capa de datos más rica para planificar sesiones reales
