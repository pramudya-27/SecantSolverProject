import React from 'react';
import { compile } from 'mathjs';
import { formatNumber } from '../utils/format';
import Interactive3DCard from './Interactive3DCard';

export default function ResultCard({ result, funcStr }) {
  if (!result) return null;

  const { root, status, iterations, errorMessage } = result;

  if (status === 'Error') {
    return (
      <Interactive3DCard className="border-l-4 border-l-red-500">
        <h3 className="text-red-400 font-bold mb-2">Terjadi Kesalahan</h3>
        <p className="text-neutral-300">{errorMessage}</p>
      </Interactive3DCard>
    );
  }

  const finalIter = iterations[iterations.length - 1];
  const isConvergent = status === 'Konvergen';
  
  let fAkar = 0;
  if (root !== null && funcStr) {
    try {
      fAkar = compile(funcStr).evaluate({ x: root });
    } catch(e) {}
  }
  return (
    <Interactive3DCard className="relative overflow-hidden h-full flex flex-col">
      {/* Glow effect in background */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-10 rounded-full ${isConvergent ? 'bg-white' : 'bg-red-500'}`}></div>

      <div className="flex justify-between items-center mb-5 border-b border-gray-700/50 pb-3">
        <h2 className="text-xl font-bold text-chrome">
          Hasil Akhir
        </h2>
        <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-sm ${isConvergent ? 'bg-neutral-800 text-white border border-neutral-700' : 'bg-red-950/40 text-red-400 border border-red-900/50'}`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
        <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 shadow-sm relative overflow-hidden group flex flex-col justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="text-sm text-neutral-400 font-semibold mb-1">Akar Pendekatan</p>
          <p className="text-3xl font-extrabold text-neutral-100 break-all">{formatNumber(root, 8)}</p>
        </div>
        <div className="bg-neutral-900/30 p-4 rounded-xl border border-neutral-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm text-neutral-400 font-medium mb-1">f(akar)</p>
          <p className="text-xl font-semibold text-neutral-100 break-all">{formatNumber(fAkar, 8)}</p>
        </div>
        <div className="bg-neutral-900/30 p-4 rounded-xl border border-neutral-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm text-neutral-400 font-medium mb-1">Jumlah Iterasi</p>
          <p className="text-xl font-semibold text-neutral-100">{iterations.length}</p>
        </div>
        <div className="bg-neutral-900/30 p-4 rounded-xl border border-neutral-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm text-neutral-400 font-medium mb-1">Error Akhir</p>
          <p className="text-xl font-semibold text-neutral-100 break-all">{formatNumber(finalIter?.error, 8)}</p>
        </div>
      </div>
    </Interactive3DCard>
  );
}
