import type { FC } from "react";

type GameHeaderProps = {
  score: number;
  timeLeft: number;
  level: number;
  failures: number;
  isWarning: boolean;
  isCritical: boolean;
};

const GameHeader: FC<GameHeaderProps> = ({
  score,
  timeLeft,
  level,
  failures,
  isWarning,
  isCritical,
}) => {
  return (
    <header className="game-header">
      <div>
        <h1>포켓몬 만두 장인</h1>
        <p className="subtitle">
          주문서를 확인하고 재료판에서 필요한 포켓몬을 빠르게 골라 만두를 빚어보세요.
        </p>
      </div>
      <div className="stats-row">
        <div className="stat-card">
          <span>점수</span>
          <strong>{score}</strong>
        </div>
        <div className={`stat-card ${isWarning ? "warn" : ""} ${isCritical ? "critical" : ""}`}>
          <span>남은 시간</span>
          <strong>{timeLeft}s</strong>
        </div>
        <div className="stat-card">
          <span>레벨</span>
          <strong>{level}</strong>
        </div>
        <div className="stat-card">
          <span>실패</span>
          <strong>{failures} / 5</strong>
        </div>
      </div>
    </header>
  );
};

export default GameHeader;
