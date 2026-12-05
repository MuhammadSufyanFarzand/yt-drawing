import { VectorArchetype } from './types';
import { DINOSAUR_ARCHETYPES_PART1 } from './dinosaursPart1';
import { DINOSAUR_ARCHETYPES_PART2 } from './dinosaursPart2';

/**
 * Complete Encyclopedia of 30 Structurally Distinct Dinosaur Species (Triassic -> Cretaceous).
 * Every single dinosaur has a unique species silhouette — zero morph clones or duplicates.
 */
export const DINOSAUR_ARCHETYPES: VectorArchetype[] = [
  ...DINOSAUR_ARCHETYPES_PART1,
  ...DINOSAUR_ARCHETYPES_PART2,
];
