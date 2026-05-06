import { useState } from "react";
import type { FC } from "react";
import type { PokemonIngredient } from "../types/game";

type MixingBowlProps = {
  selectedIngredients: PokemonIngredient[];
  cooking: boolean;
  onStartMix: () => void;
  stepMessage: string;
};

function IngImg({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [err, setErr] = useState(false);
  if (err) return null;
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} />;
}

const MixingBowl: FC<MixingBowlProps> = ({
  selectedIngredients,
  cooking,
  onStartMix,
  stepMessage,
}) => {
  const [bowlErr, setBowlErr] = useState(false);

  return (
    <div className="cooking-stage mix-stage">
      <div className="stage-message">{stepMessage}</div>

      <div className="mixing-bowl">
        <div className="bowl-container">
          <div className="bowl-img-wrap">
            {!bowlErr ? (
              <img
                src="/assets/cooking/mixing-bowl.png"
                alt="믹싱볼"
                className="bowl-main-img"
                onError={() => setBowlErr(true)}
              />
            ) : (
              <span className="bowl-fallback">🥣</span>
            )}

            <div className={`mixing-contents ${cooking ? "mixing-spin-group" : ""}`}>
              {selectedIngredients.map((ing, index) => (
                <div
                  key={ing.id}
                  className={`mixing-ingredient ${cooking ? "mixing-spin" : ""}`}
                  data-delay={index}
                >
                  <IngImg
                    src={ing.imagePath ?? ""}
                    alt={ing.name}
                    className="mixing-ing-img"
                  />
                  {(!ing.imagePath) && (
                    <span className="mixing-ing-emoji">{ing.fallbackEmoji}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {cooking && (
            <div className="mixing-effects">
              <span className="effect-text">휙!</span>
              <span className="effect-text">휙!</span>
              <span className="effect-text">휙!</span>
            </div>
          )}
        </div>
      </div>

      <div className="stage-actions">
        {!cooking && (
          <button type="button" className="primary-button" onClick={onStartMix}>
            섞기 시작!
          </button>
        )}
      </div>
    </div>
  );
};

export default MixingBowl;
