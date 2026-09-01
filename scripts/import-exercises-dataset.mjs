import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE_URL =
  'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/data/exercises.json';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_PATH = resolve(ROOT, 'scripts/exercises-dataset-dump.json');

function toSteps(record) {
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

const response = await fetch(SOURCE_URL);
if (!response.ok) {
  throw new Error(`No se pudo descargar el dataset (${response.status})`);
}

const records = await response.json();
const slimRecords = records.map((record) => ({
  id: record.id,
  name: record.name,
  category: record.category,
  equipment: record.equipment,
  target: record.target,
  muscleGroup: record.muscle_group,
  secondaryMuscles: record.secondary_muscles ?? [],
  instructions: toSteps(record),
  image: record.image,
  gifUrl: record.gif_url,
}));

await writeFile(OUTPUT_PATH, `${JSON.stringify(slimRecords)}\n`);
console.log(`Guardados ${slimRecords.length} ejercicios en ${OUTPUT_PATH}`);
