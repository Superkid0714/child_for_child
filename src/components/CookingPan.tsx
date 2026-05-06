import { useState } from "react";
import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";

type CookingPanProps = {
  selectedIngredients: PokemonIngredient[];
  cooking: boolean;
  cookingMethod: "grill" | "fry" | null;
  onSelectCookingMethod: (method: "grill" | "fry") => void;
  stepMessage: string;
};

function PanIngredient({ ing, index }: { ing: PokemonIngredient; index: number }) {
  const [err, setErr] = useState(false);
  return (
    <div className="pan-ingredient" data-delay={index}>
      {!err && ing.imagePath ? (
        <img src={ing.imagePath} alt={ing.name} className="pan-ing-img" onError={() => setErr(true)} />
      ) : (
        <span className="pan-ing-emoji">{ing.fallbackEmoji}</span>
      )}
    </div>
  );
}

const CookingPan: FC<CookingPanProps> = ({
  selectedIngredients,
  cooking,
  cookingMethod,
  onSelectCookingMethod,
  stepMessage,
}) => {
  const [grillErr, setGrillErr] = useState(false);
  const [fryErr, setFryErr] = useState(false);
  const [fireErr, setFireErr] = useState(false);

  const renderScene = () => {
    if (!cookingMethod) {
      return (
        <div className="cooking-selection">
          <div className="method-choice">
            <button
              type="button"
              className="cooking-method-button grill-button"
              onClick={() => onSelectCookingMethod("grill")}
            >
              {!grillErr ? (
                <img
                  src="/assets/cooking/grill-pan.png"
                  alt="굽기"
                  className="method-img"
                  onError={() => setGrillErr(true)}
                />
              ) : (
                <span className="method-icon">🍳</span>
              )}
              <div className="method-label">굽기</div>
              <div className="method-desc">노릇노릇하게 굽기</div>
            </button>

            <button
              type="button"
              className="cooking-method-button fry-button"
              onClick={() => onSelectCookingMethod("fry")}
            >
              {!fryErr ? (
                <img
                  src="/assets/cooking/fry-pot.png"
                  alt="튀기기"
                  className="method-img"
                  onError={() => setFryErr(true)}
                />
              ) : (
                <span className="method-icon">🥘</span>
              )}
              <div className="method-label">튀기기</div>
              <div className="method-desc">바삭바삭하게 튀기기</div>
            </button>
          </div>
        </div>
      );
    }

    if (cookingMethod === "grill") {
      return (
        <div className="cooking-pan grill-pan">
          <div className={`pan-container ${cooking ? "pan-shake" : ""}`}>
            <div className="pan-img-wrap">
              {!grillErr ? (
                <img
                  src="/assets/cooking/grill-pan.png"
                  alt="프라이팬"
                  className="pan-main-img"
                  onError={() => setGrillErr(true)}
                />
              ) : (
                <span className="pan-fallback">🍳</span>
              )}
              <div className="pan-contents">
                {selectedIngredients.map((ing, i) => (
                  <PanIngredient key={ing.id} ing={ing} index={i} />
                ))}
              </div>
            </div>
            <div className="grill-effects">
              {!fireErr ? (
                <img
                  src="/assets/cooking/fire-effect.png"
                  alt="불꽃"
                  className="fire-img"
                  onError={() => setFireErr(true)}
                />
              ) : (
                <span className="fire-effect">🔥</span>
              )}
              <span className="sizzle-text">지글지글!</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="cooking-pan fry-pan">
        <div className="pan-container">
          <div className="pan-img-wrap">
            {!fryErr ? (
              <img
                src="/assets/cooking/fry-pot.png"
                alt="냄비"
                className="pan-main-img"
                onError={() => setFryErr(true)}
              />
            ) : (
              <span className="pan-fallback">🥘</span>
            )}
            <div className="fry-contents">
              {selectedIngredients.map((ing, i) => (
                <PanIngredient key={ing.id} ing={ing} index={i} />
              ))}
            </div>
          </div>
          <div className="fry-effects">
            <span className="bubble-effect">💭</span>
            <span className="bubble-effect">💭</span>
            <span className="fry-text">보글보글!</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="cooking-stage cook-stage">
      <div className="stage-message">{stepMessage}</div>
      {renderScene()}
    </div>
  );
};

export default CookingPan;
