import { useState, useCallback, useMemo } from 'react';
import type { FoodItem, MealType, FoodDBEntry, Meal } from '../types';
import { generateId, getToday } from '../hooks/useLocalStorage';
import { getDiet, saveDiet } from '../lib/api';
import { searchFood } from '../data/foodDatabase';
import { Search, Sparkles, Check, Coffee, Sun, Moon, Cookie, Loader2 } from 'lucide-react';

const MT: { type: MealType; label: string; icon: typeof Coffee; color: string }[] = [
  { type: 'breakfast', label: '早餐', icon: Coffee, color: 'text-amber-500' },
  { type: 'lunch', label: '午餐', icon: Sun, color: 'text-orange-500' },
  { type: 'dinner', label: '晚餐', icon: Moon, color: 'text-indigo-500' },
  { type: 'snack', label: '加餐', icon: Cookie, color: 'text-pink-500' },
];

export default function FoodRecognition() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FoodDBEntry[]>([]);
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [added, setAdded] = useState<Set<string>>(new Set());
  const [amount, setAmount] = useState(1);
  const [saving, setSaving] = useState(false);

  const search = useCallback((q: string) => {
    setQuery(q);
    setResults(q.trim().length >= 1 ? searchFood(q) : []);
  }, []);

  const handleAdd = useCallback(async (food: FoodDBEntry) => {
    setSaving(true);
    try {
      const today = getToday();
      const record = await getDiet(today);
      const meals: Meal[] = record?.meals || [];

      const fi: FoodItem = {
        id: generateId(), name: food.name, calories: food.calories,
        protein: food.protein, carbs: food.carbs, fat: food.fat,
        amount, unit: food.unit,
      };

      const mi = meals.findIndex((m) => m.type === mealType);
      mi >= 0 ? meals[mi] = { ...meals[mi], foods: [...meals[mi].foods, fi] }
        : meals.push({ id: generateId(), type: mealType, foods: [fi] });

      await saveDiet(today, meals);
      setAdded((p) => new Set(p).add(food.name));
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }, [mealType, amount]);

  const grouped = useMemo(() => {
    const g: Record<string, FoodDBEntry[]> = {};
    results.forEach((f) => { if (!g[f.category]) g[f.category] = []; g[f.category].push(f); });
    return g;
  }, [results]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2"><Sparkles size={20} className="text-amber-500" />智能食物识别</h2>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        <p className="text-sm text-slate-500 mb-2">添加到哪一餐？</p>
        <div className="flex gap-2">
          {MT.map((m) => { const I = m.icon; return (
            <button key={m.type} onClick={() => setMealType(m.type)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${mealType === m.type ? 'bg-indigo-500 text-white shadow-sm' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>
              <I size={16} />{m.label}
            </button>
          );})}
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        <p className="text-sm text-slate-500 mb-2">份量</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setAmount(Math.max(0.5, amount - 0.5))} className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 font-bold">-</button>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-20 text-center text-xl font-bold text-slate-800 border border-slate-200 rounded-lg py-1" min={0.5} step={0.5} />
          <button onClick={() => setAmount(amount + 0.5)} className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 font-bold">+</button>
          <span className="text-sm text-slate-400 ml-2">份</span>
        </div>
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" value={query} onChange={(e) => search(e.target.value)} placeholder="输入食物名称搜索，如：鸡胸肉、米饭、苹果..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 shadow-sm" autoFocus />
      </div>

      {saving && <div className="text-xs text-slate-400 text-right flex items-center justify-end gap-1"><Loader2 size={10} className="animate-spin" /> 保存中...</div>}

      {query.trim() && (
        <div className="space-y-3">
          {results.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-slate-100">
              <p className="text-slate-400 text-sm">未找到匹配的食物</p>
              <p className="text-slate-300 text-xs mt-1">试试其他关键词，或前往饮食页面手动输入</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-400">找到 {results.length} 个结果，点击添加到{MT.find(m => m.type === mealType)?.label}</p>
              {Object.entries(grouped).map(([cat, foods]) => (
                <div key={cat}>
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-2 ml-1">{cat}</p>
                  <div className="space-y-1.5">
                    {foods.map((f) => {
                      const isAdded = added.has(f.name);
                      return (
                        <button key={f.name} onClick={() => handleAdd(f)} disabled={isAdded || saving}
                          className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${isAdded ? 'bg-green-50 border border-green-200' : 'bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-sm'} disabled:opacity-60`}>
                          <div className="flex-1 text-left min-w-0">
                            <div className="flex items-center gap-2"><p className="text-sm font-medium text-slate-800 truncate">{f.name}</p>{isAdded && <Check size={14} className="text-green-500 flex-shrink-0" />}</div>
                            <p className="text-xs text-slate-400 mt-0.5">{f.calories} kcal/{f.unit}{f.protein > 0 && ` · 蛋白质 ${f.protein}g`}{f.carbs > 0 && ` · 碳水 ${f.carbs}g`}{f.fat > 0 && ` · 脂肪 ${f.fat}g`}</p>
                          </div>
                          <div className="text-right ml-3 flex-shrink-0"><p className="text-sm font-bold text-indigo-500">{(f.calories * amount).toFixed(0)}</p><p className="text-xs text-slate-400">kcal</p></div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {!query.trim() && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-3"><Search size={28} className="text-indigo-400" /></div>
          <p className="text-sm text-slate-600 font-medium">搜索食物数据库</p>
          <p className="text-xs text-slate-400 mt-1">支持中文食物名称搜索，包含 80+ 种常见食物</p>
          <div className="flex flex-wrap gap-1.5 justify-center mt-3">
            {['鸡胸肉', '米饭', '西兰花', '鸡蛋', '牛奶', '苹果', '牛肉', '三文鱼'].map((h) => (
              <button key={h} onClick={() => search(h)} className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600">{h}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
