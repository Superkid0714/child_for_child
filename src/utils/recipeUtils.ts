import type { PokemonIngredient, SpecialRecipe } from "../types/game";

const specialRecipes: SpecialRecipe[] = [
  {
    id: "spark-sweet-dumpling",
    ingredientIds: ["pikachu", "jigglypuff"],
    name: "찌릿달콤 번개만두",
    description: "피카츄의 전기 에너지와 푸린의 달콤한 노랫소리가 섞인 만두입니다.",
    baseGrade: "A",
    flavorText: "한입 먹으면 입안에서 반짝이는 멜로디가 터집니다."
  },
  {
    id: "starter-trio-dumpling",
    ingredientIds: ["charmander", "squirtle", "bulbasaur"],
    name: "모험가의 스타팅 삼색만두",
    description: "불, 물, 풀의 균형이 담긴 초보 모험가의 대표 만두입니다.",
    baseGrade: "S",
    flavorText: "처음 여행을 떠나는 설렘이 그대로 담겼습니다."
  },
  {
    id: "sleepy-song-dumpling",
    ingredientIds: ["snorlax", "jigglypuff"],
    name: "몽글몽글 꿀잠만두",
    description: "잠만보의 포근함과 푸린의 자장가가 만나 완성된 만두입니다.",
    baseGrade: "A",
    flavorText: "먹자마자 따뜻한 이불 속으로 들어가고 싶어집니다."
  },
  {
    id: "chaos-thunder-dumpling",
    ingredientIds: ["psyduck", "pikachu"],
    name: "번쩍두통 혼란만두",
    description: "고라파덕의 혼란 에너지와 피카츄의 번개가 충돌한 수상한 만두입니다.",
    baseGrade: "S",
    flavorText: "머리가 아픈데 이상하게 아이디어가 떠오릅니다."
  },
  {
    id: "lucky-fire-dumpling",
    ingredientIds: ["meowth", "charmander"],
    name: "불타는 금화만두",
    description: "나옹의 행운과 파이리의 불맛이 더해진 매콤한 만두입니다.",
    baseGrade: "A",
    flavorText: "매운맛 끝에 반짝이는 행운이 따라옵니다."
  },
  {
    id: "forest-water-dumpling",
    ingredientIds: ["bulbasaur", "squirtle"],
    name: "촉촉숲 힐링만두",
    description: "꼬부기의 촉촉함과 이상해씨의 풀향이 어우러진 건강 만두입니다.",
    baseGrade: "B",
    flavorText: "비 온 뒤 숲속을 걷는 듯한 산뜻함이 느껴집니다."
  },
  {
    id: "all-star-dumpling",
    ingredientIds: ["pikachu", "charmander", "squirtle", "bulbasaur"],
    name: "전설의 올스타 모험만두",
    description: "전기, 불, 물, 풀의 힘이 한곳에 모인 화려한 만두입니다.",
    baseGrade: "SS",
    flavorText: "이건 단순한 만두가 아니라 하나의 모험입니다."
  },
  {
    id: "fire-water-dumpling",
    ingredientIds: ["charmander", "squirtle"],
    name: "화끈촉촉 반전만두",
    description: "뜨거운 불맛과 촉촉한 물기운이 동시에 느껴지는 반전 매력 만두입니다.",
    baseGrade: "A",
    flavorText: "뜨거운데 촉촉한 이상한 매력이 있습니다."
  },
  {
    id: "coin-sleep-dumpling",
    ingredientIds: ["snorlax", "meowth"],
    name: "배부른 금화만두",
    description: "잠만보의 든든함과 나옹의 행운이 들어간 푸짐한 만두입니다.",
    baseGrade: "B",
    flavorText: "먹고 나면 배도 부르고 기분도 좋아집니다."
  },

  // ── 히든 레시피 ──────────────────────────────────────────
  {
    id: "hidden-rocket-dumpling",
    ingredientIds: ["pikachu", "meowth"],
    name: "로켓단 번개 금화만두",
    description: "원수지간인 피카츄와 나옹이 한 만두 안에서 불꽃 튀기는 조합입니다.",
    baseGrade: "S",
    flavorText: "한입 먹으면 전기충격과 함께 동전이 눈앞에 아른거립니다.",
    hidden: true
  },
  {
    id: "hidden-paradox-dumpling",
    ingredientIds: ["psyduck", "snorlax"],
    name: "두통인데 꿀잠 모순만두",
    description: "두통으로 잠 못 자는 고라파덕과 어디서든 잘 수 있는 잠만보의 이상한 만남.",
    baseGrade: "A",
    flavorText: "먹는 순간 눈이 감기는데 머리는 더 아파집니다.",
    hidden: true
  },
  {
    id: "hidden-hypno-dumpling",
    ingredientIds: ["psyduck", "jigglypuff"],
    name: "최면 혼돈 수면만두",
    description: "고라파덕의 사이킥과 푸린의 자장가가 합쳐져 저항 불가능한 만두가 완성됐습니다.",
    baseGrade: "S",
    flavorText: "눈을 뜨고 있을 수가 없습니다. 그런데 꿈이 너무 좋습니다.",
    hidden: true
  },
  {
    id: "hidden-zap-splash-dumpling",
    ingredientIds: ["pikachu", "squirtle"],
    name: "감전주의 찌릿촉촉만두",
    description: "물과 전기의 위험한 조합. 요리사조차 만들다가 세 번 감전됐습니다.",
    baseGrade: "A",
    flavorText: "혀에서 찌릿한 느낌이 오는데 기분 나쁘지 않습니다.",
    hidden: true
  },
  {
    id: "hidden-forest-thief-dumpling",
    ingredientIds: ["bulbasaur", "meowth"],
    name: "숲속 사기꾼 도둑만두",
    description: "순진한 이상해씨를 꼬드긴 나옹이 만든 수상한 레시피입니다.",
    baseGrade: "A",
    flavorText: "분명히 맛있는데 어딘가 속은 기분이 드는 만두입니다.",
    hidden: true
  },
  {
    id: "hidden-chaos-ultimate-dumpling",
    ingredientIds: ["pikachu", "charmander", "squirtle", "bulbasaur", "snorlax", "psyduck", "jigglypuff", "meowth"],
    name: "세계 멸망급 포켓몬 전원집합 만두",
    description: "8종 포켓몬 전원이 만두 속에 들어간 전설을 넘어선 금지된 레시피입니다.",
    baseGrade: "SS",
    flavorText: "이 만두를 먹으면 포켓몬 마스터가 된다는 소문이 있습니다.",
    hidden: true
  }
];

