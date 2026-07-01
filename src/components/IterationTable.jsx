import React from 'react';
import Interactive3DCard from './Interactive3DCard';

export default function IterationTable({ iterations }) {
  if (!iterations || iterations.length === 0) return null;

  const formatNum = (num) => {
    if (num === null || num === undefined) return '-';
    if (Math.abs(num) < 1e-10 && num !== 0) return num.toExponential(4);
    return Number.isInteger(num) ? num.toString() : num.toFixed(6);
  };

  return (
    <Interactive3DCard className="w-full">
      <h2 className="text-xl font-bold mb-4 text-chrome">
        Tabel Iterasi
      </h2>
      <div className="overflow-x-auto rounded-xl border border-neutral-800 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-neutral-900">
        <table className="w-full text-sm text-center text-neutral-300 whitespace-nowrap">
          <thead className="text-xs uppercase bg-neutral-950/80 text-neutral-400 border-b border-neutral-850">
            <tr>
              <th scope="col" className="px-4 py-4 font-semibold">Iterasi (i)</th>
              <th scope="col" className="px-4 py-4 font-semibold">x<sub>i-1</sub></th>
              <th scope="col" className="px-4 py-4 font-semibold">x<sub>i</sub></th>
              <th scope="col" className="px-4 py-4 font-semibold">f(x<sub>i-1</sub>)</th>
              <th scope="col" className="px-4 py-4 font-semibold">f(x<sub>i</sub>)</th>
              <th scope="col" className="px-4 py-4 font-semibold text-white">x<sub>i+1</sub></th>
              <th scope="col" className="px-4 py-4 font-semibold text-white">Error |x<sub>i+1</sub> - x<sub>i</sub>|</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {iterations.map((iter) => (
              <tr key={iter.iterasi} className="hover:bg-neutral-900/40 transition-colors duration-150">
                <td className="px-4 py-3 font-medium">{iter.iterasi}</td>
                <td className="px-4 py-3 tabular-nums">{formatNum(iter.x0)}</td>
                <td className="px-4 py-3 tabular-nums">{formatNum(iter.x1)}</td>
                <td className="px-4 py-3 tabular-nums">{formatNum(iter.fx0)}</td>
                <td className="px-4 py-3 tabular-nums">{formatNum(iter.fx1)}</td>
                <td className="px-4 py-3 tabular-nums font-bold text-white">{formatNum(iter.xBaru)}</td>
                <td className="px-4 py-3 tabular-nums font-bold text-white">{formatNum(iter.error)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Interactive3DCard>
  );
}
