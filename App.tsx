import React, { useState, useEffect, useMemo } from 'react';
import { Navigation } from './components/Navigation';
import { MarketChart } from './components/MarketChart';
import { MatchCard } from './components/MatchCard';
import { UserProfileModal } from './components/UserProfileModal';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AuthScreen } from './components/AuthScreen';
import { NotificationsView } from './components/NotificationsView';
import { MessagesView } from './components/MessagesView';
import { MOCK_USER, COMMUNITY_USERS, MOCK_MARKET_STATS } from './constants';
import { TradeMatch, UserProfile, SkillCategory } from './types';
import { findSmartMatches } from './services/geminiService';
import { Search, MapPin, Briefcase, Tag, Clock, Check, Filter, Sparkles, ArrowUpRight, Crown, Lock } from 'lucide-react';

import { PremiumModal } from './components/PremiumModal';

const App: React.FC = () => {
  // Auth State
  const [authStep, setAuthStep] = useState<'welcome' | 'login' | 'signup' | 'app'>('welcome');
  
  // App State
  const [view, setView] = useState<'dashboard' | 'market' | 'matches' | 'notifications' | 'messages'>('dashboard');
  const [matches, setMatches] = useState<TradeMatch[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [user] = useState<UserProfile>(MOCK_USER);
  
  // Marketplace State
  const [searchTerm, setSearchTerm] = useState('');
  const [marketFilter, setMarketFilter] = useState<'all' | 'offers' | 'requests'>('all');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'All'>('All');
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Expert'>('All');
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  // Auto-fetch matches on mount or when view changes to matches
  useEffect(() => {
    if (view === 'matches' && matches.length === 0) {
      handleFindMatches();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  const handleFindMatches = async () => {
    setLoadingMatches(true);
    // Simulate slight network delay for realism + Gemini processing
    const results = await findSmartMatches(user, COMMUNITY_USERS);
    setMatches(results);
    setLoadingMatches(false);
  };

  const filteredCommunity = useMemo(() => {
    return COMMUNITY_USERS.filter(u => {
      // 1. Text Search (Matches name, offers, or wants)
      const matchesSearch = 
        searchTerm === '' ||
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.skillsOffered.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        u.skillsWanted.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

      if (!matchesSearch) return false;

      // 2. Category Filter (Applies to Skills Offered)
      if (selectedCategory !== 'All') {
        const matchesCategory = u.skillsOffered.some(s => s.category === selectedCategory);
        if (!matchesCategory) return false;
      }

      // 3. Level Filter (Applies to Skills Offered)
      if (selectedLevel !== 'All') {
         // If a category is also selected, ensure the level match is for that category
         const matchesLevel = u.skillsOffered.some(s => 
           s.level === selectedLevel && 
           (selectedCategory === 'All' || s.category === selectedCategory)
         );
         if (!matchesLevel) return false;
      }

      // 4. Market Filter (Tab Selection)
      // 'offers' -> Show people offering what I want
      if (marketFilter === 'offers') {
         const hasRelevantOffer = u.skillsOffered.some(s => user.skillsWanted.some(w => s.name.toLowerCase().includes(w.toLowerCase()) || w.toLowerCase().includes(s.name.toLowerCase())));
         if (!hasRelevantOffer) return false;
      }
      // 'requests' -> Show people wanting what I have
      if (marketFilter === 'requests') {
         const hasRelevantRequest = u.skillsWanted.some(w => user.skillsOffered.some(s => w.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(w.toLowerCase())));
         if (!hasRelevantRequest) return false;
      }

      return true;
    });
  }, [searchTerm, marketFilter, selectedCategory, selectedLevel, user]);

  if (authStep === 'welcome') {
    return <WelcomeScreen onGetStarted={() => setAuthStep('signup')} onLogin={() => setAuthStep('login')} />;
  }

  if (authStep === 'login' || authStep === 'signup') {
    return (
      <AuthScreen 
        initialMode={authStep} 
        onComplete={() => setAuthStep('app')} 
        onBack={() => setAuthStep('welcome')} 
      />
    );
  }

  const renderDashboard = () => (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Section */}
      <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-50 rounded-full -ml-10 -mb-10 blur-2xl"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-indigo-100">Daily Overview</span>
          </div>
          <h1 className="text-4xl font-bold mb-4 tracking-tight text-slate-900">Welcome back, {user.name}! 👋</h1>
          <p className="text-slate-600 text-lg mb-8 font-medium max-w-xl">
            You have <span className="font-bold text-indigo-600 border-b-2 border-indigo-200">3 active requests</span> and <span className="font-bold text-indigo-600 border-b-2 border-indigo-200">12 new potential collaborations</span> today.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setView('matches')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg flex items-center gap-2"
            >
              <Sparkles size={18} />
              Find a Trade Partner
            </button>
            <button 
              onClick={() => setView('market')}
              className="bg-white text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors border border-slate-200 flex items-center gap-2"
            >
              Browse Market
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: My Skills */}
        <div className="lg:col-span-2 space-y-6">
          <div className="edu-card p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Briefcase className="text-indigo-500" /> Your Portfolio
              </h2>
              <button className="text-sm text-indigo-600 font-bold hover:text-indigo-700 hover:underline">Edit Profile</button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Skills You Offer</h3>
                <div className="space-y-3">
                  {user.skillsOffered.map(skill => (
                    <div key={skill.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all hover-lift group cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-xl shadow-sm text-green-600 border border-slate-100 group-hover:scale-110 transition-transform">
                          <Check size={16} strokeWidth={3} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-lg leading-none mb-1">{skill.name}</p>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{skill.level}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 px-2 py-1 bg-white border border-slate-200 rounded-full uppercase tracking-wider group-hover:border-indigo-200 group-hover:text-indigo-500 transition-colors">{skill.category}</span>
                    </div>
                  ))}
                  <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-sm font-bold text-slate-400 hover:border-indigo-400 hover:text-indigo-600 transition-colors bg-slate-50/50">
                    + Add Skill
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Skills You Need</h3>
                <div className="space-y-3">
                  {user.skillsWanted.map((skill, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover-lift cursor-default group">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                          <Search size={16} strokeWidth={3} />
                        </div>
                        <p className="font-bold text-slate-800 text-lg group-hover:text-indigo-700 transition-colors">{skill}</p>
                      </div>
                      <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded-full group-hover:bg-indigo-100 transition-colors">Active</span>
                    </div>
                  ))}
                  <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-sm font-bold text-slate-400 hover:border-indigo-400 hover:text-indigo-600 transition-colors bg-slate-50/50">
                    + Add Request
                  </button>
                </div>
              </div>
            </div>
          </div>

           {/* Market Stats Chart */}
           <MarketChart data={MOCK_MARKET_STATS} />
        </div>

        {/* Right Column: Quick Stats / Active */}
        <div className="space-y-6">
           <div className="edu-card p-8 bg-white">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Reputation Score</h3>
              <div className="flex items-end gap-3 mb-4">
                <span className="text-5xl font-bold text-slate-900">{user.rating}</span>
                <span className="text-slate-400 mb-2 text-lg font-medium">/ 5.0</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 mb-6 overflow-hidden">
                <div className="bg-yellow-400 h-3 rounded-full" style={{ width: `${(user.rating / 5) * 100}%` }}></div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">Based on <span className="font-bold text-slate-900">{user.reviews} successful collaborations</span>. You are in the top 10% of developers!</p>
           </div>

           <div className="edu-card p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
             <h3 className="text-xl font-bold text-amber-900 mb-2">Go Premium 🚀</h3>
             <p className="text-amber-800/80 text-sm mb-6 leading-relaxed font-medium">Get unlimited AI matches, priority listings, and advanced analytics.</p>
             <button 
               onClick={() => setShowPremiumModal(true)}
               className="w-full py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors shadow-md shadow-amber-200"
             >
               Upgrade Membership
             </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderMarket = () => (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Community Marketplace</h2>
            <p className="text-slate-500 mt-2 text-lg">Discover professionals looking to trade skills right now.</p>
          </div>
          
          {/* Main Controls */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-grow sm:flex-grow-0">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search skills, names..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="edu-input pl-10 w-full sm:w-72"
              />
            </div>
            <div className="flex bg-white rounded-xl border border-slate-200 p-1.5 shadow-sm">
              <button 
                  onClick={() => setMarketFilter('all')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${marketFilter === 'all' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                All
              </button>
              <button 
                  onClick={() => setMarketFilter('offers')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${marketFilter === 'offers' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                  title="Show people offering what you need"
              >
                For Me
              </button>
              <button 
                  onClick={() => setMarketFilter('requests')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${marketFilter === 'requests' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                  title="Show people who need what you offer"
              >
                My Leads
              </button>
            </div>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
           <div className="flex items-center gap-2 text-slate-500 mr-2 font-bold text-sm uppercase tracking-wide">
             <Filter size={16} />
             <span>Filters:</span>
           </div>
           
           <select 
             value={selectedCategory} 
             onChange={(e) => setSelectedCategory(e.target.value as SkillCategory | 'All')}
             className="px-4 py-2 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-500 outline-none hover:border-indigo-300 transition-colors cursor-pointer"
           >
             <option value="All">All Categories</option>
             {Object.values(SkillCategory).map(c => (
               <option key={c} value={c}>{c}</option>
             ))}
           </select>

           <select 
             value={selectedLevel} 
             onChange={(e) => setSelectedLevel(e.target.value as any)}
             className="px-4 py-2 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-500 outline-none hover:border-indigo-300 transition-colors cursor-pointer"
           >
             <option value="All">All Levels</option>
             <option value="Beginner">Beginner</option>
             <option value="Intermediate">Intermediate</option>
             <option value="Expert">Expert</option>
           </select>

           {(selectedCategory !== 'All' || selectedLevel !== 'All' || searchTerm !== '' || marketFilter !== 'all') && (
             <button 
               onClick={() => {
                 setSelectedCategory('All');
                 setSelectedLevel('All');
                 setSearchTerm('');
                 setMarketFilter('all');
               }}
               className="ml-auto text-xs font-bold text-red-500 hover:text-red-700 px-3 py-1.5 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
             >
               Clear filters
             </button>
           )}
        </div>
      </div>

        {/* Featured Professionals Section (Premium) */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Crown className="text-amber-500 fill-current" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Featured Professionals</h3>
            {!isPremium && <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Premium</span>}
          </div>

          {!isPremium ? (
            <div className="relative overflow-hidden rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50/50 to-white p-8">
              {/* Blurred Content Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-30 blur-sm select-none pointer-events-none" aria-hidden="true">
                {COMMUNITY_USERS.slice(0, 3).map((u) => (
                  <div key={u.id} className="bg-white p-6 rounded-2xl border border-amber-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 bg-slate-200 rounded-full"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-24 bg-slate-200 rounded"></div>
                        <div className="h-3 w-16 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-full bg-slate-200 rounded"></div>
                      <div className="h-3 w-2/3 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Locked Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] z-10 p-6 text-center">
                <div className="bg-white p-4 rounded-full shadow-lg mb-4 text-amber-500">
                  <Lock size={32} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Unlock Top Talent</h4>
                <p className="text-slate-600 max-w-md mb-6 font-medium">
                  Upgrade to Premium to see highly-rated professionals, get priority matching, and unlimited connection requests.
                </p>
                <button 
                  onClick={() => setShowPremiumModal(true)}
                  className="bg-amber-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-amber-200 hover:bg-amber-600 hover:shadow-amber-300 hover:-translate-y-1 transition-all flex items-center gap-2"
                >
                  <Crown size={18} className="fill-current" />
                  Unlock Premium Features
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              {COMMUNITY_USERS.filter(u => u.rating >= 4.9).slice(0, 3).map((u) => (
                <div key={u.id} className="relative bg-gradient-to-b from-amber-50 to-white p-6 rounded-2xl border border-amber-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all hover-lift cursor-pointer group" onClick={() => setSelectedUser(u)}>
                  <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-wider flex items-center gap-1">
                    <Crown size={10} className="fill-current" /> Featured
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <img src={u.avatar} alt={u.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-sm" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{u.name}</h4>
                      <p className="text-amber-600 text-xs font-bold uppercase tracking-wide">{u.title}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-4 text-amber-500 font-bold text-sm">
                    <Sparkles size={14} className="fill-current" />
                    <span>{u.rating} Rating</span>
                    <span className="text-slate-300 mx-1">•</span>
                    <span className="text-slate-500 font-medium">{u.reviews} Reviews</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {u.skillsOffered.slice(0, 2).map(skill => (
                      <span key={skill.id} className="text-xs bg-white text-slate-600 px-2 py-1 rounded-lg border border-amber-100 font-medium">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      {filteredCommunity.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 border-dashed hover:border-indigo-200 transition-colors">
             <div className="mx-auto h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 group-hover:scale-110 transition-transform">
                 <Search size={40} strokeWidth={1.5} />
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-2">No results found</h3>
             <p className="text-slate-500 max-w-md mx-auto text-lg">We couldn't find any matches for your current filters. Try adjusting your search terms or clearing filters.</p>
             <button 
               onClick={() => {
                 setSelectedCategory('All');
                 setSelectedLevel('All');
                 setSearchTerm('');
                 setMarketFilter('all');
               }}
               className="mt-8 px-6 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-100 transition-colors"
             >
               Clear All Filters
             </button>
          </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunity.map((communityUser) => (
            <div key={communityUser.id} className="edu-card p-6 flex flex-col h-full group cursor-pointer hover:border-indigo-200" onClick={() => setSelectedUser(communityUser)}>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={communityUser.avatar} alt={communityUser.name} className="w-14 h-14 rounded-full object-cover ring-4 ring-slate-50 group-hover:ring-indigo-50 transition-all" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">{communityUser.name}</h3>
                    <div className="flex items-center text-xs text-slate-500 gap-1 font-medium">
                      <MapPin size={12} /> {communityUser.location}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full uppercase tracking-wider">Pro</span>
                </div>
              </div>
              
              <p className="text-sm text-slate-600 mb-6 line-clamp-2 leading-relaxed">{communityUser.bio}</p>
              
              <div className="mt-auto space-y-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wide flex items-center gap-1 mb-2">
                    <Briefcase size={12} /> Offers
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {communityUser.skillsOffered.slice(0, 2).map(skill => (
                      <span key={skill.id} className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-lg font-semibold border border-green-100">
                        {skill.name}
                      </span>
                    ))}
                    {communityUser.skillsOffered.length > 2 && <span className="text-xs text-slate-400 font-medium px-2 py-1">+{communityUser.skillsOffered.length - 2}</span>}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wide flex items-center gap-1 mb-2">
                    <Tag size={12} /> Needs
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {communityUser.skillsWanted.slice(0, 2).map((skill, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg font-semibold border border-blue-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <button className="mt-6 w-full py-3 bg-slate-50 text-slate-700 rounded-xl text-sm font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-100 group-hover:border-indigo-100">
                View Profile
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderMatches = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="text-center space-y-4 bg-indigo-50 rounded-3xl p-10 border border-indigo-100">
        <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center shadow-sm text-indigo-600 mb-4">
           <Sparkles size={32} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">AI-Powered Skill Swaps</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Gemini analyzes your profile against the community to find the perfect "Double Coincidence of Wants"—where you have exactly what they need, and they have exactly what you need.
        </p>
      </div>

      {loadingMatches ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-indigo-600 mb-6"></div>
          <p className="text-slate-500 font-bold text-lg">Analyzing community skills...</p>
        </div>
      ) : matches.length > 0 ? (
        <div className="grid gap-8">
          {matches.map((match, idx) => {
             const partner = COMMUNITY_USERS.find(u => u.id === match.partnerId);
             if (!partner) return null;
             return <MatchCard key={idx} match={match} partner={partner} currentUser={user} />;
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="mx-auto h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
             <Clock size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-900">No perfect matches yet</h3>
          <p className="text-slate-500 mt-2">Try adding more skills to your "Wanted" list to increase your chances.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans relative">
      <Navigation currentView={view} setView={setView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 sm:pb-8">
        {view === 'dashboard' && renderDashboard()}
        {view === 'market' && renderMarket()}
        {view === 'matches' && renderMatches()}
        {view === 'notifications' && <NotificationsView />}
        {view === 'messages' && <MessagesView />}
      </main>

      {/* Modal Render */}
      {selectedUser && (
        <UserProfileModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
      
      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
        onUpgrade={() => {
          setIsPremium(true);
          setShowPremiumModal(false);
        }} 
      />
    </div>
  );
};

export default App;
