import type { FC } from "react";

type GameResultModalProps = {
  score: number;
  maxLevel: number;
  successCount: number;
  highestCombo: number;
  failures: number;
  onRestart: () => void;
};

const getRankLabel = (score: number) => {
  if (score >= 2000) return "전설의 만두 마스터";
  if (score >= 1000) return "포켓몬 만두 장인";
  if (score >= 500) return "동네 만두집 알바생";
  return "초보 만두 수련생";
};

const GameResultModal: FC<GameResultModalProps> = ({
  score,
  maxLevel,
  successCount,
  highestCombo,
  failures,
  onRestart,
}) => {
  return (
    <div className="result-modal-overlay">
      <div className="result-modal">
        <h2>주방이 잠시 쉬어요!</h2>
        <p>연속된 주문을 끝내고 결과를 확인해 보세요.</p>
        <div className="result-grid">
          <div className="result-item">
            <span>최종 점수</span>
            <strong>{score}</strong>
          </div>
          <div className="result-item">
            <span>도달 레벨</span>
            <strong>{maxLevel}</strong>
          </div>
          <div className="result-item">
            <span>성공한 만두 수</span>
            <strong>{successCount}</strong>
          </div>
          <div className="result-item">
            <span>최고 콤보</span>
            <strong>{highestCombo}</strong>
          </div>
          <div className="result-item full-width">
            <span>플레이어 등급</span>
            <strong>{getRankLabel(score)}</strong>
          </div>
        </div>
        <button type="button" className="primary-button" onClick={onRestart}>
          다시 도전하기
        </button>
      </div>
    </div>
  );
};

export default GameResultModal;
