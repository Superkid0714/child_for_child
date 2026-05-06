import { useState } from "react";
import type { Judge } from "../types/game";
import { judges } from "../data/judges";
import JudgeCard from "./JudgeCard";

type JudgeSelectProps = {
  selectedJudge: Judge | null;
  onSelectJudge: (judge: Judge) => void;
  onConfirmJudge: (judge: Judge) => void;
};

function JudgeSelect({ selectedJudge, onSelectJudge, onConfirmJudge }: JudgeSelectProps) {
  const [localSelected, setLocalSelected] = useState<Judge | null>(selectedJudge);

  const handleJudgeSelect = (judge: Judge) => {
    setLocalSelected(judge);
    onSelectJudge(judge);
  };

  const handleConfirm = () => {
    if (localSelected) onConfirmJudge(localSelected);
  };

  return (
    <div className="judge-select-screen">
      <h2 className="judge-select-title">오늘의 심사위원</h2>
      <p className="judge-select-hint">누구에게 평가받을까요?</p>

      <div className="judge-grid">
        {judges.map((judge) => (
          <JudgeCard
            key={judge.id}
            judge={judge}
            isSelected={localSelected?.id === judge.id}
            onSelect={handleJudgeSelect}
          />
        ))}
      </div>

      <button
        type="button"
        className="confirm-judge-button"
        disabled={!localSelected}
        onClick={handleConfirm}
      >
        {localSelected ? `${localSelected.name}에게 평가받기` : "심사위원을 선택해주세요"}
      </button>
    </div>
  );
}

export default JudgeSelect;
