import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Meal, FoodItem, MealType } from '../types';
import { getToday, generateId, formatDate } from '../hooks/useLocalStorage';
import { getDiet, saveDiet, type MealData } from '../lib/api';
import { Plus, Trash2, Scan, Coffee, Sun, Moon, Cookie, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';

const CFG: Record<MealType, { label: string; icon: typeof Coffee; color: string; bg: string }> = {
  breakfast: { label: '早餐', icon: Coffee, color: 'text-amber-500', bg: 'bg-amber-50' },
  lunch: { label: '午餐', icon: Sun, color: 'text-orange-500', bg: 'bg-orange-50' },
  dinner: { label: '晚餐', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  snack: { label: '加餐', icon: Cookie, color: 'text-pink-500', bg: 'bg-pink-50' },
};

export default function DietPage() {
  const nav = useNavigate();
  const today = getToday();
  const [loading, setLoading] = useState(true);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<MealType | null>(null);
  const [food, setFood] = useState({ name: '', calories: 0, amount: 1, unit: '份' });
  const [histDate, setHistDate] = useState(today);
  const [showHist, setShowHist] = useState(false);
  const [histData, setHistData] = useState<MealData | null>(null);

  useEffect(() => {
    getDiet(today).then((d) => setMeals(d.meals)).catch(console.error).finally(() => setLoading(false));
  }, [today]);

  const doSave = useCallback(async (mls: Meal[]) => {
    setSaving(true);
    try { await saveDiet(today, mls); } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }, [today]);

  const save = (mls: Meal[]) => { setMeals(mls); doSave(mls); };

  const addFood = (mt: MealType) => {
    if (!food.name.trim() || food.calories <= 0) return;
    const fi: FoodItem = { id: generateId(), name: food.name.trim(), calories: food.calories, amount: food.amount, unit: food.unit };
    const mi = meals.findIndex((m) => m.type === mt);
    const u = [...meals];
    mi >= 0 ? u[mi] = { ...u[mi], foods: [...u[mi].foods, fi] } : u.push({ id: generateId(), type: mt, foods: [fi] });
    save(u);
    setFood({ name: '', calories: 0, amount: 1, unit: '份' });
    setForm(null);
  };

  const delFood = (mt: MealType, fid: string) => {
    save(meals.map((m) => m.type !== mt ? m : ({ ...m, foods: m.foods.filter((f) => f.id !== fid) })).filter((m) => m.foods.length > 0));
  };

  const delMeal = (mt: MealType) => save(meals.filter((m) => m.type !== mt));

  const loadHist = (d: string) => { getDiet(d).then(setHistData).catch(console.error); };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-indigo-400" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">{formatDate(today)}</h2>
        <button onClick={() => { setShowHist(!showHist); if (!showHist) loadHist(histDate); }} className="text-xs text-indigo-500 font-medium flex items-center gap-1">
          {showHist ? '返回今天' : '查看历史'} {showHist ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>
      {saving && <div className="text-xs text-slate-400 text-right flex items-center justify-end gap-1"><Loader2 size={10} className="animate-spin" /> 保存中...</div>}

      {showHist && (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <input type="date" value={histDate} max={today} onChange={(e) => { setHistDate(e.target.value); loadHist(e.target.value); }} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          {histData && histData.meals.length > 0 ? (
            <div className="mt-3 space-y-2">
              <p className="text-sm text-slate-500">{formatDate(histDate)}</p>
              {histData.meals.map((m) => {
                const cal = m.foods.reduce((s, f) => s + f.calories * f.amount, 0);
                return <div key={m.id} className="bg-slate-50 rounded-lg p-3"><div className="flex justify-between"><span className="text-sm font-medium text-slate-700">{CFG[m.type].label}</span><span className="text-xs text-slate-400">{cal.toFixed(0)} kcal</span></div><p className="text-xs text-slate-400 mt-1">{m.foods.map((f) => `${f.name} ×${f.amount}`).join('、')}</p></div>;
              })}
            </div>
          ) : <p className="text-sm text-slate-400 mt-3">该日期暂无记录</p>}
        </div>
      )}

      {(Object.keys(CFG) as MealType[]).map((mt) => {
        const meal = meals.find((m) => m.type === mt);
        const c = CFG[mt]; const Icon = c.icon;
        const cal = meal?.foods.reduce((s, f) => s + f.calories * f.amount, 0) || 0;
        return (
          <div key={mt} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className={`flex items-center justify-between p-4 ${c.bg}`}>
              <div className="flex items-center gap-2"><Icon size={18} className={c.color} /><span className="font-semibold text-slate-800">{c.label}</span>{cal > 0 && <span className="text-xs text-slate-400 ml-2">{cal.toFixed(0)} kcal</span>}</div>
              <div className="flex items-center gap-1">
                {meal && meal.foods.length > 0 && <button onClick={() => delMeal(mt)} className="text-slate-300 hover:text-red-500 mr-1"><Trash2 size={14} /></button>}
                <button onClick={() => setForm(form === mt ? null : mt)} className="text-slate-400 hover:text-indigo-500"><Plus size={18} /></button>
              </div>
            </div>
            {meal && meal.foods.length > 0 && (
              <div className="divide-y divide-slate-50">
                {meal.foods.map((f) => (
                  <div key={f.id} className="flex items-center justify-between px-4 py-3">
                    <div className="flex-1 min-w-0"><p className="text-sm text-slate-700 truncate">{f.name}</p><p className="text-xs text-slate-400">{f.calories} kcal/{f.unit} × {f.amount}</p></div>
                    <div className="flex items-center gap-3"><span className="text-sm font-semibold text-slate-700">{(f.calories * f.amount).toFixed(0)} kcal</span><button onClick={() => delFood(mt, f.id)} className="text-slate-300 hover:text-red-500"><Trash2 size={14} /></button></div>
                  </div>
                ))}
              </div>
            )}
            {(!meal || meal.foods.length === 0) && !form && <div className="px-4 py-6 text-center"><p className="text-sm text-slate-300">暂无记录</p></div>}
            {form === mt && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-3">
                <input type="text" value={food.name} onChange={(e) => setFood({ ...food, name: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && addFood(mt)} placeholder="食物名称" className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" autoFocus />
                <div className="flex gap-2">
                  <div className="flex-1"><label className="text-xs text-slate-400 block mb-1">每份热量 (kcal)</label><input type="number" value={food.calories || ''} onChange={(e) => setFood({ ...food, calories: Number(e.target.value) })} placeholder="热量" className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" min={0} /></div>
                  <div className="flex-1"><label className="text-xs text-slate-400 block mb-1">份量</label><input type="number" value={food.amount} onChange={(e) => setFood({ ...food, amount: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" min={0.1} step={0.5} /></div>
                  <div className="w-20"><label className="text-xs text-slate-400 block mb-1">单位</label><select value={food.unit} onChange={(e) => setFood({ ...food, unit: e.target.value })} className="w-full px-2 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"><option value="份">份</option><option value="100g">100g</option><option value="200g">200g</option><option value="碗">碗</option><option value="个">个</option><option value="杯">杯</option></select></div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => addFood(mt)} className="flex-1 py-2 bg-indigo-500 text-white text-sm rounded-lg font-medium hover:bg-indigo-600">添加</button>
                  <button onClick={() => nav('/recognition')} className="flex items-center justify-center gap-1 px-3 py-2 bg-green-500 text-white text-sm rounded-lg font-medium hover:bg-green-600"><Scan size={14} />智能识别</button>
                  <button onClick={() => setForm(null)} className="px-3 py-2 bg-slate-200 text-slate-600 text-sm rounded-lg font-medium hover:bg-slate-300">取消</button>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {(() => {
        const total = meals.reduce((s, m) => s + m.foods.reduce((a, f) => a + f.calories * f.amount, 0), 0);
        if (total === 0) return null;
        return <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-4 text-white text-center"><p className="text-sm text-white/80">今日摄入总热量</p><p className="text-3xl font-bold mt-1">{total.toFixed(0)}</p><p className="text-xs text-white/60 mt-1">千卡 (kcal)</p></div>;
      })()}
    </div>
  );
}
