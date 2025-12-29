
import React from 'react';
import { FoodEntry } from '../types';

interface Props {
  entries: FoodEntry[];
}

export const Diary: React.FC<Props> = ({ entries }) => {
  const groupedEntries = entries.reduce((acc, entry) => {
    const date = new Date(entry.timestamp).toLocaleDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, FoodEntry[]>);

  const sortedDates = Object.keys(groupedEntries).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <div className="text-6xl mb-4">🍽️</div>
        <p className="text-lg font-medium">No meals logged yet today.</p>
        <p className="text-sm">Scan your first meal to start your diary!</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-8 pb-20 overflow-y-auto h-full">
      {sortedDates.map(date => (
        <div key={date} className="space-y-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest pl-2">{date === new Date().toLocaleDateString() ? 'Today' : date}</h3>
          {groupedEntries[date].sort((a,b) => b.timestamp - a.timestamp).map(entry => (
            <div key={entry.id} className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100 flex items-center space-x-4">
              {entry.image ? (
                <img src={entry.image} alt={entry.foodName} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-2xl">🥗</div>
              )}
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">{entry.foodName}</h4>
                <div className="flex space-x-3 text-xs text-gray-500 mt-1">
                  <span>C: {entry.carbs}g</span>
                  <span>P: {entry.protein}g</span>
                  <span>F: {entry.fiber}g</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400">{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                <div className={`w-3 h-3 rounded-full ml-auto mt-2 ${
                  entry.processingLevel === 'Green Light: Healthy' ? 'bg-green-400' :
                  entry.processingLevel === 'Unhealthy but OK' ? 'bg-yellow-400' : 'bg-red-400'
                }`} title={entry.processingLevel}></div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
