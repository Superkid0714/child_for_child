import { useState, useEffect } from "react";
import type { Judge, JudgeEvaluation, PokemonIngredient } from "../types/game";

type JudgeReviewProps = {
  selectedJudge: Judge;
  selectedIngredients: PokemonIngredient[];
  cookedDish: string;
  cookingMethod: "grill" | "fry" | null;
  evaluation: JudgeEvaluation;
  onRestart: () => void;
  onChangeJudge: () => void;
};

function JudgeReview({
  selectedJudge,
  selectedIngredients,
  cookedDish,
  cookingMethod,
  evaluation,
  onRestart,
  onChangeJudge,
}: JudgeReviewProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [showGrade, setShowGrade] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [showReaction, setShowReaction] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = evaluation.score / steps;
    let currentScore = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      currentScore += increment;
      setDisplayScore(Math.min(Math.round(currentScore), evaluation.score));

      if (step >= steps) {
        clearInterval(timer);
        setShowGrade(true);
        setTimeout(() => {
          setShowComment(true);
          setTimeout(() => {
            setShowReaction(true);
          }, 1000);
        }, 800);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [evaluation.score]);

  const getGradeEmoji = (grade: string) => {
    switch (grade) {
      case "SS": return "👑";
      case "S": return "⭐";
      case "A": return "🎯";
      case "B": return "👍";
      case "C": return "💪";
      default: return "🤔";
    }
  };

  const cookingMethodLabel = cookingMethod === "grill" ? "굽기" : cookingMethod === "fry" ? "튀기기" : "-";

  return (
    <div className="judge-review">
      <div className="judge-review-header">
        <div className="judge-avatar-large">
          {!imgError ? (
            <img
              src={selectedJudge.imagePath}
              alt={selectedJudge.name}
              onError={() => setImgError(true)}
              className="judge-avatar-img"
            />
          ) : (
            <span className="judge-avatar-emoji">{selectedJudge.fallbackEmoji}</span>
          )}
        </div>
        <div className="judge-review-identity">
          <h3 className="judge-review-name">{selectedJudge.name}</h3>
          <p className="judge-review-title">{selectedJudge.title}</p>
        </div>
      </div>

      <div className="judge-review-dish">
        <h2 className="review-dish-name">🍽️ {cookedDish}</h2>
        <div className="review-dish-meta">
          <span className="review-cooking-method">조리법: {cookingMethodLabel}</span>
        </div>
        <div className="review-ingredients">
          {selectedIngredients.map((ing) => (
            <span key={ing.id} className="review-ingredient-tag">
              {ing.fallbackEmoji} {ing.name}
            </span>
          ))}
        </div>
      </div>

      <div className="evaluation-section">
        <div className="score-display">
          <div className="score-count">{displayScore}</div>
          <div className="score-label">점</div>
        </div>

        {showGrade && (
          <div className={`grade-stamp ${evaluation.grade === "SS" ? "legendary-review" : ""}`}>
            <span className="grade-stamp-emoji">{getGradeEmoji(evaluation.grade)}</span>
            <span className={`grade-stamp-text grade-${evaluation.grade}`}>
              {evaluation.grade}
            </span>
            {evaluation.grade === "SS" && (
              <div className="legendary-badge">전설의 평가!</div>
            )}
          </div>
        )}

        {showComment && (
          <div className="judge-speech-bubble">
            <div className="bubble-tail" />
            <p className="bubble-content">{evaluation.comment}</p>
          </div>
        )}

        {showReaction && (
          <div className="reaction-display">
            <span className="reaction-text">"{evaluation.reaction}"</span>
          </div>
        )}

        {showReaction && (
          <div className="evaluation-details">
            {evaluation.bonusReasons.length > 0 && (
              <div className="bonus-list">
                <h4>보너스 요소</h4>
                <ul>
                  {evaluation.bonusReasons.map((reason, i) => (
                    <li key={i}>✅ {reason}</li>
                  ))}
                </ul>
              </div>
            )}
            {evaluation.penaltyReasons.length > 0 && (
              <div className="penalty-list">
                <h4>감점 요소</h4>
                <ul>
                  {evaluation.penaltyReasons.map((reason, i) => (
                    <li key={i}>❌ {reason}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="review-actions">
        <button type="button" className="primary-button" onClick={onRestart}>
          다시 만들기
        </button>
        <button type="button" className="secondary-button" onClick={onChangeJudge}>
          심사위원 다시 선택하기
        </button>
      </div>
    </div>
  );
}

export default JudgeReview;
