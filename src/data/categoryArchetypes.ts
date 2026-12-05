export {
  CATEGORY_PALETTES,
  TEMPLATE_CATEGORIES,
} from './archetypes/types';
export type {
  ArchetypePathSpec,
  ArchetypeStepSpec,
  CategoryMeta,
  PaletteSpec,
  TemplateCategory,
  VectorArchetype,
} from './archetypes/types';

import { ANIMAL_ARCHETYPES } from './archetypes/animals';
import { FRUIT_ARCHETYPES } from './archetypes/fruits';
import { VEGETABLE_ARCHETYPES } from './archetypes/vegetables';
import { FISH_ARCHETYPES } from './archetypes/fishes';
import { TREE_ARCHETYPES } from './archetypes/trees';
import { DINOSAUR_ARCHETYPES } from './archetypes/dinosaurs';
import {
  EXTRA_ANIMAL_ARCHETYPES,
  EXTRA_FRUIT_ARCHETYPES,
  EXTRA_VEGETABLE_ARCHETYPES,
  EXTRA_FISH_ARCHETYPES,
  EXTRA_TREE_ARCHETYPES,
} from './archetypes/extraSpecies';
import { TemplateCategory, VectorArchetype } from './archetypes/types';

export const ARCHETYPES_BY_CATEGORY: Record<TemplateCategory, VectorArchetype[]> = {
  animals: [...ANIMAL_ARCHETYPES, ...EXTRA_ANIMAL_ARCHETYPES],
  fruits: [...FRUIT_ARCHETYPES, ...EXTRA_FRUIT_ARCHETYPES],
  vegetables: [...VEGETABLE_ARCHETYPES, ...EXTRA_VEGETABLE_ARCHETYPES],
  fishes: [...FISH_ARCHETYPES, ...EXTRA_FISH_ARCHETYPES],
  trees: [...TREE_ARCHETYPES, ...EXTRA_TREE_ARCHETYPES],
  dinosaurs: DINOSAUR_ARCHETYPES,
};
