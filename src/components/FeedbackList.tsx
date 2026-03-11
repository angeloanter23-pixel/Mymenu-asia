import React from 'react';
import { Feedback } from '../../types';
import { motion } from 'motion/react';

interface FeedbackListProps {
  feedback: Feedback[];
  onEdit: (f: Feedback) => void;
  onDelete: (id: string) => void;
  currentCustomerId: string | null;
}

export const FeedbackList: React.FC<FeedbackListProps> = ({ feedback, onEdit, onDelete, currentCustomerId }) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-bold text-slate-400 tracking-[0.2em] uppercase">Community Voices</h3>
        <span className="text-[10px] font-bold text-slate-300 uppercase">{feedback.length} Reviews</span>
      </div>

      {feedback.length === 0 ? (
        <div className="py-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
          <p className="text-slate-400 font-medium italic">No stories shared yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {feedback.map((f, idx) => {
            const scores = Object.values(f.scores) as number[];
            const avgScore = scores.length > 0
              ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)
              : '0.0';
            const isOwner = f.id === currentCustomerId;
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={f.id} 
                className="group relative p-6 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 font-bold text-sm shrink-0">
                    {getInitials(f.name || 'Anonymous')}
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 tracking-tight">{f.name || 'Anonymous'}</span>
                          {isOwner && (
                            <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-orange-100">You</span>
                          )}
                        </div>
                        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-0.5">{f.date || 'Recent'}</p>
                      </div>
                      
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
                        <span className="text-amber-400 text-[10px]">★</span>
                        <span className="text-[11px] font-black text-slate-900">{avgScore}</span>
                      </div>
                    </div>

                    <div className="relative">
                      <i className="fa-solid fa-quote-left absolute -left-2 -top-2 text-slate-50 text-2xl -z-10"></i>
                      <p className="text-slate-600 text-[15px] leading-relaxed font-medium italic">
                        "{f.note}"
                      </p>
                    </div>

                    {isOwner && (
                      <div className="flex items-center gap-4 pt-2">
                        <button 
                          onClick={() => onEdit(f)} 
                          className="text-[10px] font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-pen-to-square"></i>
                          Edit
                        </button>
                        <button 
                          onClick={() => onDelete(f.id)} 
                          className="text-[10px] font-bold text-rose-300 hover:text-rose-500 uppercase tracking-widest transition-colors flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
