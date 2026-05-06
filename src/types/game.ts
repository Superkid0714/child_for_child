export type PokemonType =
  | "electric"
  | "fire"
  | "water"
  | "grass"
  | "normal"
  | "psychic"
  | "fairy"
  | "dark";

export type PokemonIngredient = {
  id: string;
  name: string;
  type: PokemonType;
  flavor: string;
  color: string;
  imagePath?: string;
  fallbackEmoji: string;
};

export type DumplingRecipe = {
  id: string;
  name: string;
  description: string;
  orderMessage: string;
  requiredIngredientIds: string[];
  difficulty: number;
  special?: "lightning" | "psyduck" | "big" | "starter" | "legend";
  bonusTime?: number;
  baseScore?: number;
};

export type SpecialRecipe = {
  id: string;
  ingredientIds: string[];
  name: string;
  description: string;
  baseGrade: "C" | "B" | "A" | "S" | "SS";
  flavorText: string;
  hidden?: boolean;
};

export type CookingStep =
  | "judgeSelect"
  | "select"
  | "mix"
  | "cook"
  | "cut"
  | "serve"
  | "done"
  | "judgeReview";

export type CookingMethod = "grill" | "fry" | null;

export type JudgeId = "baek" | "ahn";

export type JudgeStyle = "friendly_business" | "fine_dining";

export type Judge = {
  id: JudgeId;
  name: string;
  title: string;
  style: JudgeStyle;
  imagePath: string;
  fallbackEmoji: string;
  description: string;
  evaluationFocus: string[];
  favoriteKeywords: string[];
};

export type JudgeEvaluation = {
  judgeId: JudgeId;
  score: number;
  grade: "C" | "B" | "A" | "S" | "SS";
  comment: string;
  reaction: string;
  bonusReasons: string[];
  penaltyReasons: string[];
};

export interface GameState {
  started: boolean;
  selectedJudge: Judge | null;
  selectedIngredients: PokemonIngredient[];
  cookingStep: CookingStep;
  cooking: boolean;
  cookingMethod: CookingMethod;
  cookedDish: string | null;
  cookedDishDescription?: string;
  cookedDishFlavorText?: string;
  isSpecialRecipe?: boolean;
  stepMessage: string;
  boardIngredients: PokemonIngredient[];
  judgeEvaluation: JudgeEvaluation | null;
}
