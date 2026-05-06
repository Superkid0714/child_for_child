import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";

type DumplingBowlProps = {
  selectedIngredients: PokemonIngredient[];
  cookingStep: "select" | "mix" | "cook" | "cut" | "done";
  cooking: boolean;
  cookedDish: string | null;
  onMix: () => void;
  onCook: (method: "bake" | "fry") => void;
  onCut: () => void;
  onServe: () => void;
  onReset: () => void;
};

const DumplingBowl: FC<DumplingBowlProps> = ({
  selectedIngredients,
  cookingStep,
  cooking,
  cookedDish,
  onMix,
  onCook,
  onCut,
  onServe,
  onReset,
}) => {
  const renderStepContent = () => {
    if (cookedDish) {
      return (
        <div className="cooked-dish">
          <h3>완성!</h3>
          <p className="dish-name">{cookedDish}</p>
        </div>
      );
    }

    if (cooking) {
      const stepMessages = {
        select: "재료 준비 중...",
        mix: "섞는 중...",
        cook: "요리 중...",
        cut: "자르는 중...",
        done: "서빙 중...",
      };
      return (
        <div className="cooking-animation">
          <p>{stepMessages[cookingStep]}</p>
          <div className="cooking-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </div>
        </div>
      );
    }

    switch (cookingStep) {
      case "select":
        return selectedIngredients.length === 0 ? (
          <p className="empty-hint">재료를 선택하세요</p>
        ) : (
          <div className="selected-stack">
            {selectedIngredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="selected-chip"
                style={{ backgroundColor: ingredient.color }}
              >
                <span>{ingredient.fallbackEmoji}</span>
                <strong>{ingredient.name}</strong>
              </div>
            ))}
          </div>
        );

      case "mix":
        return (
          <div className="step-content">
            <h4>재료가 준비되었습니다!</h4>
            <p>이제 섞어볼까요?</p>
          </div>
        );

      case "cook":
        return (
          <div className="step-content">
            <h4>섞기가 완료되었습니다!</h4>
            <p>어떻게 요리할까요?</p>
          </div>
        );

      case "cut":
        return (
          <div className="step-content">
            <h4>요리가 완료되었습니다!</h4>
            <p>자르거나 서빙할까요?</p>
          </div>
        );

      default:
        return null;
    }
  };

  const renderStepActions = () => {
    if (cooking || cookedDish) return null;

    switch (cookingStep) {
      case "select":
        return selectedIngredients.length > 0 ? (
          <button type="button" className="primary-button" onClick={onMix}>
            섞기
          </button>
        ) : null;

      case "mix":
        return (
          <div className="cooking-options">
            <button
              type="button"
              className="primary-button"
              onClick={() => onCook("bake")}
            >
              굽기
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={() => onCook("fry")}
            >
              튀기기
            </button>
          </div>
        );

      case "cook":
        return (
          <button type="button" className="primary-button" onClick={onCut}>
            자르기
          </button>
        );

      case "cut":
        return (
          <button type="button" className="primary-button" onClick={onServe}>
            서빙하기
          </button>
        );

      default:
        return null;
    }
  };

  return (
    <section className="dumpling-bowl-card">
      <div className="bowl-visual">
        <div className="dumpling-plate">{renderStepContent()}</div>
      </div>
      <div className="bowl-actions">
        <div className="slot-info">
          단계:{" "}
          {cookingStep === "select"
            ? "재료 선택"
            : cookingStep === "mix"
              ? "섞기"
              : cookingStep === "cook"
                ? "요리하기"
                : cookingStep === "cut"
                  ? "자르기"
                  : "완성"}
        </div>
        <div className="button-row">
          {renderStepActions()}
          <button type="button" className="secondary-button" onClick={onReset}>
            처음부터
          </button>
        </div>
      </div>
    </section>
  );
};

export default DumplingBowl;
