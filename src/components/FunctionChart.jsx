import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, ReferenceDot } from 'recharts';
import { compile } from 'mathjs';
import Interactive3DCard from './Interactive3DCard';

export default function FunctionChart({ funcStr, result }) {
  const data = useMemo(() => {
    if (!funcStr || !result || result.status === 'Error') return [];

    let compiledFunc;
    try {
      compiledFunc = compile(funcStr);
    } catch (e) {
      return [];
    }

    const root = result.root;
    if (root === null || isNaN(root)) return [];

    // Tentukan range x untuk plotting grafik di sekitar akar
    const range = 5; 
    const minX = root - range;
    const maxX = root + range;
    const step = (maxX - minX) / 100;

    const points = [];
    for (let x = minX; x <= maxX; x += step) {
      try {
        const y = compiledFunc.evaluate({ x });
        if (Math.abs(y) < 1000) { // Batasi nilai y ekstrem
          points.push({ x: Number(x.toFixed(4)), y: Number(y.toFixed(4)) });
        }
      } catch (e) {
        // Abaikan error evaluasi untuk titik tertentu
      }
    }
    return points;
  }, [funcStr, result]);

  if (data.length === 0) return null;

  const root = result?.root;

  return (
    <Interactive3DCard className="w-full h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-chrome border-b border-gray-700/50 pb-2">
        Grafik Fungsi f(x)
      </h2>
      <div className="w-full h-64 md:h-80 flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 30, left: 20, bottom: 30 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" opacity={0.6} />
            <XAxis 
              dataKey="x" 
              type="number"
              domain={['dataMin', 'dataMax']}
              label={{ value: 'x', position: 'insideBottom', offset: -10, fill: '#a3a3a3' }} 
              tick={{fill: '#a3a3a3'}}
              stroke="#525252"
            />
            <YAxis 
              label={{ value: 'f(x)', angle: -90, position: 'insideLeft', fill: '#a3a3a3' }} 
              tick={{fill: '#a3a3a3'}}
              stroke="#525252"
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', borderColor: '#ffffff', borderRadius: '8px', color: '#f5f5f5' }}
              itemStyle={{ color: '#ffffff' }}
              labelStyle={{ color: '#a3a3a3' }}
            />
            <ReferenceLine y={0} stroke="#525252" strokeWidth={1} opacity={0.6} />
            
            <Line 
              type="monotone" 
              dataKey="y" 
              name="f(x)" 
              stroke="#ffffff" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#ffffff', stroke: '#000000', strokeWidth: 2 }}
            />

            {root !== null && !isNaN(root) && (
              <ReferenceDot 
                x={root} 
                y={0} 
                r={6} 
                fill="#ef4444" 
                stroke="#ffffff" 
                strokeWidth={2}
                isFront={true}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 text-center text-sm text-neutral-400 flex items-center justify-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-500 inline-block shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> 
        Titik Merah = Akar ({root?.toFixed(4)})
      </div>
    </Interactive3DCard>
  );
}
