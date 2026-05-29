import React from 'react';
import { MessageSquare, Search, MoreVertical, Phone, Video } from 'lucide-react';

export const MessagesView: React.FC = () => {
  const conversations = [
    {
      id: 1,
      user: 'Sarah Chen',
      avatar: 'https://picsum.photos/seed/sarah/200/200',
      lastMessage: 'That sounds great! When are you free to meet?',
      time: '10:30 AM',
      unread: 2,
      online: true,
    },
    {
      id: 2,
      user: 'Mike Ross',
      avatar: 'https://picsum.photos/seed/mike/200/200',
      lastMessage: 'I can help you with the backend logic.',
      time: 'Yesterday',
      unread: 0,
      online: false,
    },
    {
      id: 3,
      user: 'Jessica Pearson',
      avatar: 'https://picsum.photos/seed/jessica/200/200',
      lastMessage: 'Thanks for the feedback on my portfolio!',
      time: '2 days ago',
      unread: 0,
      online: true,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] edu-card overflow-hidden flex animate-fadeIn">
      {/* Sidebar */}
      <div className="w-80 border-r border-slate-100 flex flex-col bg-white">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MessageSquare className="text-indigo-600" /> Messages
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <div key={chat.id} className="p-4 hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-50 last:border-0">
              <div className="flex gap-3">
                <div className="relative">
                  <img src={chat.avatar} alt={chat.user} className="w-12 h-12 rounded-full object-cover" />
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-900 truncate">{chat.user}</h3>
                    <span className="text-xs text-slate-400 font-medium">{chat.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="flex flex-col justify-center">
                    <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                      {chat.unread}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50/50">
        <div className="p-6 bg-white border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="https://picsum.photos/seed/sarah/200/200" alt="Sarah Chen" className="w-10 h-10 rounded-full object-cover" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Sarah Chen</h3>
              <p className="text-xs text-green-600 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <Phone size={20} />
            </button>
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <Video size={20} />
            </button>
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          <div className="flex justify-center">
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Today</span>
          </div>
          
          <div className="flex gap-3">
            <img src="https://picsum.photos/seed/sarah/200/200" alt="Sarah" className="w-8 h-8 rounded-full object-cover mt-1" />
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-md">
              <p className="text-slate-700 text-sm leading-relaxed">Hi! I saw your profile and I'm really interested in your React skills. I can offer Python mentoring in exchange.</p>
              <span className="text-[10px] text-slate-400 font-bold mt-2 block">10:28 AM</span>
            </div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <img src="https://picsum.photos/200/200" alt="Me" className="w-8 h-8 rounded-full object-cover mt-1" />
            <div className="bg-indigo-600 p-4 rounded-2xl rounded-tr-none shadow-md max-w-md">
              <p className="text-white text-sm leading-relaxed">Hey Sarah! That sounds perfect. I've been looking to get into Python for data analysis. What's your availability like?</p>
              <span className="text-[10px] text-indigo-200 font-bold mt-2 block text-right">10:29 AM</span>
            </div>
          </div>

          <div className="flex gap-3">
            <img src="https://picsum.photos/seed/sarah/200/200" alt="Sarah" className="w-8 h-8 rounded-full object-cover mt-1" />
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-md">
              <p className="text-slate-700 text-sm leading-relaxed">That sounds great! When are you free to meet?</p>
              <span className="text-[10px] text-slate-400 font-bold mt-2 block">10:30 AM</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Type a message..." 
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <button className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-md">
              <MessageSquare size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
