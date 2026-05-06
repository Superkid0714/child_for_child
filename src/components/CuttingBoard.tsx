import { useState } from "react";
import type { FC } from "react";

type CuttingBoardProps = {
  cooking: boolean;
  onStartCut: () => void;
  stepMessage: string;
};

const CuttingBoard: FC<CuttingBoardProps> = ({ cooking, onStartCut, stepMessage }) => {
  const [boardErr, setBoardErr] = useState(false);
  const [knifeErr, setKnifeErr] = useState(false);
  const [dumplingErr, setDumplingErr] = useState(false);

  return (
    <div className="cooking-stage cut-stage">
      <div className="stage-message">{stepMessage}</div>

      <div className="cutting-board">
        <div className="board-container">
          <div className="board-img-wrap">
            {!boardErr ? (
              <img
                src="/assets/cooking/cutting-board.png"
                alt="도마"
                className="board-main-img"
                onError={() => setBoardErr(true)}
              />
            ) : (
              <span className="board-fallback">🟫</span>
            )}

            <div className="dumpling-on-board">
              {!dumplingErr ? (
                <img
                  src="/assets/cooking/dumpling-raw.png"
                  alt="만두"
                  className={`dumpling-img ${cooking ? "dumpling-cut-anim" : ""}`}
                  onError={() => setDumplingErr(true)}
                />
              ) : (
                <span className="dumpling-fallback">🥟</span>
              )}

              {cooking && (
                <div className="cut-pieces">
                  <span className="piece piece-1">🥟</span>
                  <span className="piece piece-2">🥟</span>
                  <span className="piece piece-3">🥟</span>
                </div>
              )}
            </div>
          </div>

          <div className={`knife-wrap ${cooking ? "knife-chop" : ""}`}>
            {!knifeErr ? (
              <img
                src="/assets/cooking/knife.png"
                alt="칼"
                className="knife-img"
                onError={() => setKnifeErr(true)}
              />
            ) : (
              <span className="knife-fallback">🔪</span>
            )}
          </div>

          {cooking && (
            <div className="cut-effects">
              <span className="chop-text">착!</span>
              <span className="chop-text">착!</span>
              <span className="chop-text">착!</span>
            </div>
          )}
        </div>
      </div>

      <div className="stage-actions">
        {!cooking && (
          <button type="button" className="primary-button" onClick={onStartCut}>
            자르기!
          </button>
        )}
      </div>
    </div>
  );
};

export default CuttingBoard;
