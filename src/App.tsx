import { useState } from "react";
import { pokemonIngredients } from "./data/pokemonIngredients";
import type { Judge, JudgeEvaluation, CookingStep } from "./types/game";
import { generateDishResult } from "./utils/recipeUtils";
import { evaluateDish } from "./utils/judgeUtils";
import { useGameAudio } from "./hooks/useGameAudio";
import StepProgressBar from "./components/StepProgressBar";
import CookingStageView from "./components/CookingStageView";
import IngredientSelector from "./components/IngredientSelector";
import StartScreen from "./components/StartScreen";
import JudgeSelect from "./components/JudgeSelect";
import JudgeReview from "./components/JudgeReview";

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function createRandomBoard(): typeof pokemonIngredients {
  return shuffle([...pokemonIngredients]);
}

function App() {
  const { playMain, playJudge, stop } = useGameAudio();
  const [started, setStarted] = useState(false);
  const [selectedIngredients, setSelectedIngredients] = useState<typeof pokemonIngredients>([]);
  const [cookingStep, setCookingStep] = useState<CookingStep>("judgeSelect");
  const [cooking, setCooking] = useState(false);
  const [cookingMethod, setCookingMethod] = useState<"grill" | "fry" | null>(null);
  const [cookedDish, setCookedDish] = useState<string | null>(null);
  const [cookedDishDescription, setCookedDishDescription] = useState<string>("");
  const [cookedDishFlavorText, setCookedDishFlavorText] = useState<string>("");
  const [isSpecialRecipe, setIsSpecialRecipe] = useState<boolean>(false);
  const [isHiddenRecipe, setIsHiddenRecipe] = useState<boolean>(false);
  const [stepMessage, setStepMessage] = useState("게임을 시작하세요!");
  const [boardIngredients] = useState(() => createRandomBoard());
  const [selectedJudge, setSelectedJudge] = useState<Judge | null>(null);
  const [judgeEvaluation, setJudgeEvaluation] = useState<JudgeEvaluation | null>(null);

  const handleStartGame = () => {
    setStarted(true);
    setCookingStep("judgeSelect");
    setStepMessage("오늘의 심사위원을 선택하세요!");
    playMain();
  };

  const handleSelectJudge = (judge: Judge) => {
    setSelectedJudge(judge);
  };

  const handleConfirmJudge = (judge: Judge) => {
    setSelectedJudge(judge);
    setCookingStep("select");
    setStepMessage("포켓몬 재료를 골라주세요!");
  };

  const handleSelectIngredient = (
    ingredient: (typeof pokemonIngredients)[0],
  ) => {
    if (cookingStep !== "select" || cooking) return;

    const isSelected = selectedIngredients.some((i) => i.id === ingredient.id);
    if (isSelected) {
      setSelectedIngredients((prev) => prev.filter((i) => i.id !== ingredient.id));
    } else {
      setSelectedIngredients((prev) => [...prev, ingredient]);
    }
  };

  const handleStartMix = () => {
    if (selectedIngredients.length === 0 || cookingStep !== "select" || cooking) return;

    setCookingStep("mix");
    setStepMessage("재료를 섞을 준비가 되었어요!");
    setCooking(true);
    setTimeout(() => {
      setCooking(false);
      setCookingStep("cook");
      setStepMessage("어떻게 요리할까요?");
    }, 1500);
  };

  const handleSelectCookingMethod = (method: "grill" | "fry") => {
    if (cookingStep !== "cook" || cooking) return;

    setCookingMethod(method);
    setCooking(true);
    setStepMessage(
      method === "grill" ? "프라이팬에서 노릇노릇 굽는 중!" : "바삭바삭 튀기는 중!",
    );
    setTimeout(() => {
      setCooking(false);
      setCookingStep("cut");
      setStepMessage("먹기 좋은 크기로 잘라볼까요?");
    }, 2000);
  };

  const handleStartCut = () => {
    if (cookingStep !== "cut" || cooking) return;

    setCooking(true);
    setStepMessage("먹기 좋은 크기로 자르는 중...");
    setTimeout(() => {
      setCooking(false);
      setCookingStep("serve");
      setStepMessage("예쁘게 접시에 담아볼까요?");
    }, 1500);
  };

  const handleStartServe = () => {
    if (cookingStep !== "serve" || cooking) return;

    setCooking(true);
    setStepMessage("마지막으로 예쁘게 담는 중...");
    setTimeout(() => {
      const result = generateDishResult({
        selectedIngredients,
        cookingMethod,
      });
      setCookedDish(result.name);
      setCookedDishDescription(result.description);
      setCookedDishFlavorText(result.flavorText);
      setIsSpecialRecipe(result.isSpecial);
      setIsHiddenRecipe(result.isHidden);
      setCooking(false);
      setCookingStep("done");
      setStepMessage("특별한 포켓몬 요리가 완성되었어요!");
    }, 2000);
  };

  const handleRequestJudgeReview = () => {
    if (!selectedJudge || !cookedDish || cookingStep !== "done") return;

    const evaluation = evaluateDish({
      selectedJudge,
      selectedIngredients,
      cookedDish,
      cookingMethod,
      isSpecialRecipe,
    });
    setJudgeEvaluation(evaluation);
    setCookingStep("judgeReview");
    playJudge();
  };

  const handleRestartWithSameJudge = () => {
    setSelectedIngredients([]);
    setCookingMethod(null);
    setCookedDish(null);
    setCookedDishDescription("");
    setCookedDishFlavorText("");
    setIsSpecialRecipe(false);
    setIsHiddenRecipe(false);
    setJudgeEvaluation(null);
    setCookingStep("select");
    setStepMessage("포켓몬 재료를 골라주세요!");
    playMain();
  };

  const handleChangeJudge = () => {
    setSelectedJudge(null);
    setSelectedIngredients([]);
    setCookingMethod(null);
    setCookedDish(null);
    setCookedDishDescription("");
    setCookedDishFlavorText("");
    setIsSpecialRecipe(false);
    setIsHiddenRecipe(false);
    setJudgeEvaluation(null);
    setCookingStep("judgeSelect");
    setStepMessage("오늘의 심사위원을 선택하세요!");
    playMain();
  };

  const handleResetGame = () => {
    setStarted(false);
    setSelectedJudge(null);
    setSelectedIngredients([]);
    setCookingMethod(null);
    setCookedDish(null);
    setCookedDishDescription("");
    setCookedDishFlavorText("");
    setIsSpecialRecipe(false);
    setIsHiddenRecipe(false);
    setJudgeEvaluation(null);
    setCookingStep("judgeSelect");
    setStepMessage("게임을 시작하세요!");
    stop();
  };

  const getCurrentStep = () => {
    switch (cookingStep) {
      case "judgeSelect": return 0;
      case "select": return 1;
      case "mix": return 2;
      case "cook": return 3;
      case "cut": return 4;
      case "serve": return 5;
      case "done": return 6;
      case "judgeReview": return 7;
      default: return 0;
    }
  };

  const renderCurrentView = () => {
    if (!started) {
      return <StartScreen onStart={handleStartGame} />;
    }

    if (cookingStep === "judgeSelect") {
      return (
        <JudgeSelect
          selectedJudge={selectedJudge}
          onSelectJudge={handleSelectJudge}
          onConfirmJudge={handleConfirmJudge}
        />
      );
    }

    if (cookingStep === "judgeReview" && selectedJudge && judgeEvaluation && cookedDish) {
      return (
        <JudgeReview
          selectedJudge={selectedJudge}
          selectedIngredients={selectedIngredients}
          cookedDish={cookedDish}
          cookingMethod={cookingMethod}
          evaluation={judgeEvaluation}
          onRestart={handleRestartWithSameJudge}
          onChangeJudge={handleChangeJudge}
        />
      );
    }

    return (
      <CookingStageView
        cookingStep={cookingStep}
        selectedIngredients={selectedIngredients}
        cooking={cooking}
        cookingMethod={cookingMethod}
        cookedDish={cookedDish}
        cookedDishDescription={cookedDishDescription}
        cookedDishFlavorText={cookedDishFlavorText}
        isHiddenRecipe={isHiddenRecipe}
        stepMessage={stepMessage}
        onStartMix={handleStartMix}
        onSelectCookingMethod={handleSelectCookingMethod}
        onStartCut={handleStartCut}
        onStartServe={handleStartServe}
        onRequestJudgeReview={handleRequestJudgeReview}
        onReset={handleResetGame}
      />
    );
  };

  return (
    <div className="app">
      {started && <StepProgressBar currentStep={getCurrentStep()} />}
      <div className="main-content">{renderCurrentView()}</div>
      {started &&
        cookingStep !== "judgeSelect" &&
        cookingStep !== "judgeReview" && (
          <IngredientSelector
            ingredients={boardIngredients}
            selectedIds={selectedIngredients.map((i) => i.id)}
            onSelect={handleSelectIngredient}
          />
        )}
    </div>
  );
}

export default App;
