import React from 'react';
import { Activity } from 'lucide-react';
import { AppView } from '../types';

interface Props {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<Props> = ({ currentView, onNavigate }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('dashboard')}
        >
          <Activity className="w-6 h-6 text-emerald-400" />
          <h1 className="text-xl font-bold tracking-tight">Hybrid<span className="text-emerald-400">Forge</span></h1>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`hover:text-white transition-colors ${currentView === 'dashboard' ? 'text-emerald-400' : ''}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => onNavigate('progress')}
            className={`hover:text-white transition-colors ${currentView === 'progress' ? 'text-emerald-400' : ''}`}
          >
            Progress
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className={`hover:text-white transition-colors ${currentView === 'settings' ? 'text-emerald-400' : ''}`}
          >
            Settings
          </button>
        </nav>
      </div>
    </header>
  );
};