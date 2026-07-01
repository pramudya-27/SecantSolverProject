import React from 'react';
import Interactive3DCard from './Interactive3DCard';

export default function InputForm({ inputs, setInputs, onCalculate, onReset, onUseExample }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <Interactive3DCard className="h-full">
      <h2 className="text-xl font-bold mb-5 text-chrome border-b border-gray-700/50 pb-3">
        Input Parameter
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col justify-between">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Fungsi f(x)</label>
          <input
            type="text"
            name="funcStr"
            value={inputs.funcStr}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-neutral-900/60 border border-neutral-800 rounded-xl text-neutral-100 focus:ring-2 focus:ring-white/40 focus:border-white focus:outline-none transition-all placeholder-neutral-500 shadow-inner"
            placeholder="Contoh: x^3 - x - 2"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Nilai x0</label>
            <input
              type="number"
              step="any"
              name="x0"
              value={inputs.x0}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-neutral-900/60 border border-neutral-800 rounded-xl text-neutral-100 focus:ring-2 focus:ring-white/40 focus:border-white focus:outline-none transition-all shadow-inner"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Nilai x1</label>
            <input
              type="number"
              step="any"
              name="x1"
              value={inputs.x1}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-neutral-900/60 border border-neutral-800 rounded-xl text-neutral-100 focus:ring-2 focus:ring-white/40 focus:border-white focus:outline-none transition-all shadow-inner"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Toleransi Error</label>
            <input
              type="number"
              step="any"
              name="tol"
              value={inputs.tol}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-neutral-900/60 border border-neutral-800 rounded-xl text-neutral-100 focus:ring-2 focus:ring-white/40 focus:border-white focus:outline-none transition-all shadow-inner"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Maksimal Iterasi</label>
            <input
              type="number"
              name="maxIter"
              value={inputs.maxIter}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-neutral-900/60 border border-neutral-800 rounded-xl text-neutral-100 focus:ring-2 focus:ring-white/40 focus:border-white focus:outline-none transition-all shadow-inner"
              required
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 btn-chrome-light font-bold py-2.5 px-4 rounded-xl"
          >
            Hitung Akar
          </button>
          <button
            type="button"
            onClick={onUseExample}
            className="flex-1 btn-chrome font-bold py-2.5 px-4 rounded-xl"
          >
            Contoh Default
          </button>
          <button
            type="button"
            onClick={onReset}
            className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-semibold py-2.5 px-4 rounded-xl border border-neutral-800 hover:border-neutral-700 shadow-inner transition-all duration-200"
          >
            Reset
          </button>
        </div>
      </form>
    </Interactive3DCard>
  );
}
