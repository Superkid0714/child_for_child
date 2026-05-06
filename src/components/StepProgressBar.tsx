import type { FC } from "react";

type StepProgressBarProps = {
  currentStep: number;
};

const steps = [
  { key: "judgeSelect", label: "심사위원 선택", icon: "👨‍⚖️" },
  { key: "select", label: "재료 선택", icon: "🧺" },
  { key: "mix", label: "섞기", icon: "🥣" },
  { key: "cook", label: "요리", icon: "🍳" },
  { key: "cut", label: "자르기", icon: "🔪" },
  { key: "serve", label: "서빙", icon: "🍽️" },
  { key: "done", label: "완성", icon: "✨" },
  { key: "judgeReview", label: "심사 평가", icon: "🏆" },
] as const;

const StepProgressBar: FC<StepProgressBarProps> = ({ currentStep }) => {
  const getStepStatus = (stepIndex: number, current: number) => {
    if (stepIndex < current) return "completed";
    if (stepIndex === current) return "current";
    return "pending";
  };

  return (
    <div className="step-progress-bar">
      <div className="progress-container">
        {steps.map((step, index) => {
          const status = getStepStatus(index, currentStep);
          return (
            <div key={step.key} className={`step-item ${status}`}>
              <div className="step-icon">
                {status === "completed" ? "✅" : step.icon}
              </div>
              <div className="step-label">{step.label}</div>
              {index < steps.length - 1 && <div className="step-connector" />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgressBar;
