import React from 'react';
import { Calculator } from './components/Calculator';
import { IceCream } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="bg-blue-600 text-white p-6 shadow-lg sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="bg-white p-2 rounded-full text-blue-600">
            <IceCream size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Geladinho Fácil</h1>
            <p className="text-blue-100 text-sm opacity-90">Calculadora de Lucro</p>
          </div>
        </div>
      </header>
      
      <main className="p-4 sm:p-6">
        <Calculator />
      </main>

      <footer className="text-center p-6 text-gray-400 text-sm mt-8">
        <p>Feito com ❤️ para empreendedores.</p>
      </footer>
    </div>
  );
};

export default App;