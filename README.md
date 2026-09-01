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
- Filtros por categoría, nivel y equipamiento
- Búsqueda y ordenación de ejercicios
- Pantalla de detalle por ejercicio, con imágenes o animación
- Planes predefinidos de principiante
- Catálogo de ejercicios empaquetado (arranque inmediato, sin red)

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
- Entry point: `expo-router/entry` (ver `package.json`)
- `src/app/`: pantallas y layouts (Expo Router)
- `src/components/`: componentes reutilizables
- `src/hooks/`: hooks de datos y catálogo
- `src/data/exercises/`: `repository.ts` (lectura del catálogo empaquetado)
- `src/data/plans/`: `repository.ts` (planes locales) + `plans.json`
- `src/models/`: tipos de dominio
- `src/lib/`: utilidades (p. ej. media de ejercicios)
- `src/theme/`: tokens de diseño
- `assets/`: recursos visuales y `exercises.json` (catálogo empaquetado)

### Dónde tocar para…
- Añadir una pantalla: `src/app/` (nueva ruta o tab)
- Actualizar el catálogo de ejercicios: `npm run build:exercises` (regenera `assets/exercises.json`)
- Lógica de planes: `src/data/plans/repository.ts`

## Tecnologías
- React Native
- Expo
- TypeScript

## Biblioteca de ejercicios
El catálogo vive en **`assets/exercises.json`**, empaquetado con la app. Al arrancar se carga en memoria de forma síncrona (sin descarga ni spinner).

Para regenerar el catálogo desde la fuente remota (solo en desarrollo):

```
npm run build:exercises
```

Las miniaturas y animaciones siguen siendo URLs remotas (GitHub); solo los metadatos van en el JSON.

Los planes referencian ejercicios por `exerciseId`. La base está preparada para añadir planes personalizados con persistencia local en un paso futuro.

## Créditos de las bibliotecas de ejercicios

### Exercises Dataset
- Fuente: https://github.com/hasaneyldrm/exercises-dataset
- Datos e instrucciones: MIT
- Miniaturas y GIFs: © Gym visual — https://gymvisual.com/ (180×180, redistribuidos en ese repositorio con permiso)

## Siguiente paso recomendado
Ampliar la biblioteca con:
1. planes personalizados (persistencia local)
2. progresión y gamificación
3. más rutinas predefinidas
