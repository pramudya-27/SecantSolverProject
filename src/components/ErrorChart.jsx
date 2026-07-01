import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Interactive3DCard from './Interactive3DCard';

export default function ErrorChart({ iterations }) {
  if (!iterations || iterations.length === 0) return null;

  const data = iterations.map(iter => ({
    iterasi: iter.iterasi,
    error: iter.error
  })).filter(d => d.error !== null && !isNaN(d.error) && isFinite(d.error));

  if (data.length === 0) return null;

  return (
    <Interactive3DCard className="w-full h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-chrome border-b border-gray-700/50 pb-2">
        Grafik Konvergensi Error
      </h2>
      <div className="w-full h-64 md:h-80 flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 30, left: 20, bottom: 30 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" opacity={0.6} />
            <XAxis 
              dataKey="iterasi" 
              label={{ value: 'Iterasi', position: 'insideBottom', offset: -10, fill: '#a3a3a3' }} 
              tick={{fill: '#a3a3a3'}}
              stroke="#525252"
            />
            <YAxis 
              label={{ value: 'Error', angle: -90, position: 'insideLeft', fill: '#a3a3a3' }} 
              tick={{fill: '#a3a3a3'}}
              stroke="#525252"
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', borderColor: '#ffffff', borderRadius: '8px', color: '#f5f5f5' }}
              itemStyle={{ color: '#ffffff' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px', color: '#e5e5e5' }} />
            <Line 
              type="monotone" 
              dataKey="error" 
              name="Error Absolut" 
              stroke="#ffffff" 
              strokeWidth={3}
              activeDot={{ r: 8, fill: '#ffffff', stroke: '#000000', strokeWidth: 2 }} 
              dot={{ r: 4, fill: '#ffffff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Interactive3DCard>
  );
}
