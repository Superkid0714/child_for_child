import type { FC } from "react";
import type { PokemonIngredient, CookingStep } from "../types/game";
import MixingBowl from "./MixingBowl";
import CookingPan from "./CookingPan";
import CuttingBoard from "./CuttingBoard";
import ServingPlate from "./ServingPlate";
import ResultReveal from "./ResultReveal";

type CookingStageViewProps = {
  cookingStep: CookingStep;
  cooking: boolean;
  cookingMethod: "grill" | "fry" | null;
  selectedIngredients: PokemonIngredient[];
  cookedDish: string | null;
  cookedDishDescription: string;
  cookedDishFlavorText: string;
  isHiddenRecipe: boolean;
  stepMessage: string;
  onStartMix: () => void;
  onSelectCookingMethod: (method: "grill" | "fry") => void;
  onStartCut: () => void;
  onStartServe: () => void;
  onRequestJudgeReview: () => void;
  onReset: () => void;
};

const CookingStageView: FC<CookingStageViewProps> = ({
  cookingStep,
  cooking,
  cookingMethod,
  selectedIngredients,
  cookedDish,
  cookedDishDescription,
  cookedDishFlavorText,
  isHiddenRecipe,
  stepMessage,
  onStartMix,
  onSelectCookingMethod,
  onStartCut,
  onStartServe,
  onRequestJudgeReview,
  onReset,
}) => {
  const renderStage = () => {
    switch (cookingStep) {
      case "select":
        return (
          <div className="cooking-stage select-stage">
            <div className="stage-message">{stepMessage}</div>
            <div className="selecting-bowl">
              {selectedIngredients.length === 0 ? (
                <div className="empty-bowl">
                  <div className="bowl-icon">🍽️</div>
                  <p>포켓몬 재료를 골라주세요!</p>
                </div>
              ) : (
                <div className="filled-bowl">
                  {selectedIngredients.map((ingredient, index) => (
                    <div
                      key={ingredient.id}
                      className="bowl-ingredient ingredient-pop"
                      style={{
                        backgroundColor: ingredient.color,
                        animationDelay: `${index * 0.1}s`,
                      }}
                    >
                      <span>{ingredient.fallbackEmoji}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="stage-actions">
              <button
                type="button"
                className="primary-button"
                onClick={onStartMix}
                disabled={selectedIngredients.length === 0}
              >
                섞으러 가기!
              </button>
            </div>
          </div>
        );

      case "mix":
        return (
          <MixingBowl
            selectedIngredients={selectedIngredients}
            cooking={cooking}
            onStartMix={onStartMix}
            stepMessage={stepMessage}
          />
        );

      case "cook":
        return (
          <CookingPan
            selectedIngredients={selectedIngredients}
            cooking={cooking}
            cookingMethod={cookingMethod}
            onSelectCookingMethod={onSelectCookingMethod}
            stepMessage={stepMessage}
          />
        );

      case "cut":
        return (
          <CuttingBoard
            cooking={cooking}
            onStartCut={onStartCut}
            stepMessage={stepMessage}
          />
        );

      case "serve":
        return (
          <ServingPlate
            cooking={cooking}
            cookingMethod={cookingMethod}
            onStartServe={onStartServe}
            stepMessage={stepMessage}
          />
        );

      case "done":
        return (
          <ResultReveal
            cookedDish={cookedDish}
            cookedDishDescription={cookedDishDescription}
            cookedDishFlavorText={cookedDishFlavorText}
            isHiddenRecipe={isHiddenRecipe}
            selectedIngredients={selectedIngredients}
            cookingMethod={cookingMethod}
            stepMessage={stepMessage}
            onReset={onReset}
            onRequestJudgeReview={onRequestJudgeReview}
          />
        );

      default:
        return null;
    }
  };

  return <section className="cooking-stage-view">{renderStage()}</section>;
};

export default CookingStageView;
