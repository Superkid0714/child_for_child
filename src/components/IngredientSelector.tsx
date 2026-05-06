import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";
import IngredientCard from "./IngredientCard";

type IngredientSelectorProps = {
  ingredients: PokemonIngredient[];
  selectedIds: string[];
  onSelect: (ingredient: PokemonIngredient) => void;
};

const IngredientSelector: FC<IngredientSelectorProps> = ({
  ingredients,
  selectedIds,
  onSelect,
}) => {
  return (
    <section className="ingredient-board simple-board">
      <div className="selector-header">
        <h3>재료판</h3>
        <p>필요한 재료를 클릭하면 자동으로 만두가 완성됩니다.</p>
      </div>
      <div className="board-grid">
        {ingredients.map((ingredient) => (
          <IngredientCard
            key={ingredient.id}
            ingredient={ingredient}
            selected={selectedIds.includes(ingredient.id)}
            onClick={onSelect}
          />
        ))}
      </div>
    </section>
  );
};

export default IngredientSelector;
