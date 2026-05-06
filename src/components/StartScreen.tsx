import { useState } from "react";
import type { FC } from "react";

type StartScreenProps = {
  onStart: () => void;
};

const StartScreen: FC<StartScreenProps> = ({ onStart }) => {
  const [logoErr, setLogoErr] = useState(false);

  return (
    <div className="start-screen">
      <div className="start-card">
        <div className="start-logo-wrap">
          {!logoErr ? (
            <img
              src="/assets/ui/title-logo.png"
              alt="포켓몬 만두 게임 로고"
              className="start-logo-img"
              onError={() => setLogoErr(true)}
            />
          ) : (
            <div className="start-logo-fallback">🥟</div>
          )}
        </div>
        <h1>포켓몬들이 만두 재료가 되어 주방에 모였다!</h1>
        <p>
          손님들의 주문이 몰려오기 전에 빠르게 재료를 골라 만두를 빚어라! 정확한
          조합과 빠른 손놀림이 최고의 만두 장인을 만든다.
        </p>
        <ul>
          <li>주문서 확인 → 재료판에서 빠르게 선택 → 만두 빚기!</li>
          <li>시간 제한 60초, 실패 5회까지 허용</li>
          <li>콤보와 특수 주문을 노리면 점수가 폭발!</li>
        </ul>
        <button
          type="button"
          className="primary-button start-button"
          onClick={onStart}
        >
          주방 입장하기
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
