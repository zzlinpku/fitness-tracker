import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../lib/api';
import { Dumbbell, UtensilsCrossed, Scan, LayoutDashboard, LogOut, User } from 'lucide-react';

interface LayoutProps { children: React.ReactNode; }

const tabs = [
  { path: '/', label: '概览', icon: LayoutDashboard },
  { path: '/exercise', label: '运动', icon: Dumbbell },
  { path: '/diet', label: '饮食', icon: UtensilsCrossed },
  { path: '/recognition', label: '识别', icon: Scan },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-800 tracking-wide">💪 健身日常记录</h1>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center">
                <User size={14} className="text-indigo-500" />
              </div>
              <span className="text-xs text-slate-600 max-w-[80px] truncate">{user?.username || '我'}</span>
            </button>
            {showMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                <div className="absolute right-0 top-full mt-1 z-20 bg-white rounded-xl shadow-lg border border-slate-100 py-1 min-w-[140px]">
                  <div className="px-3 py-2 border-b border-slate-50">
                    <p className="text-xs text-slate-500">当前用户</p>
                    <p className="text-sm font-medium text-slate-800 truncate">{user?.username}</p>
                  </div>
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                    <LogOut size={14} /> 退出登录
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-lg mx-auto px-4 py-4">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-lg border-t border-slate-200 safe-area-bottom">
        <div className="max-w-lg mx-auto flex justify-around items-center h-16">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            const Icon = tab.icon;
            return (
              <button key={tab.path} onClick={() => navigate(tab.path)}
                className={`flex flex-col items-center justify-center gap-0.5 px-4 py-2 rounded-xl transition-all duration-200 min-w-[64px] ${
                  isActive ? 'text-indigo-600 scale-105' : 'text-slate-400 hover:text-slate-600'
                }`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs font-medium ${isActive ? 'text-indigo-600' : ''}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
