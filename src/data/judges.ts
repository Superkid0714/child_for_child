import type { Judge } from "../types/game";

export const judges: Judge[] = [
  {
    id: "baek",
    name: "백종원",
    title: "대중 입맛 심사위원",
    style: "friendly_business",
    imagePath: "/assets/judges/baek.png",
    fallbackEmoji: "👨‍🍳",
    description:
      "맛의 대중성, 조리 방식의 실용성, 다시 먹고 싶은지를 중심으로 평가합니다.",
    evaluationFocus: ["대중성", "간", "조리 밸런스", "다시 먹고 싶은 맛"],
    favoriteKeywords: ["든든한", "화끈", "바삭", "고소", "친숙한"],
  },
  {
    id: "ahn",
    name: "안성재 셰프",
    title: "파인다이닝 심사위원",
    style: "fine_dining",
    imagePath: "/assets/judges/ahn.png",
    fallbackEmoji: "🧑‍🍳",
    description:
      "재료의 조화, 완성도, 창의성, 한 접시의 서사를 중심으로 평가합니다.",
    evaluationFocus: ["완성도", "창의성", "재료의 조화", "플레이팅", "서사"],
    favoriteKeywords: ["섬세한", "균형 잡힌", "독창적인", "여운이 있는", "정교한"],
  },
];
