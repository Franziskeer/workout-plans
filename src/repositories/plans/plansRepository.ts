import plansData from '../../data/plans.json';
import type { Plan } from '../../models/plan';

// Esta capa conoce cómo están almacenados los planes. Si más adelante se usa
// AsyncStorage o una API, el resto de la app seguirá usando estas funciones.
const storedPlans = plansData as Plan[];

export function readPlans(): Plan[] {
  return storedPlans;
}

export function readPlanById(planId: string): Plan | undefined {
  return storedPlans.find((plan) => plan.id === planId);
}
