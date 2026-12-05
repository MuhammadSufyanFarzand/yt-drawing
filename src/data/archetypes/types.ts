import { GuideOverlay, PatternType } from '../../types/drawing';

export type TemplateCategory =
  | 'animals'
  | 'fruits'
  | 'vegetables'
  | 'fishes'
  | 'trees'
  | 'dinosaurs';

export interface CategoryMeta {
  id: TemplateCategory;
  labelEn: string;
  labelUr: string;
  description: string;
  count: number;
}

export const TEMPLATE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'animals',
    labelEn: 'Animals',
    labelUr: 'جانور',
    description: 'Realistic ducks, cats, elephants, owls, rabbits, bears, turtles, and birds drawn seamlessly from digits',
    count: 500,
  },
  {
    id: 'fruits',
    labelEn: 'Fruits',
    labelUr: 'پھل',
    description: 'Lifelike apples, mangoes, pears, bananas, strawberries, grapes, cherries, pineapples, and citrus fruits',
    count: 500,
  },
  {
    id: 'vegetables',
    labelEn: 'Vegetables',
    labelUr: 'سبزیاں',
    description: 'Detailed carrots, vine tomatoes, eggplants, broccoli, pumpkins, sweet corn, mushrooms, and bell peppers',
    count: 500,
  },
  {
    id: 'fishes',
    labelEn: 'Fishes',
    labelUr: 'مچھلیاں',
    description: 'Realistic reef fish, fantail goldfish, blue whales, seahorses, octopuses, jellyfish, pufferfish, and sharks',
    count: 500,
  },
  {
    id: 'trees',
    labelEn: 'Trees',
    labelUr: 'درخت',
    description: 'Botanical oak, alpine pine, coconut palm, orchard trees, desert cactus, cypress, bonsai, and cherry blossom trees',
    count: 500,
  },
  {
    id: 'dinosaurs',
    labelEn: 'Dinosaurs',
    labelUr: 'ڈائناسورز',
    description: '30 completely unique dinosaur species from Triassic to Cretaceous — T-Rex, Triceratops, Stegosaurus, Brachiosaurus, Velociraptor, Spinosaurus, Pteranodon, Marine Reptiles, and Hatchling',
    count: 30,
  },
];

export interface ArchetypePathSpec {
  id: string;
  d: string;
  stroke?: string;
  strokeWidth?: number;
  fillRole:
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'leaf'
    | 'ink'
    | 'white'
    | 'none'
    | 'fire-outer'
    | 'fire-mid'
    | 'fire-core'
    | 'mouth'
    | 'tongue'
    | 'bone';
  fillOpacity?: number;
}

export interface ArchetypeStepSpec {
  patternSymbol: string;
  patternType: PatternType;
  titleEn: string;
  titleUr: string;
  instructionEn: string;
  instructionUr: string;
  pathIds: string[];
  anchorX: number;
  anchorY: number;
  showGuide: boolean;
  guideOverlay?: GuideOverlay;
  durationSec: number;
}

export interface VectorArchetype {
  key: string;
  category: TemplateCategory;
  nameEn: string;
  nameUr: string;
  mainPattern: string;
  paths: ArchetypePathSpec[];
  steps: ArchetypeStepSpec[];
  accessorySpot: { x: number; y: number };
}

export interface PaletteSpec {
  nameEn: string;
  nameUr: string;
  primary: string;
  secondary: string;
  accent: string;
  leaf: string;
}

