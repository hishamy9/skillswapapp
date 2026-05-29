import React, { useState } from 'react';
import { TradeMatch, UserProfile } from '../types';
import { ArrowRightLeft, Sparkles, MessageCircle, Copy, Send, Lightbulb } from 'lucide-react';
import { generateBarterAdvice, generateIntroMessage } from '../services/geminiService';

interface MatchCardProps {
  match: TradeMatch;
  partner: UserProfile;
  currentUser: UserProfile;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, partner, currentUser }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [draftMessage, setDraftMessage] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(false);

  const handleGetAdvice = async () => {
    if (advice) { setAdvice(null); return; }
    setLoadingAdvice(true);
    const text = await generateBarterAdvice(match);
    setAdvice(text);
    setLoadingAdvice(false);
  };

  const handleDraftMessage = async () => {
    if (draftMessage) return;
    setLoadingMessage(true);
    const text = await generateIntroMessage(currentUser, partner.name, match);
    setDraftMessage(text);
    setLoadingMessage(false);
  };

  return (
    <div className="edu-card overflow-hidden group border-l-4 border-l-indigo-500">
      <div className="bg-slate-50 px-8 py-6 flex justify-between items-center border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
             <Sparkles size={18} />
          </div>
          <span className="font-bold text-slate-700 uppercase tracking-wide text-xs">AI Match Score</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-900 text-3xl">{match.score}</span>
          <span className="text-slate-400 text-sm font-medium">%</span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img src={partner.avatar} alt={partner.name} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
              <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-full shadow-sm">
                 <div className="bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-2xl text-slate-900 leading-tight mb-1">{partner.name}</h3>
              <p className="text-sm text-indigo-600 font-bold tracking-wide uppercase bg-indigo-50 inline-block px-2 py-1 rounded-md mb-2">{partner.title}</p>
              <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                <span className="text-yellow-400 text-sm">{'★'.repeat(Math.round(partner.rating))}</span>
                <span className="ml-1">({partner.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Trade Visualization */}
        <div className="bg-slate-50 rounded-2xl p-6 mb-8 relative border border-slate-100">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full z-10 shadow-sm border border-slate-100">
            <ArrowRightLeft size={20} className="text-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">You Receive</span>
               <span className="font-bold text-xl text-slate-800 block leading-tight">{match.matchedSkills.receiving}</span>
            </div>
            <div className="text-center">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">You Offer</span>
               <span className="font-bold text-xl text-slate-800 block leading-tight">{match.matchedSkills.offering}</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Lightbulb size={14} /> Why this works
          </h4>
          <p className="text-slate-600 leading-relaxed font-medium bg-yellow-50/50 p-4 rounded-xl border border-yellow-100/50">
            {match.reasoning}
          </p>
        </div>

        {/* Icebreaker */}
        {!draftMessage && (
            <div className="bg-white border border-slate-200 p-5 rounded-2xl mb-8 shadow-sm">
                <p className="text-slate-600 italic">
                <span className="font-bold not-italic mr-2 text-indigo-600 text-xs uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md">Icebreaker</span> 
                "{match.pitch}"
                </p>
            </div>
        )}
        
        {/* Generated Advice */}
        {advice && (
           <div className="bg-slate-800 text-slate-200 p-6 rounded-2xl text-sm mb-8 animate-fadeIn shadow-lg">
              <h5 className="font-bold text-yellow-400 mb-3 flex items-center gap-2 text-lg">
                 <Sparkles size={18} /> Strategic Advice
              </h5>
              <div className="whitespace-pre-wrap leading-relaxed opacity-90">
                  {advice}
              </div>
           </div>
        )}

        {/* Draft Message UI */}
        {draftMessage && (
            <div className="mb-8 animate-fadeIn bg-white border border-slate-200 rounded-2xl p-1 shadow-sm">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Draft Message</span>
                    <button className="text-slate-400 hover:text-indigo-600 transition-colors" title="Copy">
                        <Copy size={16} />
                    </button>
                </div>
                <textarea 
                    className="w-full p-4 text-sm text-slate-700 focus:outline-none resize-none h-32 bg-transparent leading-relaxed"
                    value={draftMessage}
                    readOnly
                />
                <div className="p-2 flex justify-end bg-slate-50 rounded-b-xl border-t border-slate-100">
                     <button className="flex items-center gap-2 edu-btn-primary px-6 py-2 rounded-xl text-sm font-bold">
                        <Send size={16} /> Send Proposal
                     </button>
                </div>
            </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={handleGetAdvice}
            disabled={loadingAdvice}
            className="flex items-center justify-center gap-2 py-3.5 px-4 edu-btn rounded-xl text-sm font-bold text-slate-600 hover:text-indigo-600"
          >
            {loadingAdvice ? 'Analyzing...' : (advice ? 'Hide Advice' : 'View Strategy')}
          </button>
          
          {!draftMessage ? (
              <button 
                onClick={handleDraftMessage}
                disabled={loadingMessage}
                className="flex items-center justify-center gap-2 py-3.5 px-4 edu-btn-primary rounded-xl text-sm font-bold"
              >
                <MessageCircle size={18} />
                {loadingMessage ? 'Drafting...' : 'Connect'}
              </button>
          ) : (
             <button 
                onClick={() => setDraftMessage(null)}
                className="flex items-center justify-center gap-2 py-3.5 px-4 edu-btn rounded-xl text-sm font-bold text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50"
             >
                Discard
             </button>
          )}
        </div>
      </div>
    </div>
  );
};
