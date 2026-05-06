import type { DumplingRecipe, PokemonIngredient, PokemonType } from "../types/game";
import { specialRecipes } from "../data/specialRecipes";

export function arraysEqual(first: string[], second: string[]): boolean {
  if (first.length !== second.length) return false;
  const sortedFirst = [...first].sort();
  const sortedSecond = [...second].sort();
  return sortedFirst.every((value, index) => value === sortedSecond[index]);
}

export function isCorrectRecipe(selectedIds: string[], requiredIds: string[]): boolean {
  return arraysEqual(selectedIds, requiredIds);
}

export function getAvailableRecipesByLevel(level: number, recipes: DumplingRecipe[]): DumplingRecipe[] {
  const maxDifficulty = Math.min(level, 5);
  return recipes.filter((recipe) => recipe.difficulty <= maxDifficulty);
}

export function getRandomRecipe(level: number, recipes: DumplingRecipe[]): DumplingRecipe {
  const available = getAvailableRecipesByLevel(level, recipes);
  const specials = available.filter((recipe) => recipe.special);

  if (specials.length > 0 && Math.random() < (level >= 4 ? 0.35 : 0.2)) {
    return specials[Math.floor(Math.random() * specials.length)];
  }

  return available[Math.floor(Math.random() * available.length)];
}

const typeAdjectives: Record<PokemonType, string> = {
  electric: "찌릿",
  fire: "화끈",
  water: "촉촉",
  grass: "싱그러운",
  normal: "든든한",
  psychic: "몽롱한",
  fairy: "달콤한",
  dark: "수상한",
};

const cookingPrefixes = {
  grill: ["노릇노릇", "바삭겉촉", "불향가득", "직화풍"],
  fry: ["바삭바삭", "황금튀김", "고소폭발", "크리스피"],
};

export function generateDishName(
  selectedIngredients: PokemonIngredient[],
  cookingMethod: "grill" | "fry" | null,
): string {
  const selectedIds = selectedIngredients.map((ing) => ing.id);
  for (const recipe of specialRecipes) {
    if (arraysEqual(selectedIds, recipe.ingredientIds)) {
      let name = recipe.name;
      if (cookingMethod) {
        const prefixes = cookingPrefixes[cookingMethod];
        name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${name}`;
      }
      return name;
    }
  }

  const types = [...new Set(selectedIngredients.map((ing) => ing.type))];
  const adjectives = types.map((type) => typeAdjectives[type]);

  let baseName: string;
  if (adjectives.length === 1) {
    baseName = `${adjectives[0]}만두`;
  } else if (adjectives.length === 2) {
    baseName = `${adjectives[0]}${adjectives[1]} 만두`;
  } else {
    const shuffled = [...adjectives].sort(() => Math.random() - 0.5).slice(0, 2);
    baseName = `${shuffled[0]}${shuffled[1]} 만두`;
  }

  if (cookingMethod) {
    const prefixes = cookingPrefixes[cookingMethod];
    baseName = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${baseName}`;
  }

  return baseName;
}
