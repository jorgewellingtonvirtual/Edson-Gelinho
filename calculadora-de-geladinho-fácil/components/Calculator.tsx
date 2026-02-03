import React, { useState } from 'react';
import { Ingredient, ExtraCost, CalculationResult, AppStep } from '../types';
import { StepIngredients } from './StepIngredients';
import { StepExtras } from './StepExtras';
import { StepYield } from './StepYield';
import { StepResults } from './StepResults';

export const Calculator: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.INGREDIENTS);
  
  // State
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [extras, setExtras] = useState<ExtraCost[]>([]);
  const [yieldCount, setYieldCount] = useState<number>(10);
  const [profitMargin, setProfitMargin] = useState<number>(100);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    const totalIngredients = ingredients.reduce((sum, item) => sum + item.cost, 0);
    const totalExtras = extras.reduce((sum, item) => sum + item.cost, 0);
    const totalCost = totalIngredients + totalExtras;
    const costPerUnit = totalCost / yieldCount;
    const profitPerUnit = costPerUnit * (profitMargin / 100);
    const suggestedPrice = costPerUnit + profitPerUnit;

    setResult({
      totalCost,
      yieldCount,
      costPerUnit,
      suggestedPrice,
      profitPerUnit,
      profitMargin
    });
    setStep(AppStep.RESULTS);
  };

  const resetApp = () => {
    setIngredients([]);
    setExtras([]);
    setYieldCount(10);
    setProfitMargin(100);
    setResult(null);
    setStep(AppStep.INGREDIENTS);
  };

  return (
    <div className="w-full max-w-lg mx-auto pb-20">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-6 px-2">
        {[0, 1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-2 flex-1 rounded-full transition-colors duration-500 ${step >= s ? 'bg-blue-600' : 'bg-gray-200'}`} 
          />
        ))}
      </div>

      {step === AppStep.INGREDIENTS && (
        <StepIngredients 
          ingredients={ingredients} 
          setIngredients={setIngredients} 
          nextStep={() => setStep(AppStep.EXTRAS)} 
        />
      )}

      {step === AppStep.EXTRAS && (
        <StepExtras 
          extras={extras} 
          setExtras={setExtras} 
          nextStep={() => setStep(AppStep.YIELD)} 
          prevStep={() => setStep(AppStep.INGREDIENTS)}
        />
      )}

      {step === AppStep.YIELD && (
        <StepYield 
          yieldCount={yieldCount}
          setYieldCount={setYieldCount}
          profitMargin={profitMargin}
          setProfitMargin={setProfitMargin}
          calculate={handleCalculate}
          prevStep={() => setStep(AppStep.EXTRAS)}
        />
      )}

      {step === AppStep.RESULTS && result && (
        <StepResults 
          result={result}
          ingredients={ingredients}
          extras={extras}
          reset={resetApp}
          onBack={() => setStep(AppStep.YIELD)}
        />
      )}
    </div>
  );
};