export const CATEGORY_PALETTES: Record<TemplateCategory, PaletteSpec[]> = {
  animals: [
    { nameEn: 'Natural', nameUr: 'قدرتی', primary: '#D4A373', secondary: '#A97142', accent: '#E07A22', leaf: '#2E7D32' },
    { nameEn: 'Golden', nameUr: 'سنہری', primary: '#EAB308', secondary: '#B45309', accent: '#EA580C', leaf: '#15803D' },
    { nameEn: 'Chestnut', nameUr: 'بادامی', primary: '#C08552', secondary: '#8C5230', accent: '#D97706', leaf: '#3F6212' },
    { nameEn: 'Silver', nameUr: 'چاندی', primary: '#94A3B8', secondary: '#64748B', accent: '#E11D48', leaf: '#047857' },
    { nameEn: 'Amber', nameUr: 'عنبری', primary: '#E5984B', secondary: '#9A4E1C', accent: '#DC2626', leaf: '#166534' },
    { nameEn: 'Fawn', nameUr: 'ہرن رنگ', primary: '#DEC3A1', secondary: '#A67C52', accent: '#C2410C', leaf: '#4D7C0F' },
    { nameEn: 'Slate', nameUr: 'سلیٹی', primary: '#78909C', secondary: '#455A64', accent: '#F59E0B', leaf: '#0F766E' },
    { nameEn: 'Woodland', nameUr: 'جنگلی', primary: '#A1887F', secondary: '#6D4C41', accent: '#D84315', leaf: '#2E7D32' },
  ],
  fruits: [
    { nameEn: 'Orchard', nameUr: 'باغیچہ', primary: '#DC2626', secondary: '#991B1B', accent: '#F59E0B', leaf: '#15803D' },
    { nameEn: 'Alphonso', nameUr: 'سنہری آم', primary: '#F59E0B', secondary: '#D97706', accent: '#EA580C', leaf: '#166534' },
    { nameEn: 'Crimson', nameUr: 'سرخ', primary: '#E11D48', secondary: '#9F1239', accent: '#FBBF24', leaf: '#15803D' },
    { nameEn: 'Vineyard', nameUr: 'انگوری', primary: '#7E22CE', secondary: '#581C87', accent: '#C084FC', leaf: '#15803D' },
    { nameEn: 'Citrus', nameUr: 'نارنگی', primary: '#EA580C', secondary: '#C2410C', accent: '#FACC15', leaf: '#166534' },
    { nameEn: 'Bartlett', nameUr: 'سبز', primary: '#84CC16', secondary: '#4D7C0F', accent: '#FACC15', leaf: '#15803D' },
    { nameEn: 'Honey', nameUr: 'شہد رنگ', primary: '#EAB308', secondary: '#CA8A04', accent: '#FB923C', leaf: '#15803D' },
    { nameEn: 'Blush', nameUr: 'گلابی', primary: '#F43F5E', secondary: '#BE123C', accent: '#FDE047', leaf: '#047857' },
  ],
  vegetables: [
    { nameEn: 'Farm Fresh', nameUr: 'تازہ', primary: '#EA580C', secondary: '#C2410C', accent: '#F59E0B', leaf: '#15803D' },
    { nameEn: 'Garden Green', nameUr: 'ہرا', primary: '#16A34A', secondary: '#166534', accent: '#84CC16', leaf: '#14532D' },
    { nameEn: 'Ripe Red', nameUr: 'لال', primary: '#DC2626', secondary: '#991B1B', accent: '#F59E0B', leaf: '#15803D' },
    { nameEn: 'Aubergine', nameUr: 'بینگنی', primary: '#6B21A8', secondary: '#4C1D95', accent: '#A855F7', leaf: '#166534' },
    { nameEn: 'Sweet Gold', nameUr: 'سنہری', primary: '#EAB308', secondary: '#A16207', accent: '#F59E0B', leaf: '#15803D' },
    { nameEn: 'Harvest', nameUr: 'خزاں', primary: '#D97706', secondary: '#92400E', accent: '#FBBF24', leaf: '#166534' },
    { nameEn: 'Forest', nameUr: 'جنگلی', primary: '#A16207', secondary: '#78350F', accent: '#D6D3D1', leaf: '#15803D' },
    { nameEn: 'Heirloom', nameUr: 'دیسی', primary: '#E11D48', secondary: '#881337', accent: '#FB923C', leaf: '#166534' },
  ],
  fishes: [
    { nameEn: 'Coral Reef', nameUr: 'مرجانی', primary: '#EA580C', secondary: '#FB923C', accent: '#F8FAFC', leaf: '#0284C7' },
    { nameEn: 'Deep Ocean', nameUr: 'گہرا سمندر', primary: '#1D4ED8', secondary: '#1E3A8A', accent: '#38BDF8', leaf: '#0369A1' },
    { nameEn: 'Fantail Gold', nameUr: 'سنہری', primary: '#F59E0B', secondary: '#D97706', accent: '#FEF08A', leaf: '#0284C7' },
    { nameEn: 'Tropical Teal', nameUr: 'نیلا', primary: '#0D9488', secondary: '#115E59', accent: '#FBBF24', leaf: '#0284C7' },
    { nameEn: 'Royal Tang', nameUr: 'شاہی نیلا', primary: '#2563EB', secondary: '#1E40AF', accent: '#FACC15', leaf: '#0369A1' },
    { nameEn: 'Crimson Koi', nameUr: 'سرخ کوئی', primary: '#DC2626', secondary: '#991B1B', accent: '#F8FAFC', leaf: '#0284C7' },
    { nameEn: 'Steel Shark', nameUr: 'سلیٹی', primary: '#64748B', secondary: '#334155', accent: '#E2E8F0', leaf: '#0369A1' },
    { nameEn: 'Pacific', nameUr: 'بحرالکاہل', primary: '#0284C7', secondary: '#075985', accent: '#F472B6', leaf: '#0EA5E9' },
  ],
  trees: [
    { nameEn: 'Deep Forest', nameUr: 'گھنا جنگل', primary: '#15803D', secondary: '#78350F', accent: '#DC2626', leaf: '#166534' },
    { nameEn: 'Spring Meadow', nameUr: 'بہار', primary: '#22C55E', secondary: '#713F12', accent: '#F59E0B', leaf: '#15803D' },
    { nameEn: 'Autumn Maple', nameUr: 'خزاں', primary: '#EA580C', secondary: '#5C2D0C', accent: '#F59E0B', leaf: '#C2410C' },
    { nameEn: 'Cherry Sakura', nameUr: 'پھولدار', primary: '#F472B6', secondary: '#5C3A21', accent: '#BE185D', leaf: '#DB2777' },
    { nameEn: 'Golden Birch', nameUr: 'سنہری', primary: '#CA8A04', secondary: '#78350F', accent: '#EA580C', leaf: '#A16207' },
    { nameEn: 'Evergreen', nameUr: 'سدا بہار', primary: '#166534', secondary: '#6B4226', accent: '#4ADE80', leaf: '#14532D' },
    { nameEn: 'Olive Grove', nameUr: 'زیتون', primary: '#4D7C0F', secondary: '#713F12', accent: '#EAB308', leaf: '#3F6212' },
    { nameEn: 'Alpine Frost', nameUr: 'پہاڑی', primary: '#0F766E', secondary: '#475569', accent: '#E0F2FE', leaf: '#115E59' },
  ],
  dinosaurs: [
    { nameEn: 'Jungle Olive', nameUr: 'جنگلی سبز', primary: '#4D7C0F', secondary: '#365314', accent: '#D97706', leaf: '#15803D' },
    { nameEn: 'Amber Rex', nameUr: 'عنبری', primary: '#B45309', secondary: '#78350F', accent: '#F59E0B', leaf: '#3F6212' },
    { nameEn: 'Canyon Terracotta', nameUr: 'سرخ مٹی', primary: '#C2410C', secondary: '#9A3412', accent: '#FBBF24', leaf: '#166534' },
    { nameEn: 'Forest Moss', nameUr: 'گھنا سبز', primary: '#15803D', secondary: '#14532D', accent: '#84CC16', leaf: '#166534' },
    { nameEn: 'Slate Predator', nameUr: 'سلیٹی', primary: '#475569', secondary: '#334155', accent: '#F97316', leaf: '#0F766E' },
    { nameEn: 'Prehistoric Teal', nameUr: 'نیلا سبز', primary: '#0F766E', secondary: '#115E59', accent: '#FACC15', leaf: '#047857' },
    { nameEn: 'Sandstone Ochre', nameUr: 'ریتلی سنہری', primary: '#CA8A04', secondary: '#854D0E', accent: '#EA580C', leaf: '#4D7C0F' },
    { nameEn: 'Volcanic Umber', nameUr: 'بھورا', primary: '#7C2D12', secondary: '#431407', accent: '#FB923C', leaf: '#365314' },
    { nameEn: 'Deep Lagoon', nameUr: 'سمندری نیلا', primary: '#0369A1', secondary: '#0C4A6E', accent: '#38BDF8', leaf: '#0F766E' },
    { nameEn: 'Meadow Fern', nameUr: 'ہرا بھرا', primary: '#65A30D', secondary: '#3F6212', accent: '#F59E0B', leaf: '#15803D' },
  ],
};
