import type { Judge, JudgeEvaluation, PokemonIngredient } from "../types/game";

function getUniqueTypes(ingredients: PokemonIngredient[]): string[] {
  const types = ingredients.map(ing => ing.type);
  return [...new Set(types)];
}

function hasType(ingredients: PokemonIngredient[], type: string): boolean {
  return ingredients.some(ing => ing.type === type);
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getGradeFromScore(score: number): "C" | "B" | "A" | "S" | "SS" {
  if (score >= 95) return "SS";
  if (score >= 85) return "S";
  if (score >= 70) return "A";
  if (score >= 50) return "B";
  return "C";
}

function getBaekComments(grade: "C" | "B" | "A" | "S" | "SS"): { comment: string; reaction: string } {
  const comments = {
    C: ["이 정도로는 손님들이 좀 실망할 것 같아요.", "맛의 방향이 아직 확실하지 않아요."],
    B: ["기본은 갖췄는데, 조금 더 손질이 필요할 것 같아요.", "괜찮은데, 메뉴로는 조금 약한 느낌이에요."],
    A: ["이거 맛의 방향은 확실해요. 사람들이 좋아할 만한 조합입니다.", "바삭한 식감이 살아 있어서 한 번 더 먹고 싶은 맛이에요."],
    S: ["이 정도면 메뉴판에 올려도 반응 괜찮겠는데요?", "간단해 보이는데 은근히 손이 가는 맛입니다."],
    SS: ["장사해도 되겠어요!", "이건 손님들이 좋아할 맛이에요."]
  };

  const reactions = {
    C: ["조금 더 다듬어보세요.", "기본부터 다시요."],
    B: ["괜찮은데요?", "조금만 더요."],
    A: ["이거 괜찮은데요?", "맛이 딱 살아있네요."],
    S: ["장사해도 되겠어요!", "이건 대박 메뉴입니다."],
    SS: ["완벽해요!", "이게 바로 맛입니다."]
  };

  return {
    comment: comments[grade][getRandomInt(0, comments[grade].length - 1)],
    reaction: reactions[grade][getRandomInt(0, reactions[grade].length - 1)]
  };
}

function getAhnComments(grade: "C" | "B" | "A" | "S" | "SS"): { comment: string; reaction: string } {
  const comments = {
    C: ["재료의 개성이 아직 충분히 표현되지 않았습니다.", "조합의 서사가 다소 빈약합니다."],
    B: ["기본적인 완성도는 갖췄지만, 더 깊은 맛의 레이어가 필요합니다.", "균형은 좋지만 창의성이 부족합니다."],
    A: ["재료의 개성이 분명하지만, 하나의 접시로 이어지는 흐름이 좋습니다.", "첫맛은 강하지만 끝에 남는 여운이 섬세하게 정리되어 있습니다."],
    S: ["조합의 의도는 흥미롭습니다. 다만 전체적인 균형은 조금 더 다듬을 수 있겠습니다.", "이 만두는 단순한 조합보다 하나의 작은 서사처럼 느껴집니다."],
    SS: ["맛의 레이어가 선명하고, 마지막에 남는 인상이 좋습니다.", "이 접시는 단순한 요리가 아닌 하나의 예술입니다."]
  };

  const reactions = {
    C: ["더 정교하게 다듬어보세요.", "서사가 부족합니다."],
    B: ["균형이 필요합니다.", "창의성이 부족합니다."],
    A: ["의도가 분명한 접시입니다.", "여운이 남는 조합이네요."],
    S: ["완성도가 인상적입니다.", "한 접시의 흐름이 느껴집니다."],
    SS: ["완벽한 조화입니다.", "이게 바로 예술입니다."]
  };

  return {
    comment: comments[grade][getRandomInt(0, comments[grade].length - 1)],
    reaction: reactions[grade][getRandomInt(0, reactions[grade].length - 1)]
  };
}

export function evaluateDish(params: {
  selectedJudge: Judge;
  selectedIngredients: PokemonIngredient[];
  cookedDish: string;
  cookingMethod: "grill" | "fry" | null;
  isSpecialRecipe?: boolean;
}): JudgeEvaluation {
  const { selectedJudge, selectedIngredients, cookingMethod, isSpecialRecipe } = params;

  let score = 70; // Base score
  const bonusReasons: string[] = [];
  const penaltyReasons: string[] = [];

  // Common bonuses
  if (selectedIngredients.length >= 2) score += 5;
  if (selectedIngredients.length >= 3) score += 10;
  if (selectedIngredients.length >= 4) score += 15;
  if (cookingMethod) score += 5;
  if (params.cookedDish) score += 5;
  if (isSpecialRecipe) score += 10;

  // Judge-specific evaluation
  if (selectedJudge.id === "baek") {
    if (cookingMethod === "grill") {
      score += 8;
      bonusReasons.push("노릇하게 구운 맛이 대중적으로 잘 맞습니다.");
    } else if (cookingMethod === "fry") {
      score += 10;
      bonusReasons.push("바삭한 식감이 확실히 살아납니다.");
    }

    if (hasType(selectedIngredients, "fire")) {
      score += 8;
      bonusReasons.push("화끈한 맛이 메뉴의 인상을 확실히 잡아줍니다.");
    }
    if (hasType(selectedIngredients, "normal")) {
      score += 8;
      bonusReasons.push("든든하고 친숙한 맛이 좋습니다.");
    }

    if (hasType(selectedIngredients, "psychic") && hasType(selectedIngredients, "dark")) {
      score -= 5;
      penaltyReasons.push("대중적인 입맛에는 조금 낯설 수 있습니다.");
    }
  } else if (selectedJudge.id === "ahn") {
    const uniqueTypes = getUniqueTypes(selectedIngredients);
    if (uniqueTypes.length >= 3) {
      score += 12;
      bonusReasons.push("재료 간 대비와 조화가 인상적입니다.");
    }

    if (hasType(selectedIngredients, "fairy")) {
      score += 8;
      bonusReasons.push("섬세한 달콤함이 여운을 남깁니다.");
    }
    if (hasType(selectedIngredients, "psychic")) {
      score += 8;
      bonusReasons.push("몽롱한 개성이 접시의 서사를 만듭니다.");
    }
    if (hasType(selectedIngredients, "grass")) {
      score += 8;
      bonusReasons.push("싱그러운 향이 전체 균형을 잡아줍니다.");
    }

    if (cookingMethod === "grill") {
      score += 6;
      bonusReasons.push("불향이 전체 구조를 안정적으로 잡아줍니다.");
    } else if (cookingMethod === "fry") {
      score += 3;
      bonusReasons.push("식감은 좋지만 섬세함이 조금 가려질 수 있습니다.");
    }

    if (uniqueTypes.length <= 1) {
      score -= 5;
      penaltyReasons.push("구성의 서사가 다소 단순합니다.");
    }
  }

  // Random adjustment
  score += getRandomInt(-3, 5);
  score = Math.max(0, Math.min(100, score));

  const grade = getGradeFromScore(score);

  let comment: string;
  let reaction: string;

  if (selectedJudge.id === "baek") {
    ({ comment, reaction } = getBaekComments(grade));
  } else {
    ({ comment, reaction } = getAhnComments(grade));
  }

  return {
    judgeId: selectedJudge.id,
    score,
    grade,
    comment,
    reaction,
    bonusReasons,
    penaltyReasons
  };
}