import React from 'react';
import { Button } from './ui/Button';
import { Calculator, TrendingUp } from 'lucide-react';

interface Props {
  yieldCount: number;
  setYieldCount: React.Dispatch<React.SetStateAction<number>>;
  profitMargin: number;
  setProfitMargin: React.Dispatch<React.SetStateAction<number>>;
  calculate: () => void;
  prevStep: () => void;
}

export const StepYield: React.FC<Props> = ({ 
  yieldCount, 
  setYieldCount, 
  profitMargin, 
  setProfitMargin, 
  calculate,
  prevStep 
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
          <Calculator size={48} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">3. Finalizando</h2>
        <p className="text-gray-600 text-lg mt-2">Quanto rendeu e quanto quer ganhar?</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-8">
        {/* Yield Input */}
        <div>
          <label className="block text-gray-700 font-bold mb-2 text-xl">
            Quantos geladinhos renderam?
          </label>
          <div className="flex items-center gap-4 bg-slate-800 p-3 rounded-2xl">
             <button 
                onClick={() => setYieldCount(Math.max(1, yieldCount - 1))}
                className="w-16 h-16 rounded-xl bg-slate-700 text-3xl font-bold text-white flex items-center justify-center active:bg-slate-600 transition-colors"
             >-</button>
             <input
              type="number"
              value={yieldCount}
              onChange={(e) => setYieldCount(Math.max(1, parseInt(e.target.value) || 0))}
              className="flex-1 text-center text-4xl font-bold text-white border-none bg-transparent focus:ring-0 p-0"
             />
             <button 
                onClick={() => setYieldCount(yieldCount + 1)}
                className="w-16 h-16 rounded-xl bg-slate-700 text-3xl font-bold text-white flex items-center justify-center active:bg-slate-600 transition-colors"
             >+</button>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Profit Input */}
        <div>
          <label className="block text-gray-700 font-bold mb-4 text-xl flex items-center gap-2">
            <TrendingUp className="text-green-600" /> Lucro Desejado (%)
          </label>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[50, 100, 150].map((percent) => (
              <button
                key={percent}
                onClick={() => setProfitMargin(percent)}
                className={`py-3 rounded-xl font-bold text-lg transition-all ${
                  profitMargin === percent 
                  ? 'bg-green-600 text-white shadow-lg scale-105' 
                  : 'bg-green-50 text-green-700 border border-green-200'
                }`}
              >
                {percent}%
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
            <span className="text-gray-600 font-medium">Outro valor:</span>
            <input
              type="number"
              value={profitMargin}
              onChange={(e) => setProfitMargin(parseInt(e.target.value) || 0)}
              className="w-24 text-2xl font-bold text-white bg-slate-800 border border-slate-700 rounded-lg text-center p-2 focus:border-green-500 focus:ring-0"
            />
            <span className="text-xl text-gray-600">%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-6">
        <Button onClick={prevStep} variant="secondary">
          Voltar
        </Button>
        <Button onClick={calculate} variant="success" size="large">
          Calcular Preço!
        </Button>
      </div>
    </div>
  );
};