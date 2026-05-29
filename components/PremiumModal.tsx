import React from 'react';
import { X, Check, Crown, Sparkles, Zap, TrendingUp, Users } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  const benefits = [
    {
      icon: <Sparkles size={18} className="text-amber-600" />,
      title: "Unlimited AI Matches",
      description: "Get unlimited daily matches powered by Gemini AI."
    },
    {
      icon: <Crown size={18} className="text-amber-600" />,
      title: "Featured Status",
      description: "Stand out with a featured badge in search results."
    },
    {
      icon: <Zap size={18} className="text-amber-600" />,
      title: "Priority Listings",
      description: "Your profile appears first in searches."
    },
    {
      icon: <TrendingUp size={18} className="text-amber-600" />,
      title: "Advanced Analytics",
      description: "Track who viewed your profile."
    },
    {
      icon: <Users size={18} className="text-amber-600" />,
      title: "Unlimited Connections",
      description: "Connect without limits."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-scaleIn">
        
        {/* Header - High Contrast */}
        <div className="relative bg-white p-6 pb-2 shrink-0 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl border border-amber-200">
              <Crown size={28} className="fill-current" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Upgrade to Premium</h2>
              <p className="text-slate-500 font-medium">Unlock exclusive tools & features</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body - No Scroll, Grid Layout */}
        <div className="p-6 pt-4 bg-white">
          <div className="grid md:grid-cols-2 gap-3">
            {benefits.map((benefit, index) => (
              <div key={index} className={`flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-colors group ${index === benefits.length - 1 ? 'md:col-span-2' : ''}`}>
                <div className="mt-0.5 shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{benefit.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer - Compact Horizontal Layout */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider">Monthly Plan</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900">$9.99</span>
                <span className="text-slate-500 font-bold text-sm">/mo</span>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div className="hidden sm:block">
               <div className="flex items-center gap-1 text-emerald-700 font-bold text-xs mb-0.5">
                 <Check size={12} strokeWidth={3} /> Cancel anytime
               </div>
               <p className="text-[10px] text-slate-400 font-medium">No hidden fees</p>
            </div>
          </div>
          
          <button 
            onClick={onUpgrade}
            className="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-lg shadow-xl shadow-slate-200 hover:shadow-2xl hover:shadow-slate-300 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 active:scale-[0.98] whitespace-nowrap"
          >
            Subscribe Now <Sparkles size={18} className="text-amber-400 fill-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
