import { useState, useEffect, useCallback } from 'react';
import type { Exercise, ExerciseSet } from '../types';
import { getToday, generateId, formatDate } from '../hooks/useLocalStorage';
import { getExercise, saveExercise, type ExerciseData } from '../lib/api';
import { Plus, Trash2, ChevronDown, ChevronUp, Clock, X, Loader2 } from 'lucide-react';

const TEMPLATES = [
  '平板卧推', '上斜卧推', '哑铃飞鸟', '杠铃深蹲', '腿举',
  '硬拉', '引体向上', '杠铃划船', '哑铃弯举', '臂屈伸',
  '肩部推举', '侧平举', '卷腹', '平板支撑', '跑步',
  '椭圆机', '动感单车', '跳绳', '游泳', '瑜伽',
];

export default function ExercisePage() {
  const today = getToday();
  const [loading, setLoading] = useState(true);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [duration, setDuration] = useState(0);
  const [saving, setSaving] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [templates, setTemplates] = useState(false);
  const [histDate, setHistDate] = useState(today);
  const [showHist, setShowHist] = useState(false);
  const [histData, setHistData] = useState<ExerciseData | null>(null);

  useEffect(() => {
    getExercise(today).then((d) => {
      setExercises(d.exercises);
      setDuration(d.duration || 0);
    }).catch(console.error).finally(() => setLoading(false));
  }, [today]);

  const doSave = useCallback(async (exs: Exercise[], dur: number) => {
    setSaving(true);
    try { await saveExercise(today, exs, dur); } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }, [today]);

  const save = (exs: Exercise[], dur?: number) => {
    setExercises(exs);
    const d = dur !== undefined ? dur : duration;
    if (dur !== undefined) setDuration(d);
    doSave(exs, d);
  };

  const addEx = (name: string) => {
    if (!name.trim()) return;
    save([...exercises, { id: generateId(), name: name.trim(), sets: [{ id: generateId(), reps: 10, weight: 0 }] }]);
    setNewName(''); setAddOpen(false);
  };

  const delEx = (id: string) => save(exercises.filter((e) => e.id !== id));
  const addSet = (exId: string) => {
    const u = exercises.map((e) => {
      if (e.id !== exId) return e;
      const last = e.sets[e.sets.length - 1];
      return { ...e, sets: [...e.sets, { id: generateId(), reps: last?.reps || 10, weight: last?.weight || 0 }] };
    });
    save(u);
  };
  const delSet = (exId: string, setId: string) => {
    save(exercises.map((e) => e.id !== exId ? e : { ...e, sets: e.sets.filter((s) => s.id !== setId) }));
  };
  const updSet = (exId: string, setId: string, f: keyof ExerciseSet, v: number) => {
    const u = exercises.map((e) => e.id !== exId ? e : { ...e, sets: e.sets.map((s) => s.id === setId ? { ...s, [f]: v } : s) });
    setExercises(u);
    doSave(u, duration);
  };

  const loadHist = (d: string) => { getExercise(d).then(setHistData).catch(console.error); };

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
          {histData && histData.exercises.length > 0 ? (
            <div className="mt-3 space-y-2">
              <p className="text-sm text-slate-500">{formatDate(histDate)} · {histData.duration || 0} 分钟</p>
              {histData.exercises.map((ex) => (
                <div key={ex.id} className="bg-slate-50 rounded-lg p-3">
                  <p className="text-sm font-medium text-slate-700">{ex.name}</p>
                  <div className="flex flex-wrap gap-1 mt-1">{ex.sets.map((s, i) => <span key={s.id} className="text-xs bg-white px-2 py-0.5 rounded border border-slate-100 text-slate-500">{i + 1}. {s.reps}次{s.weight > 0 ? ` ${s.weight}kg` : ''}</span>)}</div>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-slate-400 mt-3">该日期暂无记录</p>}
        </div>
      )}

      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-2"><Clock size={16} className="text-slate-400" /><span className="text-sm text-slate-500">运动时长 (分钟)</span></div>
        <div className="flex items-center gap-2">
          <button onClick={() => save(exercises, Math.max(0, duration - 5))} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold">-</button>
          <input type="number" value={duration} onChange={(e) => save(exercises, Number(e.target.value))} className="w-20 text-center text-2xl font-bold text-slate-800 border border-slate-200 rounded-lg py-1" min={0} />
          <button onClick={() => save(exercises, duration + 5)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold">+</button>
          <span className="text-sm text-slate-400 ml-2">分钟</span>
        </div>
      </div>

      {exercises.map((ex, i) => (
        <div key={ex.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex items-center justify-between p-4 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs flex items-center justify-center font-bold">{i + 1}</span>
              <span className="font-semibold text-slate-800">{ex.name}</span>
            </div>
            <button onClick={() => delEx(ex.id)} className="text-slate-300 hover:text-red-500"><Trash2 size={16} /></button>
          </div>
          <div className="p-4">
            <div className="flex text-xs text-slate-400 font-medium mb-2 px-2"><span className="w-8">组</span><span className="flex-1">次数</span><span className="flex-1">重量(kg)</span><span className="w-8"></span></div>
            {ex.sets.map((s, j) => (
              <div key={s.id} className="flex items-center gap-2 mb-2">
                <span className="w-8 text-sm text-slate-500 font-medium text-center">{j + 1}</span>
                <input type="number" value={s.reps} onChange={(e) => updSet(ex.id, s.id, 'reps', Number(e.target.value))} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-200" min={0} />
                <input type="number" value={s.weight} onChange={(e) => updSet(ex.id, s.id, 'weight', Number(e.target.value))} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-200" min={0} step={2.5} />
                <button onClick={() => delSet(ex.id, s.id)} disabled={ex.sets.length <= 1} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-300 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"><X size={14} /></button>
              </div>
            ))}
            <button onClick={() => addSet(ex.id)} className="w-full mt-2 py-2 rounded-lg border-2 border-dashed border-slate-200 text-slate-400 text-sm hover:border-indigo-200 hover:text-indigo-500 flex items-center justify-center gap-1"><Plus size={14} /> 添加一组</button>
          </div>
        </div>
      ))}

      {addOpen ? (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 space-y-3">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addEx(newName)} placeholder="输入运动名称..." className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" autoFocus />
          <div className="flex gap-2">
            <button onClick={() => addEx(newName)} className="flex-1 py-2 bg-indigo-500 text-white text-sm rounded-lg font-medium hover:bg-indigo-600">添加</button>
            <button onClick={() => { setAddOpen(false); setNewName(''); }} className="flex-1 py-2 bg-slate-100 text-slate-600 text-sm rounded-lg font-medium hover:bg-slate-200">取消</button>
          </div>
          <button onClick={() => setTemplates(!templates)} className="text-xs text-indigo-500 flex items-center gap-1">{templates ? <ChevronUp size={12} /> : <ChevronDown size={12} />} 常用运动</button>
          {templates && <div className="flex flex-wrap gap-1.5 mt-2">{TEMPLATES.map((t) => <button key={t} onClick={() => addEx(t)} className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600">{t}</button>)}</div>}
        </div>
      ) : (
        <button onClick={() => setAddOpen(true)} className="w-full py-3 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 font-medium hover:border-indigo-300 hover:text-indigo-500 flex items-center justify-center gap-2"><Plus size={18} /> 添加运动项目</button>
      )}
    </div>
  );
}
