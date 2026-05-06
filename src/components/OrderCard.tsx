import type { FC } from "react";
import type { DumplingRecipe, PokemonIngredient } from "../types/game";

type OrderCardProps = {
  recipe: DumplingRecipe;
  ingredients: PokemonIngredient[];
};

const OrderCard: FC<OrderCardProps> = ({ recipe, ingredients }) => {
  const requiredItems = ingredients.filter((ingredient) =>
    recipe.requiredIngredientIds.includes(ingredient.id),
  );

  return (
    <section className="order-card simple-order-card">
      <div className="order-banner">
        <div className="order-tag">만들기</div>
        <h2>재료 확인</h2>
        <p>필요한 재료를 클릭하면 됩니다.</p>
      </div>
      <div className="order-content">
        <p className="order-label">필요 재료</p>
        <div className="order-hint-list">
          {requiredItems.map((item) => (
            <span
              key={item.id}
              className="order-hint-pill"
              style={{ backgroundColor: item.color }}
            >
              {item.name}
            </span>
          ))}
        </div>
        <div className="order-note simple-note">
          <span>{recipe.baseScore ?? 100}점 기본</span>
          <span>
            {recipe.bonusTime
              ? `+${recipe.bonusTime}초 보너스`
              : "정확하게 고르면 추가 보너스"}
          </span>
        </div>
      </div>
    </section>
  );
};

export default OrderCard;
