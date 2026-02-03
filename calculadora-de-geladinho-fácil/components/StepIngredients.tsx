import React, { useState } from 'react';
import { Ingredient } from '../types';
import { Button } from './ui/Button';
import { Plus, Trash2, ShoppingBasket } from 'lucide-react';

interface Props {
  ingredients: Ingredient[];
  setIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
  nextStep: () => void;
}

export const StepIngredients: React.FC<Props> = ({ ingredients, setIngredients, nextStep }) => {
  const [newName, setNewName] = useState('');
  const [newCost, setNewCost] = useState('');

  const addIngredient = () => {
    if (!newName || !newCost) return;
    const costValue = parseFloat(newCost.replace(',', '.'));
    if (isNaN(costValue)) return;

    const newIng: Ingredient = {
      id: Date.now().toString(),
      name: newName,
      cost: costValue
    };
    setIngredients([...ingredients, newIng]);
    setNewName('');
    setNewCost('');
  };

  const removeIngredient = (id: string) => {
    setIngredients(ingredients.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
          <ShoppingBasket size={48} className="text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">1. O que você comprou?</h2>
        <p className="text-gray-600 text-lg mt-2">Adicione os ingredientes da receita.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <label className="block text-gray-700 font-semibold mb-2 text-lg">Nome do Ingrediente</label>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Ex: Leite condensado"
          className="w-full p-4 text-xl bg-slate-800 text-white placeholder-slate-400 border-2 border-slate-700 rounded-xl mb-4 focus:border-blue-500 focus:ring-0"
        />

        <label className="block text-gray-700 font-semibold mb-2 text-lg">Quanto custou? (R$)</label>
        <input
          type="number"
          value={newCost}
          onChange={(e) => setNewCost(e.target.value)}
          placeholder="0,00"
          className="w-full p-4 text-xl bg-slate-800 text-white placeholder-slate-400 border-2 border-slate-700 rounded-xl mb-6 focus:border-blue-500 focus:ring-0"
        />

        <Button onClick={addIngredient} size="large" icon={<Plus size={24} />}>
          Adicionar Ingrediente
        </Button>
      </div>

      <div className="space-y-3">
        {ingredients.length > 0 && <h3 className="font-bold text-xl text-gray-700 mt-6">Lista de Compras:</h3>}
        {ingredients.map((ing) => (
          <div key={ing.id} className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
            <div>
              <p className="font-bold text-lg text-gray-800">{ing.name}</p>
              <p className="text-gray-600">R$ {ing.cost.toFixed(2)}</p>
            </div>
            <button 
              onClick={() => removeIngredient(ing.id)}
              className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
              aria-label={`Remover ${ing.name}`}
            >
              <Trash2 size={24} />
            </button>
          </div>
        ))}
      </div>

      {ingredients.length > 0 && (
        <div className="pt-6">
          <Button onClick={nextStep} variant="success" size="large">
            Próximo Passo: Custos Extras
          </Button>
        </div>
      )}
    </div>
  );
};