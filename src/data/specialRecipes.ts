import { SpecialRecipe } from "../types/game";

export const specialRecipes: SpecialRecipe[] = [
  {
    id: "spark-sweet-dumpling",
    ingredientIds: ["pikachu", "jigglypuff"],
    name: "찌릿달콤 번개만두",
    description:
      "피카츄의 전기 에너지와 푸린의 달콤한 노랫소리가 섞인 만두입니다.",
    baseGrade: "A",
    flavorText: "한입 먹으면 입안에서 반짝이는 멜로디가 터집니다.",
  },
  {
    id: "starter-trio-dumpling",
    ingredientIds: ["charmander", "squirtle", "bulbasaur"],
    name: "모험가의 스타팅 삼색만두",
    description: "불, 물, 풀의 균형이 담긴 초보 모험가의 대표 만두입니다.",
    baseGrade: "S",
    flavorText: "처음 여행을 떠나는 설렘이 그대로 담겼습니다.",
  },
  {
    id: "sleepy-song-dumpling",
    ingredientIds: ["snorlax", "jigglypuff"],
    name: "몽글몽글 꿀잠만두",
    description: "잠만보의 포근함과 푸린의 자장가가 만나 완성된 만두입니다.",
    baseGrade: "A",
    flavorText: "먹자마자 따뜻한 이불 속으로 들어가고 싶어집니다.",
  },
  {
    id: "chaos-thunder-dumpling",
    ingredientIds: ["psyduck", "pikachu"],
    name: "번쩍두통 혼란만두",
    description:
      "고라파덕의 혼란 에너지와 피카츄의 번개가 충돌한 수상한 만두입니다.",
    baseGrade: "S",
    flavorText: "머리가 아픈데 이상하게 아이디어가 떠오릅니다.",
  },
  {
    id: "lucky-fire-dumpling",
    ingredientIds: ["meowth", "charmander"],
    name: "불타는 금화만두",
    description: "나옹의 행운과 파이리의 불맛이 더해진 매콤한 만두입니다.",
    baseGrade: "A",
    flavorText: "매운맛 끝에 반짝이는 행운이 따라옵니다.",
  },
  {
    id: "forest-water-dumpling",
    ingredientIds: ["bulbasaur", "squirtle"],
    name: "촉촉숲 힐링만두",
    description:
      "꼬부기의 촉촉함과 이상해씨의 풀향이 어우러진 건강 만두입니다.",
    baseGrade: "B",
    flavorText: "비 온 뒤 숲속을 걷는 듯한 산뜻함이 느껴집니다.",
  },
  {
    id: "all-star-dumpling",
    ingredientIds: ["pikachu", "charmander", "squirtle", "bulbasaur"],
    name: "전설의 올스타 모험만두",
    description: "전기, 불, 물, 풀의 힘이 한곳에 모인 화려한 만두입니다.",
    baseGrade: "SS",
    flavorText: "이건 단순한 만두가 아니라 하나의 모험입니다.",
  },
];
