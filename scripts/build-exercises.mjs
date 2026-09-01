import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE_URL =
  'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/data/exercises.json';
const MEDIA_BASE = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';
const GYM_VISUAL_URL = 'https://gymvisual.com/';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_PATH = resolve(ROOT, 'assets/exercises.json');

const CATEGORY_LABELS = {
  back: 'Espalda',
  cardio: 'Cardio',
  chest: 'Pecho',
  'lower arms': 'Antebrazos',
  'lower legs': 'Pantorrillas',
  neck: 'Cuello',
  shoulders: 'Hombros',
  'upper arms': 'Brazos',
  'upper legs': 'Piernas',
  waist: 'Core',
};

const EQUIPMENT_LABELS = {
  assisted: 'Asistido',
  band: 'Banda',
  barbell: 'Barra',
  'body weight': 'Peso corporal',
  'bosu ball': 'Bosu',
  cable: 'Polea',
  dumbbell: 'Mancuerna',
  'elliptical machine': 'Elíptica',
  'ez barbell': 'Barra EZ',
  hammer: 'Hammer',
  kettlebell: 'Kettlebell',
  'leverage machine': 'Máquina',
  'medicine ball': 'Balón medicinal',
  'olympic barbell': 'Barra olímpica',
  'resistance band': 'Banda elástica',
  roller: 'Rodillo',
  rope: 'Cuerda',
  'skierg machine': 'SkiErg',
  'sled machine': 'Trineo',
  'smith machine': 'Máquina Smith',
  'stability ball': 'Pelota de estabilidad',
  'stationary bike': 'Bicicleta estática',
  'stepmill machine': 'Stepmill',
  tire: 'Neumático',
  'trap bar': 'Barra hexagonal',
  'upper body ergometer': 'Ergómetro de tren superior',
  weighted: 'Con peso',
  'wheel roller': 'Rueda abdominal',
};

const MUSCLE_LABELS = {
  abductors: 'Abductores',
  abs: 'Abdominales',
  abdominals: 'Abdominales',
  adductors: 'Aductores',
  biceps: 'Bíceps',
  calves: 'Pantorrillas',
  'cardiovascular system': 'Sistema cardiovascular',
  chest: 'Pecho',
  core: 'Core',
  deltoids: 'Deltoides',
  delts: 'Deltoides',
  forearms: 'Antebrazos',
  glutes: 'Glúteos',
  hamstrings: 'Isquiotibiales',
  lats: 'Dorsales',
  pectorals: 'Pectorales',
  quads: 'Cuádriceps',
  quadriceps: 'Cuádriceps',
  shoulders: 'Hombros',
  traps: 'Trapecios',
  triceps: 'Tríceps',
  'upper back': 'Espalda alta',
};

function labelFor(dictionary, value) {
  return dictionary[value] ?? value;
}

function toInstructionSteps(record) {
  const steps = record.instruction_steps?.es;
  if (Array.isArray(steps) && steps.length > 0) {
    return steps.map((step) => String(step).trim()).filter(Boolean);
  }

  const paragraph = record.instructions?.es || record.instructions?.en || '';
  return paragraph
    .split(/(?<=\.)\s+/)
    .map((step) => step.trim())
    .filter(Boolean);
}

function mapRecord(record) {
  const category = CATEGORY_LABELS[record.category] ?? 'Fuerza';
  const equipment = labelFor(EQUIPMENT_LABELS, record.equipment);
  const target = labelFor(MUSCLE_LABELS, record.target);
  const secondary = (record.secondary_muscles ?? []).map((muscle) => labelFor(MUSCLE_LABELS, muscle));
  const isCardio = record.category === 'cardio';
  const isBodyweight = record.equipment === 'body weight';

  return {
    id: record.id,
    name: record.name,
    category,
    level: 'Intermedio',
    equipment,
    description: `Ejercicio de ${category.toLocaleLowerCase('es')} que trabaja principalmente: ${target}.`,
    focus: secondary.length > 0 ? `${target} (secundario: ${secondary.join(', ')})` : target,
    goal: isCardio
      ? 'Mejorar la resistencia cardiovascular.'
      : 'Desarrollar fuerza y control en los músculos trabajados.',
    instructions: toInstructionSteps(record),
    sets: isCardio ? '1-3 series' : '3 series',
    reps: isCardio ? 'Según el ejercicio' : '8-12 repeticiones',
    weight: isBodyweight ? 'Sin peso' : 'Peso moderado',
    caution: 'Mantén el control del movimiento y detente si sientes dolor articular.',
    source: 'Exercises Dataset (MIT)',
    thumbnailUrl: `${MEDIA_BASE}/${record.image}`,
    animationUrl: `${MEDIA_BASE}/${record.gif_url}`,
    mediaCredit: record.attribution ?? '© Gym visual — https://gymvisual.com/',
    mediaCreditUrl: GYM_VISUAL_URL,
  };
}

const response = await fetch(SOURCE_URL);
if (!response.ok) {
  throw new Error(`No se pudo descargar el dataset (${response.status})`);
}

const records = await response.json();
if (!Array.isArray(records)) {
  throw new Error('El dataset remoto no es un array JSON válido');
}

const exercises = records.map(mapRecord);
await writeFile(OUTPUT_PATH, `${JSON.stringify(exercises)}\n`);
console.log(`Guardados ${exercises.length} ejercicios en ${OUTPUT_PATH}`);
