import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";

type ResultRevealProps = {
  cookedDish: string | null;
  cookedDishDescription: string;
  cookedDishFlavorText: string;
  isHiddenRecipe: boolean;
  selectedIngredients: PokemonIngredient[];
  cookingMethod: "grill" | "fry" | null;
  stepMessage: string;
  onReset: () => void;
  onRequestJudgeReview: () => void;
};

const ResultReveal: FC<ResultRevealProps> = ({
  cookedDish,
  cookedDishDescription,
  cookedDishFlavorText,
  isHiddenRecipe,
  selectedIngredients,
  cookingMethod,
  stepMessage,
  onReset,
  onRequestJudgeReview,
}) => {
  return (
    <div className="cooking-stage result-stage">
      <div className="stage-message">{stepMessage}</div>
      <div className={`result-reveal reveal-pop${isHiddenRecipe ? " result-hidden" : ""}`}>
        {isHiddenRecipe && (
          <div className="hidden-recipe-banner">
            <span className="hidden-recipe-icon">🔍</span>
            <span className="hidden-recipe-label">숨겨진 레시피 발견!</span>
            <span className="hidden-recipe-icon">🔍</span>
          </div>
        )}
        <div className="result-header">
          <h2 className="result-title">{isHiddenRecipe ? "???!" : "짜잔!"}</h2>
          <div className="result-dish">
            <div className="dish-name">{cookedDish}</div>
            <div className="dish-icon">{isHiddenRecipe ? "🌟" : "🍽️"}</div>
          </div>
          {cookedDishDescription && (
            <p className="dish-description">{cookedDishDescription}</p>
          )}
          {cookedDishFlavorText && (
            <p className="dish-flavor-text">"{cookedDishFlavorText}"</p>
          )}
        </div>

        <div className="result-details">
          <div className="detail-section">
            <h4>사용한 재료</h4>
            <div className="ingredients-list">
              {selectedIngredients.map((ingredient) => (
                <div key={ingredient.id} className="ingredient-item">
                  <span className="ingredient-emoji">{ingredient.fallbackEmoji}</span>
                  <span className="ingredient-name">{ingredient.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h4>요리 방법</h4>
            <div className="cooking-method">
              {cookingMethod === "grill" ? "🍳 굽기" : "🥘 튀기기"}
            </div>
          </div>
        </div>

        <div className="result-sparkles">
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
        </div>
      </div>

      <div className="stage-actions">
        <button
          type="button"
          className="primary-button judge-button"
          onClick={onRequestJudgeReview}
        >
          심사받기!
        </button>
        <button type="button" className="secondary-button" onClick={onReset}>
          처음부터
        </button>
      </div>
    </div>
  );
};

export default ResultReveal;
