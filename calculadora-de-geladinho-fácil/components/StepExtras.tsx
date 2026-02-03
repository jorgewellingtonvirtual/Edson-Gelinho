import React, { useState } from 'react';
import { ExtraCost } from '../types';
import { Button } from './ui/Button';
import { Plus, Trash2, Package } from 'lucide-react';

interface Props {
  extras: ExtraCost[];
  setExtras: React.Dispatch<React.SetStateAction<ExtraCost[]>>;
  nextStep: () => void;
  prevStep: () => void;
}

export const StepExtras: React.FC<Props> = ({ extras, setExtras, nextStep, prevStep }) => {
  const [newName, setNewName] = useState('Saquinhos');
  const [newCost, setNewCost] = useState('');

  const addExtra = () => {
    if (!newName || !newCost) return;
    const costValue = parseFloat(newCost.replace(',', '.'));
    if (isNaN(costValue)) return;

    const newExtra: ExtraCost = {
      id: Date.now().toString(),
      name: newName,
      cost: costValue
    };
    setExtras([...extras, newExtra]);
    setNewName('');
    setNewCost('');
  };

  const removeExtra = (id: string) => {
    setExtras(extras.filter(e => e.id !== id));
  };

  const suggestions = ["Saquinhos", "Adesivos", "Fitas", "Gás/Luz (Estimado)", "Mão de Obra"];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="inline-block p-4 bg-purple-100 rounded-full mb-4">
          <Package size={48} className="text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">2. Custos Extras</h2>
        <p className="text-gray-600 text-lg mt-2">Embalagens, fitas, etiquetas...</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <label className="block text-gray-700 font-semibold mb-2 text-lg">Item</label>
        
        {/* Quick suggestions chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => setNewName(s)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${newName === s ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Ex: Saquinhos"
          className="w-full p-4 text-xl bg-slate-800 text-white placeholder-slate-400 border-2 border-slate-700 rounded-xl mb-4 focus:border-purple-500 focus:ring-0"
        />

        <label className="block text-gray-700 font-semibold mb-2 text-lg">Custo Total (R$)</label>
        <input
          type="number"
          value={newCost}
          onChange={(e) => setNewCost(e.target.value)}
          placeholder="0,00"
          className="w-full p-4 text-xl bg-slate-800 text-white placeholder-slate-400 border-2 border-slate-700 rounded-xl mb-6 focus:border-purple-500 focus:ring-0"
        />

        <Button onClick={addExtra} variant="primary" className="!bg-purple-600 !border-purple-800 hover:!bg-purple-700" size="large" icon={<Plus size={24} />}>
          Adicionar Custo
        </Button>
      </div>

      <div className="space-y-3">
        {extras.map((ex) => (
          <div key={ex.id} className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
            <div>
              <p className="font-bold text-lg text-gray-800">{ex.name}</p>
              <p className="text-gray-600">R$ {ex.cost.toFixed(2)}</p>
            </div>
            <button 
              onClick={() => removeExtra(ex.id)}
              className="p-3 text-red-500 hover:bg-red-50 rounded-full"
            >
              <Trash2 size={24} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-6">
        <Button onClick={prevStep} variant="secondary">
          Voltar
        </Button>
        <Button onClick={nextStep} variant="success">
          Próximo
        </Button>
      </div>
    </div>
  );
};