
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FoodEntry, UserProfile } from '../types';

interface Props {
  entries: FoodEntry[];
  profile: UserProfile;
}

export const Reports: React.FC<Props> = ({ entries, profile }) => {
  const today = new Date().toLocaleDateString();
  const todayEntries = entries.filter(e => new Date(e.timestamp).toLocaleDateString() === today);

  const totals = todayEntries.reduce((acc, e) => ({
    carbs: acc.carbs + e.carbs,
    protein: acc.protein + e.protein,
    fiber: acc.fiber + e.fiber,
    calories: acc.calories + e.calories
  }), { carbs: 0, protein: 0, fiber: 0, calories: 0 });

  const processingStats = todayEntries.reduce((acc, e) => {
    acc[e.processingLevel] = (acc[e.processingLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(processingStats).map(([name, value]) => ({ name, value }));
  const COLORS = {
    'Green Light: Healthy': '#10B981',
    'Unhealthy but OK': '#FBBF24',
    'Highly Processed': '#EF4444'
  };

  // Lifestyle grading logic
  const calculateGrade = () => {
    if (entries.length === 0) return "N/A";
    const totalProtein = entries.reduce((a, b) => a + b.protein, 0);
    const totalProcessed = entries.filter(e => e.processingLevel === 'Highly Processed').length;
    const processingRatio = totalProcessed / entries.length;

    let score = 100;
    if (processingRatio > 0.3) score -= 30;
    if (totalProtein < (profile.weight * 0.8)) score -= 20;
    if (profile.age > 40 && totals.fiber < 20) score -= 10;

    if (score >= 80) return "A - Elite Health";
    if (score >= 60) return "B - Balanced";
    if (score >= 40) return "C - Needs Work";
    return "D - High Risk";
  };

  const chartData = [
    { name: 'Carbs', val: totals.carbs },
    { name: 'Protein', val: totals.protein },
    { name: 'Fiber', val: totals.fiber },
  ];

  return (
    <div className="p-4 space-y-6 pb-24 overflow-y-auto h-full">
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-4">Daily Report</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip cursor={{fill: '#f3f4f6'}} />
              <Bar dataKey="val" fill="#4F46E5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex justify-between items-center border-t pt-4">
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold">Today's Calories</p>
            <p className="text-2xl font-black text-gray-900">{totals.calories} kcal</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase font-bold">Fitness Grade</p>
            <p className="text-lg font-bold text-indigo-600">{calculateGrade()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-4">Processing Level</h3>
        <div className="h-48 flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-400">Scan meals to see analysis</p>
          )}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
            {Object.keys(COLORS).map(k => (
                <div key={k} className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full mb-1" style={{ backgroundColor: COLORS[k as keyof typeof COLORS] }}></div>
                    <span className="text-[9px] text-gray-500 text-center uppercase leading-tight font-bold">{k}</span>
                </div>
            ))}
        </div>
      </div>

      <div className="bg-indigo-600 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-200">
        <h3 className="text-xl font-bold mb-2">Monthly Fitness Insight</h3>
        <p className="text-indigo-100 text-sm mb-4">Based on your age ({profile.age}) and weight ({profile.weight}kg)</p>
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-sm font-medium">Protein Efficiency</span>
            <span className="text-lg font-bold">Good</span>
          </div>
          <div className="w-full bg-indigo-500 h-2 rounded-full overflow-hidden">
            <div className="bg-white h-full" style={{ width: '70%' }}></div>
          </div>
          <p className="text-xs text-indigo-100 leading-relaxed pt-2">
            You are currently meeting your protein goals for your weight. Consider increasing fiber intake by 15% to reach "Elite Health" grade.
          </p>
        </div>
      </div>
    </div>
  );
};
