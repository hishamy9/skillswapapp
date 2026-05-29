import React from 'react';
import { UserProfile } from '../types';
import { X, MapPin, Star, Briefcase, Search, MessageSquare } from 'lucide-react';

interface UserProfileModalProps {
  user: UserProfile;
  onClose: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full animate-fadeIn border border-slate-100">
          <div className="absolute top-4 right-4 z-10">
            <button onClick={onClose} className="bg-white/90 backdrop-blur-sm rounded-full p-2 text-slate-400 hover:text-slate-600 focus:outline-none shadow-sm transition-colors hover:bg-white">
              <X size={20} />
            </button>
          </div>
          
          <div className="bg-gradient-to-r from-indigo-500 to-blue-500 h-32 w-full relative overflow-hidden">
             <div className="absolute inset-0 bg-white opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          </div>
          
          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-12 mb-6">
               <img className="h-24 w-24 rounded-2xl ring-4 ring-white bg-white object-cover shadow-md" src={user.avatar} alt={user.name} />
               <div className="mb-1 flex flex-col items-end">
                  <div className="flex items-center bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                    <Star className="text-yellow-400 fill-current w-4 h-4 mr-1.5" />
                    <span className="font-bold text-slate-900 text-sm">{user.rating}</span>
                    <span className="text-slate-400 text-xs ml-1 font-medium">({user.reviews})</span>
                  </div>
               </div>
            </div>

            <div className="mb-8">
              <h3 className="text-3xl font-bold text-slate-900 mb-1">{user.name}</h3>
              <p className="text-indigo-600 font-bold tracking-wide text-sm uppercase bg-indigo-50 inline-block px-2 py-1 rounded-lg">{user.title}</p>
              <div className="flex items-center text-slate-500 text-sm mt-3 font-medium">
                <MapPin size={16} className="mr-1 text-slate-400" />
                {user.location}
              </div>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed mb-8 border-l-4 border-indigo-100 pl-4 py-1">
              {user.bio}
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Briefcase size={14} /> Skills Offered
                </h4>
                <div className="flex flex-wrap gap-2">
                  {user.skillsOffered.map((skill) => (
                    <span key={skill.id} className="px-3 py-1.5 bg-green-50 text-green-700 border border-green-100 rounded-xl text-xs font-bold hover:bg-green-100 transition-colors">
                      {skill.name} <span className="text-green-300 mx-1">•</span> {skill.level}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Search size={14} /> Seeking
                </h4>
                <div className="flex flex-wrap gap-2">
                  {user.skillsWanted.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-xs font-bold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <button className="flex-1 edu-btn-primary py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
                 <MessageSquare size={18} />
                 Propose Trade
               </button>
               <button onClick={onClose} className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
                 Close
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
