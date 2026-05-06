import { useState } from "react";
import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";

type IngredientCardProps = {
  ingredient: PokemonIngredient;
  selected: boolean;
  onClick: (ingredient: PokemonIngredient) => void;
};

const IngredientCard: FC<IngredientCardProps> = ({
  ingredient,
  selected,
  onClick,
}) => {
  const [imageError, setImageError] = useState(false);
  const showImage = ingredient.imagePath && !imageError;

  return (
    <button
      type="button"
      className={`ingredient-card ${selected ? "selected" : ""}`}
      onClick={() => onClick(ingredient)}
    >
      <div className="plate-base">
        <div
          className="ingredient-meta"
          style={{ backgroundColor: ingredient.color }}
        >
          {showImage ? (
            <img
              src={ingredient.imagePath}
              alt={ingredient.name}
              className="ingredient-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="ingredient-emoji">{ingredient.fallbackEmoji}</span>
          )}
        </div>
      </div>
      <div className="ingredient-info">
        <strong>{ingredient.name}</strong>
        <span>{ingredient.flavor}</span>
      </div>
      {selected && <div className="selected-mark">선택됨</div>}
    </button>
  );
};

export default IngredientCard;
