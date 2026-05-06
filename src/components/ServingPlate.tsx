import { useState } from "react";
import type { FC } from "react";

type ServingPlateProps = {
  cooking: boolean;
  cookingMethod: "grill" | "fry" | null;
  onStartServe: () => void;
  stepMessage: string;
};

const ServingPlate: FC<ServingPlateProps> = ({
  cooking,
  cookingMethod,
  onStartServe,
  stepMessage,
}) => {
  const [plateErr, setPlateErr] = useState(false);
  const [dumplingErr, setDumplingErr] = useState(false);
  const [steamErr, setSteamErr] = useState(false);

  const dumplingImg =
    cookingMethod === "fry"
      ? "/assets/cooking/dumpling-fried.png"
      : "/assets/cooking/dumpling-grilled.png";

  return (
    <div className="cooking-stage serve-stage">
      <div className="stage-message">{stepMessage}</div>

      <div className="serving-plate">
        <div className={`plate-container ${cooking ? "plate-bounce" : ""}`}>
          <div className="plate-img-wrap">
            {!plateErr ? (
              <img
                src="/assets/cooking/serving-plate.png"
                alt="접시"
                className="plate-main-img"
                onError={() => setPlateErr(true)}
              />
            ) : (
              <span className="plate-fallback">🍽️</span>
            )}

            {cooking && (
              <div className="served-dumplings">
                {!dumplingErr ? (
                  <>
                    <img src={dumplingImg} alt="만두" className="served-dumpling-img d1 reveal-pop" onError={() => setDumplingErr(true)} />
                    <img src={dumplingImg} alt="만두" className="served-dumpling-img d2 reveal-pop" onError={() => setDumplingErr(true)} />
                    <img src={dumplingImg} alt="만두" className="served-dumpling-img d3 reveal-pop" onError={() => setDumplingErr(true)} />
                  </>
                ) : (
                  <>
                    <span className="served-piece piece-1 reveal-pop">🥟</span>
                    <span className="served-piece piece-2 reveal-pop">🥟</span>
                    <span className="served-piece piece-3 reveal-pop">🥟</span>
                  </>
                )}
              </div>
            )}
          </div>

          {cooking && (
            <div className="serve-effects">
              {!steamErr ? (
                <img
                  src="/assets/cooking/steam-effect.png"
                  alt="김"
                  className="steam-img sparkle"
                  onError={() => setSteamErr(true)}
                />
              ) : (
                <>
                  <span className="sparkle-effect sparkle">✨</span>
                  <span className="sparkle-effect sparkle">✨</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="stage-actions">
        {!cooking && (
          <button type="button" className="primary-button" onClick={onStartServe}>
            서빙하기!
          </button>
        )}
      </div>
    </div>
  );
};

export default ServingPlate;
