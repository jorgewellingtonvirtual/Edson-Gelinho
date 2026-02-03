import React, { useState } from 'react';
import { CalculationResult, Ingredient, ExtraCost } from '../types';
import { Button } from './ui/Button';
import { getAiAdvice } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { RefreshCcw, Sparkles, ArrowLeft } from 'lucide-react';

interface Props {
  result: CalculationResult;
  ingredients: Ingredient[];
  extras: ExtraCost[];
  reset: () => void;
  onBack: () => void;
}

export const StepResults: React.FC<Props> = ({ result, ingredients, extras, reset, onBack }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const fetchAdvice = async () => {
    setLoadingAdvice(true);
    const text = await getAiAdvice(ingredients, extras, result);
    setAdvice(text);
    setLoadingAdvice(false);
  };

  const chartData = [
    { name: 'Ingredientes', value: ingredients.reduce((acc, i) => acc + i.cost, 0), color: '#3B82F6' },
    { name: 'Extras', value: extras.reduce((acc, e) => acc + e.cost, 0), color: '#A855F7' },
    { name: 'Lucro', value: result.profitPerUnit * result.yieldCount, color: '#22C55E' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 rounded-3xl text-white shadow-xl text-center transform transition-all hover:scale-[1.02]">
        <p className="text-green-100 font-medium text-lg uppercase tracking-wide mb-2">Preço Sugerido de Venda</p>
        <div className="text-6xl font-extrabold mb-2 drop-shadow-md">
          R$ {result.suggestedPrice.toFixed(2)}
        </div>
        <p className="text-green-100 text-lg">por unidade</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500 text-sm font-semibold uppercase">Custo Unitário</p>
          <p className="text-2xl font-bold text-red-500">R$ {result.costPerUnit.toFixed(2)}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500 text-sm font-semibold uppercase">Lucro Unitário</p>
          <p className="text-2xl font-bold text-green-600">R$ {result.profitPerUnit.toFixed(2)}</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">Para onde vai o dinheiro?</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `R$ ${value.toFixed(2)}`} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Advice Section */}
      <div className="bg-indigo-50 border-2 border-indigo-100 p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Sparkles className="text-white" size={24} />
          </div>
          <h3 className="text-xl font-bold text-indigo-900">Dica do Chef IA</h3>
        </div>
        
        {!advice ? (
          <div className="text-center">
             <p className="text-indigo-700 mb-4">Quer saber se esse preço está bom ou receber dicas de vendas?</p>
             <Button 
               onClick={fetchAdvice} 
               disabled={loadingAdvice}
               className="w-full !bg-indigo-600 !border-indigo-800 hover:!bg-indigo-700"
             >
               {loadingAdvice ? "Consultando o Chef..." : "Pedir Conselho Grátis"}
             </Button>
          </div>
        ) : (
          <div className="prose prose-indigo bg-white p-4 rounded-xl border border-indigo-100">
             <div className="whitespace-pre-line text-lg text-gray-800 leading-relaxed">
               {advice}
             </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Button onClick={onBack} variant="secondary" size="large" icon={<ArrowLeft size={24} />}>
          Voltar e Editar
        </Button>
        <Button onClick={reset} variant="primary" size="large" icon={<RefreshCcw size={24} />}>
          Calcular Nova Receita
        </Button>
      </div>
    </div>
  );
};