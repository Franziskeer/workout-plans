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
- Pantalla de detalle por ejercicio, con imágenes o animación según el dataset
- Planes predefinidos de principiante
- Dos bibliotecas de ejercicios intercambiables por variable de entorno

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
- src/components/: componentes reutilizables (incl. `ExerciseDataGate`)
- src/context/exerciseData/: provider de datos de ejercicios
- src/data/: datos estáticos (planes)
- src/hooks/: acceso a biblioteca y catálogo de planes
- src/repositories/exercises/: env del dataset, factory, mappers, carga remota
- src/repositories/plans/: lectura de planes y consultas (join con ejercicios)
- src/services/exerciseMedia.ts: helpers de miniaturas y animaciones
- src/screens/: pantallas principales
- assets/: recursos visuales del proyecto

### Dónde tocar para…
- Cambiar dataset activo: `.env` → `EXPO_PUBLIC_EXERCISE_DATASET`
- Añadir un dataset nuevo: `repositories/exercises/mappers/` + `datasetConfigs.ts`
- Cambiar URLs de GitHub: `repositories/exercises/datasetConfigs.ts`
- Lógica de planes: `repositories/plans/`

## Tecnologías
- React Native
- Expo
- TypeScript

## Biblioteca de ejercicios
Los ejercicios **no se empaquetan en la app**. Al arrancar, se descargan desde GitHub y se guardan en memoria. El dataset activo se elige con una variable de entorno.

Copia `.env.example` a `.env` y elige el valor:

```
EXPO_PUBLIC_EXERCISE_DATASET=free-exercise-db
```

o:

```
EXPO_PUBLIC_EXERCISE_DATASET=exercises-dataset
```

Reinicia Expo después de cambiar la variable (`npx expo start`). Los planes siguen usando ids de Free Exercise DB; si la biblioteca usa otro dataset, el catálogo de planes se descarga por separado.

**Nota:** `exercises-dataset` descarga ~17 MB en cada arranque (sin caché local por ahora).

Para inspeccionar el dataset alternativo en desarrollo:

```
npm run import-exercises-dataset
```

Genera un dump JSON en `scripts/exercises-dataset-dump.json` (solo herramienta de desarrollo).

## Créditos de las bibliotecas de ejercicios

### Free Exercise DB (por defecto)
- Fuente: https://github.com/yuhonas/free-exercise-db
- Licencia: Unlicense (dominio público)
- Contenido mostrado en inglés, mapeado al modelo de la app al cargar.

### Exercises Dataset (alternativo)
- Fuente: https://github.com/hasaneyldrm/exercises-dataset
- Datos e instrucciones: MIT
- Miniaturas y GIFs: © Gym visual — https://gymvisual.com/ (180×180, redistribuidos en ese repositorio con permiso)

## Siguiente paso recomendado
Ampliar la biblioteca con:
1. una pantalla de rutina o plan semanal
2. imágenes o iconos visuales por ejercicio
3. más ejercicios y progresiones
4. una capa de datos más rica para planificar sesiones reales
