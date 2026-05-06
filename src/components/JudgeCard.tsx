import { useState } from "react";
import type { Judge } from "../types/game";

type JudgeCardProps = {
  judge: Judge;
  isSelected: boolean;
  onSelect: (judge: Judge) => void;
};

function JudgeCard({ judge, isSelected, onSelect }: JudgeCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`judge-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(judge)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(judge)}
    >
      <div className="judge-card-portrait">
        {!imgError ? (
          <img
            src={judge.imagePath}
            alt={judge.name}
            onError={() => setImgError(true)}
            className="judge-portrait-img"
          />
        ) : (
          <div className="judge-portrait-fallback">
            <span className="judge-fallback-emoji">{judge.fallbackEmoji}</span>
          </div>
        )}
      </div>

      <div className="judge-card-footer">
        <p className="judge-card-name">{judge.name}</p>
        <p className="judge-card-title">{judge.title}</p>
      </div>

      {isSelected && <div className="judge-check-badge">✓</div>}
    </div>
  );
}

export default JudgeCard;
