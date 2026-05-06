import { useRef, useCallback } from "react";

const MAIN_SRC = "/assets/audio/bgm.mp3";
const JUDGE_SRC = "/assets/audio/judge-bgm.mp3";

export function useGameAudio() {
  const mainRef = useRef<HTMLAudioElement | null>(null);
  const judgeRef = useRef<HTMLAudioElement | null>(null);

  const getMain = () => {
    if (!mainRef.current) {
      mainRef.current = new Audio(MAIN_SRC);
      mainRef.current.loop = true;
      mainRef.current.volume = 0.45;
    }
    return mainRef.current;
  };

  const getJudge = () => {
    if (!judgeRef.current) {
      judgeRef.current = new Audio(JUDGE_SRC);
      judgeRef.current.loop = true;
      judgeRef.current.volume = 0.45;
    }
    return judgeRef.current;
  };

  const playMain = useCallback(() => {
    const judge = getJudge();
    judge.pause();

    const main = getMain();
    main.play().catch(() => {});
  }, []);

  const playJudge = useCallback(() => {
    const main = getMain();
    main.pause();

    const judge = getJudge();
    judge.currentTime = 0;
    judge.play().catch(() => {});
  }, []);

  const stop = useCallback(() => {
    getMain().pause();
    getJudge().pause();
  }, []);

  return { playMain, playJudge, stop };
}
