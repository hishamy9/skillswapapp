import React from 'react';
import { Zap, LayoutGrid, Users, MessageSquare, Bell, Menu } from 'lucide-react';

interface NavigationProps {
  currentView: 'dashboard' | 'market' | 'matches' | 'notifications' | 'messages';
  setView: (view: 'dashboard' | 'market' | 'matches' | 'notifications' | 'messages') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer gap-8" onClick={() => setView('dashboard')}>
            <div className="flex-shrink-0 flex items-center gap-2 group">
              <div className="bg-indigo-600 p-2 rounded-xl shadow-md group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6 text-white fill-current" />
              </div>
              <span className="font-bold text-2xl text-slate-800 tracking-tight">SkillSwap</span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              <button
                onClick={() => setView('dashboard')}
                className={`${
                  currentView === 'dashboard'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                } px-4 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center gap-2`}
              >
                <LayoutGrid size={18} />
                Dashboard
              </button>
              <button
                onClick={() => setView('market')}
                className={`${
                  currentView === 'market'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                } px-4 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center gap-2`}
              >
                <Users size={18} />
                Marketplace
              </button>
              <button
                onClick={() => setView('matches')}
                className={`${
                  currentView === 'matches'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                } px-4 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center gap-2`}
              >
                <Zap size={18} />
                AI Matches
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setView('notifications')}
              className={`p-2.5 rounded-full transition-colors relative ${currentView === 'notifications' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'}`}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 block h-2 w-2 rounded-full ring-2 ring-white bg-red-500" />
            </button>
            <button 
              onClick={() => setView('messages')}
              className={`p-2.5 rounded-full transition-colors ${currentView === 'messages' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'}`}
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            <div className="h-10 w-10 rounded-full bg-slate-100 p-0.5 border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
              <img
                className="h-full w-full rounded-full object-cover"
                src="https://picsum.photos/200/200"
                alt="User"
              />
            </div>
            <button className="md:hidden p-2 text-slate-500">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className="md:hidden border-t border-slate-100 flex justify-around p-2 bg-white/90 backdrop-blur-md fixed bottom-0 left-0 right-0 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
          <button onClick={() => setView('dashboard')} className={`p-2 rounded-xl flex flex-col items-center gap-1 transition-colors ${currentView === 'dashboard' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
            <LayoutGrid size={20} />
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button onClick={() => setView('market')} className={`p-2 rounded-xl flex flex-col items-center gap-1 transition-colors ${currentView === 'market' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
            <Users size={20} />
            <span className="text-[10px] font-bold">Market</span>
          </button>
          <button onClick={() => setView('matches')} className={`p-2 rounded-xl flex flex-col items-center gap-1 transition-colors ${currentView === 'matches' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
            <Zap size={20} />
            <span className="text-[10px] font-bold">Matches</span>
          </button>
          <button onClick={() => setView('notifications')} className={`p-2 rounded-xl flex flex-col items-center gap-1 transition-colors relative ${currentView === 'notifications' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
            <div className="relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full ring-1 ring-white bg-red-500" />
            </div>
            <span className="text-[10px] font-bold">Alerts</span>
          </button>
          <button onClick={() => setView('messages')} className={`p-2 rounded-xl flex flex-col items-center gap-1 transition-colors ${currentView === 'messages' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
            <MessageSquare size={20} />
            <span className="text-[10px] font-bold">Chat</span>
          </button>
      </div>
    </nav>
  );
};
