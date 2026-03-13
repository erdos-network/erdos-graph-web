import React, { useState } from 'react';

// --- Types ---
interface CalculationResult {
  value: number | string;
  path?: string[];
}

const ErdosGraphApp: React.FC = () => {
  const [erdosAuthor, setErdosAuthor] = useState<string>('');
  const [distanceAuthorA, setDistanceAuthorA] = useState<string>('');
  const [distanceAuthorB, setDistanceAuthorB] = useState<string>('');
  const [result, setResult] = useState<CalculationResult | null>(null);

  // --- Logic Handlers ---
  const handleSingleCalculation = () => {
  console.log(`Calculating Erdős number for: ${erdosAuthor}`);
  setResult({ value: 3, path: ["Paul Erdős", "Author X", "Author Y", erdosAuthor] });
  };

  const handleDistanceCalculation = () => {
    console.log(`Calculating distance between ${distanceAuthorA} and ${distanceAuthorB}`);
    setResult({ value: 5 });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Background Decorative Element (Inspired by Image) */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-300 rounded-full blur-[120px]" />
        {/* You could insert an SVG pattern here to mimic the nodes in your image */}
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-900 mb-4">
            Erdos Graph
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Explore the collaborative distance between mathematicians and the legendary Paul Erdős.
          </p>
        </header>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Section 1: Individual Erdos Number */}
          <section className="bg-white/80 backdrop-blur-md border border-blue-100 p-8 rounded-3xl shadow-xl shadow-blue-500/5">
            <h2 className="text-2xl font-bold mb-6 text-blue-800">Your Erdős Number</h2>
            <input 
              type="text"
              placeholder="Enter Author Name..."
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all mb-4"
              value={erdosAuthor}
              onChange={(e) => setErdosAuthor(e.target.value)}
            />
            <button 
              onClick={handleSingleCalculation}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-200"
            >
              Calculate Number
            </button>
          </section>

          {/* Section 2: Distance Between Two Authors */}
          <section className="bg-white/80 backdrop-blur-md border border-blue-100 p-8 rounded-3xl shadow-xl shadow-blue-500/5">
            <h2 className="text-2xl font-bold mb-6 text-indigo-800">Collaboration Distance</h2>
            <div className="space-y-4 mb-4">
              <input 
                type="text"
                placeholder="First Author..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={distanceAuthorA}
                onChange={(e) => setDistanceAuthorA(e.target.value)}    
              />
              <input 
                type="text"
                placeholder="Second Author..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={distanceAuthorB}
                onChange={(e) => setDistanceAuthorB(e.target.value)}
              />
            </div>
            <button 
              onClick={handleDistanceCalculation}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-200"
            >
              Calculate Distance
            </button>
          </section>
        </div>

        {/* Results Display */}
        {result && (
          <div
            className="mt-12 p-8 bg-blue-900 text-white rounded-3xl text-center"
            style={{ animation: 'fadeSlideIn 0.5s ease forwards' }}
          >
            <style>{`
              @keyframes fadeSlideIn {
                from { opacity: 0; transform: translateY(16px); }
                to   { opacity: 1; transform: translateY(0); }
              }
            `}</style>
            <span className="text-blue-200 uppercase tracking-widest text-sm font-bold">The Result</span>
            <div className="text-5xl font-mono mt-2 mb-4">{result.value}</div>
            {result.path && (
              <p className="text-blue-100 italic">
                Path: {result.path.join(' → ')}
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default ErdosGraphApp;