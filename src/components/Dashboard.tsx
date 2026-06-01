import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToday, formatDate } from '../hooks/useLocalStorage';
import type { DailyStats } from '../types';
import { getExercise, getDiet, type ExerciseData, type MealData } from '../lib/api';
import { Dumbbell, UtensilsCrossed, Flame, Beef, Wheat, Droplets, Target, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const today = getToday();
  const [loading, setLoading] = useState(true);
  const [exData, setExData] = useState<ExerciseData | null>(null);
  const [dietData, setDietData] = useState<MealData | null>(null);
  const [stats, setStats] = useState<DailyStats>({
    totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0,
    exerciseCount: 0, totalSets: 0,
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [ex, diet] = await Promise.all([getExercise(today), getDiet(today)]);
        setExData(ex);
        setDietData(diet);

        const totalCalories = diet?.meals.reduce((s, m) => s + m.foods.reduce((a, f) => a + f.calories * f.amount, 0), 0) || 0;
        const totalProtein = diet?.meals.reduce((s, m) => s + m.foods.reduce((a, f) => a + (f.protein || 0) * f.amount, 0), 0) || 0;
        const totalCarbs = diet?.meals.reduce((s, m) => s + m.foods.reduce((a, f) => a + (f.carbs || 0) * f.amount, 0), 0) || 0;
        const totalFat = diet?.meals.reduce((s, m) => s + m.foods.reduce((a, f) => a + (f.fat || 0) * f.amount, 0), 0) || 0;
        const exerciseCount = ex?.exercises.length || 0;
        const totalSets = ex?.exercises.reduce((s, e) => s + e.sets.length, 0) || 0;

        setStats({ totalCalories, totalProtein, totalCarbs, totalFat, exerciseCount, totalSets });
      } catch (err) {
        console.error('加载数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [today]);

  if (loading) {
    return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-indigo-400" /></div>;
  }

  return (
    <div className="space-y-5">
      <div className="text-center">
        <p className="text-sm text-slate-500">今天</p>
        <p className="text-2xl font-bold text-slate-800">{formatDate(today)}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div onClick={() => navigate('/diet')} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center"><Flame size={18} className="text-orange-500" /></div>
            <span className="text-sm text-slate-500 font-medium">摄入热量</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.totalCalories}</p>
          <p className="text-xs text-slate-400 mt-1">千卡 (kcal)</p>
        </div>
        <div onClick={() => navigate('/exercise')} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center"><Dumbbell size={18} className="text-blue-500" /></div>
            <span className="text-sm text-slate-500 font-medium">今日运动</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.exerciseCount}</p>
          <p className="text-xs text-slate-400 mt-1">个项目 · {stats.totalSets} 组</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 col-span-2">
          <p className="text-sm text-slate-500 font-medium mb-3">营养素摄入</p>
          <div className="flex justify-around">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-1"><Beef size={16} className="text-red-500" /></div>
              <p className="text-lg font-bold text-slate-800">{stats.totalProtein.toFixed(0)}</p>
              <p className="text-xs text-slate-400">蛋白质(g)</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-1"><Wheat size={16} className="text-yellow-600" /></div>
              <p className="text-lg font-bold text-slate-800">{stats.totalCarbs.toFixed(0)}</p>
              <p className="text-xs text-slate-400">碳水(g)</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-1"><Droplets size={16} className="text-purple-500" /></div>
              <p className="text-lg font-bold text-slate-800">{stats.totalFat.toFixed(0)}</p>
              <p className="text-xs text-slate-400">脂肪(g)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => navigate('/exercise')} className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center"><Dumbbell size={22} className="text-indigo-500" /></div>
          <span className="text-xs font-medium text-slate-600">记录运动</span>
        </button>
        <button onClick={() => navigate('/diet')} className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center"><UtensilsCrossed size={22} className="text-green-500" /></div>
          <span className="text-xs font-medium text-slate-600">记录饮食</span>
        </button>
        <button onClick={() => navigate('/recognition')} className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-rose-100 flex items-center justify-center"><Target size={22} className="text-rose-500" /></div>
          <span className="text-xs font-medium text-slate-600">食物识别</span>
        </button>
      </div>

      {exData && exData.exercises.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-700">今日运动</p>
            <button onClick={() => navigate('/exercise')} className="text-xs text-indigo-500 font-medium">查看详情 →</button>
          </div>
          {exData.exercises.map((ex) => (
            <div key={ex.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
              <span className="text-sm text-slate-700">{ex.name}</span>
              <span className="text-xs text-slate-400">{ex.sets.length} 组 · {ex.sets.map((s) => `${s.reps}次${s.weight > 0 ? ` ${s.weight}kg` : ''}`).join(' / ')}</span>
            </div>
          ))}
        </div>
      )}

      {dietData && dietData.meals.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-700">今日饮食</p>
            <button onClick={() => navigate('/diet')} className="text-xs text-indigo-500 font-medium">查看详情 →</button>
          </div>
          {dietData.meals.map((meal) => {
            const cal = meal.foods.reduce((s, f) => s + f.calories * f.amount, 0);
            const label: Record<string, string> = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '加餐' };
            return (
              <div key={meal.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-700">{label[meal.type]}</span>
                <span className="text-xs text-slate-400">{meal.foods.map((f) => f.name).join('、')} · {cal.toFixed(0)} kcal</span>
              </div>
            );
          })}
        </div>
      )}

      {!exData?.exercises.length && !dietData?.meals.length && (
        <div className="text-center py-10">
          <p className="text-slate-400 text-sm">今天还没有记录</p>
          <p className="text-slate-400 text-xs mt-1">点击上方按钮开始记录吧！</p>
        </div>
      )}
    </div>
  );
}
