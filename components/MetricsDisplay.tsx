
import React from 'react';
import { FoodMetrics, ProcessingGrade } from '../types';

interface Props {
  metrics: FoodMetrics;
  onConfirm: () => void;
  onCancel: () => void;
}

export const MetricsDisplay: React.FC<Props> = ({ metrics, onConfirm, onCancel }) => {
  const getGradeColor = (grade: ProcessingGrade) => {
    switch (grade) {
      case 'Green Light: Healthy': return 'bg-green-100 text-green-700 border-green-200';
      case 'Unhealthy but OK': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Highly Processed': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-gray-900">{metrics.foodName}</h2>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getGradeColor(metrics.processingLevel)} uppercase tracking-wider`}>
          {metrics.processingLevel}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <MetricBox label="Carbs" value={`${metrics.carbs}g`} icon="🌾" />
        <MetricBox label="Protein" value={`${metrics.protein}g`} icon="🍗" />
        <MetricBox label="Fiber" value={`${metrics.fiber}g`} icon="🥦" />
        <MetricBox label="Calories" value={metrics.calories.toString()} icon="🔥" />
      </div>

      <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
        <p className="text-sm font-bold text-indigo-700 mb-1 flex items-center">
          <span className="mr-2">💡</span> Healthy Alternative
        </p>
        <p className="text-indigo-900 text-sm leading-relaxed">{metrics.alternativeSuggestion}</p>
      </div>

      <div className="flex space-x-3 pt-2">
        <button onClick={onConfirm} className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold shadow-md">
          Log Entry
        </button>
        <button onClick={onCancel} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold">
          Discard
        </button>
      </div>
    </div>
  );
};

const MetricBox = ({ label, value, icon }: { label: string; value: string; icon: string }) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
    <span className="text-2xl">{icon}</span>
    <div>
      <p className="text-xs text-gray-500 font-medium uppercase">{label}</p>
      <p className="text-lg font-bold text-gray-800">{value}</p>
    </div>
  </div>
);
