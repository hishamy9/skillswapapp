import React from 'react';
import { ArrowRight, BookOpen, Users, Zap } from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-4xl w-full z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-indigo-100 text-indigo-600 text-sm font-semibold animate-fadeIn">
            <Zap size={16} className="fill-current" />
            <span>The #1 Skill Exchange Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            Learn faster by <span className="text-indigo-600">teaching others.</span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            SkillSwap connects you with professionals who want to trade knowledge. 
            No money changes hands—just pure, educational value.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <button 
              onClick={onGetStarted}
              className="edu-btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2 group"
            >
              Get Started
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onLogin}
              className="edu-btn text-lg px-8 py-4 bg-white hover:bg-slate-50"
            >
              I have an account
            </button>
          </div>

          <div className="pt-8 flex items-center justify-center md:justify-start gap-8 text-slate-400 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2">
              <Users size={20} />
              <span className="font-medium">10k+ Users</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={20} />
              <span className="font-medium">500+ Skills</span>
            </div>
          </div>
        </div>

        <div className="relative animate-fadeIn" style={{ animationDelay: '0.5s' }}>
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 border border-slate-100 transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xl">JS</div>
                <div>
                   <h3 className="font-bold text-slate-900">JavaScript Expert</h3>
                   <p className="text-sm text-slate-500">Offering Mentorship</p>
                </div>
                <div className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">MATCH</div>
             </div>
             <div className="space-y-4">
                <div className="h-2 bg-slate-100 rounded-full w-3/4"></div>
                <div className="h-2 bg-slate-100 rounded-full w-full"></div>
                <div className="h-2 bg-slate-100 rounded-full w-5/6"></div>
             </div>
             <div className="mt-6 flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-xs">UX</div>
                <div className="text-sm text-slate-600">
                   <span className="font-bold text-slate-900">You</span> want to learn <span className="font-bold text-orange-600">UX Design</span>
                </div>
             </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        </div>
      </div>
    </div>
  );
};
