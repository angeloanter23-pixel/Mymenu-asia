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
    <div className="space-y-4">
      <div className="flex items-center justify-between px-4">
        <h3 className="text-[13px] font-semibold text-slate-500 uppercase tracking-tight">Community Reviews</h3>
        <span className="text-[13px] text-slate-400">{feedback.length}</span>
      </div>

      {feedback.length === 0 ? (
        <div className="mx-4 p-8 text-center bg-[#F2F2F7] rounded-2xl border border-slate-100">
          <p className="text-slate-400 text-[15px] font-medium">No reviews yet.</p>
        </div>
      ) : (
        <div className="bg-white md:rounded-[2rem] overflow-hidden border-y md:border border-slate-100 shadow-sm">
          {feedback.map((f, idx) => {
            const scores = Object.values(f.scores) as number[];
            const avgScore = scores.length > 0
              ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)
              : '0.0';
            const isOwner = f.id === currentCustomerId;
            
            return (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={f.id} 
                className={`relative p-5 transition-colors active:bg-slate-50 ${idx !== feedback.length - 1 ? 'border-b border-slate-100' : ''}`}
              >
                <div className="flex items-start gap-4">
                  {/* Apple Style Avatar */}
                  <div className="w-10 h-10 rounded-full bg-[#E5E5EA] flex items-center justify-center text-[#8E8E93] font-semibold text-sm shrink-0">
                    {getInitials(f.name || 'A')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <div className="truncate pr-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[17px] text-slate-900 tracking-tight truncate">{f.name || 'Anonymous'}</span>
                          {isOwner && (
                            <span className="px-1.5 py-0.5 bg-[#007AFF] text-white text-[9px] font-bold uppercase rounded-md">You</span>
                          )}
                        </div>
                        <p className="text-[13px] text-slate-400 font-medium">{f.date || 'Recent'}</p>
                      </div>
                      
                      <div className="flex items-center gap-0.5">
                        <span className="text-[15px] font-bold text-slate-900">{avgScore}</span>
                        <span className="text-[#FF9500] text-[12px]">★</span>
                      </div>
                    </div>

                    <p className="text-slate-700 text-[15px] leading-snug font-normal mb-3">
                      {f.note}
                    </p>

                    {isOwner && (
                      <div className="flex items-center gap-6 pt-1">
                        <button 
                          onClick={() => onEdit(f)} 
                          className="text-[13px] font-medium text-[#007AFF] hover:opacity-70 transition-opacity flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-pencil text-[10px]"></i>
                          Edit
                        </button>
                        <button 
                          onClick={() => onDelete(f.id)} 
                          className="text-[13px] font-medium text-[#FF3B30] hover:opacity-70 transition-opacity flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-trash text-[10px]"></i>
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