const typeAdjectives: Record<string, string> = {
  electric: "찌릿",
  fire: "화끈",
  water: "촉촉",
  grass: "싱그러운",
  normal: "든든한",
  psychic: "몽롱한",
  fairy: "달콤한",
  dark: "수상한"
};

const grillPrefixes = ["노릇노릇", "불향가득", "직화풍", "바삭겉촉"];
const fryPrefixes = ["바삭바삭", "황금튀김", "고소폭발", "크리스피"];

function arraysEqual(first: string[], second: string[]): boolean {
  if (first.length !== second.length) {
    return false;
  }
  const sortedFirst = [...first].sort();
  const sortedSecond = [...second].sort();
  return sortedFirst.every((value, index) => value === sortedSecond[index]);
}

function getUniqueTypes(ingredients: PokemonIngredient[]): string[] {
  const types = ingredients.map(ing => ing.type);
  return [...new Set(types)];
}

function generateTypeBasedName(types: string[]): string {
  const adjectives = types.map(type => typeAdjectives[type]).filter(Boolean);
  if (adjectives.length === 0) return "특제 만두";
  return adjectives.join("") + " 만두";
}

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateDishResult(params: {
  selectedIngredients: PokemonIngredient[];
  cookingMethod: "grill" | "fry" | null;
}): {
  name: string;
  description: string;
  flavorText: string;
  isSpecial: boolean;
  isHidden: boolean;
  baseGrade: "C" | "B" | "A" | "S" | "SS";
} {
  const { selectedIngredients, cookingMethod } = params;
  const selectedIds = selectedIngredients.map(ing => ing.id);

  // Check for special recipes (hidden first, so hidden combos take priority)
  for (const recipe of specialRecipes) {
    if (arraysEqual(selectedIds, recipe.ingredientIds)) {
      return {
        name: recipe.name,
        description: recipe.description,
        flavorText: recipe.flavorText,
        isSpecial: true,
        isHidden: recipe.hidden === true,
        baseGrade: recipe.baseGrade
      };
    }
  }

  // Generate type-based name
  const uniqueTypes = getUniqueTypes(selectedIngredients);
  let name = generateTypeBasedName(uniqueTypes);

  // Add cooking method prefix
  if (cookingMethod === "grill") {
    name = getRandomElement(grillPrefixes) + " " + name;
  } else if (cookingMethod === "fry") {
    name = getRandomElement(fryPrefixes) + " " + name;
  }

  // Generate description and flavor text
  const description = "선택한 포켓몬 재료들의 개성이 섞여 탄생한 특제 만두입니다.";
  const flavorText = "예상하기 어려운 조합이지만, 묘하게 다시 먹고 싶어지는 맛입니다.";

  return {
    name,
    description,
    flavorText,
    isSpecial: false,
    isHidden: false,
    baseGrade: "C" as const
  };
}