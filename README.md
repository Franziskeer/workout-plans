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
- Dos bibliotecas de ejercicios cargadas a la vez (Free Exercise DB + Exercises Dataset)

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
- `index.ts`: registro del componente raíz
- `src/app/`: shell (App, navegación)
- `src/features/exercises/`: catálogo remoto, detalle, card, provider
- `src/features/library/`: pestaña Biblioteca (filtros y lista)
- `src/features/plans/`: pestaña Planes (datos + UI)
- `src/shared/theme/`: tokens de diseño
- `assets/`: recursos visuales

### Dónde tocar para…
- Añadir un dataset nuevo: `features/exercises/data/mappers/` + `datasetConfigs.ts`
- Cambiar URLs de GitHub: `features/exercises/data/datasetConfigs.ts`
- Lógica de planes: `features/plans/data/`

### Dependencias entre features
- `library` y `plans` importan desde `features/exercises` (barrel `index.ts`)
- `exercises` no importa `library` ni `plans`

## Tecnologías
- React Native
- Expo
- TypeScript

## Biblioteca de ejercicios
Los ejercicios **no se empaquetan en la app**. Al arrancar, se descargan **los dos catálogos** desde GitHub en paralelo y se guardan en memoria. La biblioteca muestra todos los ejercicios de ambas fuentes.

Los planes pueden referenciar ejercicios de cualquier dataset. Si hace falta desambiguar (por ejemplo al mezclar ids en un mismo plan), cada ejercicio del plan admite un campo opcional `exerciseDataset`.

**Nota:** `exercises-dataset` aporta ~17 MB en cada arranque (sin caché local por ahora). Free Exercise DB aporta ~1 MB adicional.

Para inspeccionar el dataset alternativo en desarrollo:

```
npm run import-exercises-dataset
```

Genera un dump JSON en `scripts/exercises-dataset-dump.json` (solo herramienta de desarrollo).

## Créditos de las bibliotecas de ejercicios

### Free Exercise DB
- Fuente: https://github.com/yuhonas/free-exercise-db
- Licencia: Unlicense (dominio público)
- Contenido mostrado en inglés, mapeado al modelo de la app al cargar.

### Exercises Dataset
- Fuente: https://github.com/hasaneyldrm/exercises-dataset
- Datos e instrucciones: MIT
- Miniaturas y GIFs: © Gym visual — https://gymvisual.com/ (180×180, redistribuidos en ese repositorio con permiso)

## Siguiente paso recomendado
Ampliar la biblioteca con:
1. una pantalla de rutina o plan semanal
2. imágenes o iconos visuales por ejercicio
3. más ejercicios y progresiones
4. una capa de datos más rica para planificar sesiones reales
