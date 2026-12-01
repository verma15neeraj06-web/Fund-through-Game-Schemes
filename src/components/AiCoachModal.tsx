import React, { useState, useEffect } from 'react';
import { Sparkles, X, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types';

interface AiCoachModalProps {
  user: UserProfile;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

export const AiCoachModal: React.FC<AiCoachModalProps> = ({ user, onClose, setActiveTab }) => {
  const [tips, setTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTips();
  }, []);

  const fetchTips = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userStats: user }),
      });
      if (!res.ok) {
        throw new Error('Failed to fetch from coach API');
      }
      const data = await res.json();
      if (data.tips && Array.isArray(data.tips) && data.tips.length > 0) {
        setTips(data.tips);
      } else {
        setTips([
          'Play the AI Daily Trivia challenge daily for quick 500 coin bonuses.',
          'Invite friends using your unique referral link to earn 1,000 coins per friend.',
          'Keep your login streak active every day to claim bonus rewards.',
          'Reach the $50 payout threshold to unlock direct bank transfers.',
        ]);
      }
    } catch (e) {
      console.error('Coach fallback:', e);
      setTips([
        'Play high-yield arcade games like Fortune Spin and AI Trivia to reach your $50 bank payout threshold faster.',
        'Link your verified bank account in the Bank & Payouts tab to enable direct ACH / wire transfers.',
        'Maintain your daily login streak to claim bonus coins every single day.',
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
            <Sparkles className="w-6 h-6 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">AI Earnings Advisor</h3>
            <p className="text-xs text-purple-300">Personalized strategy powered by Gemini AI</p>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
            <p className="text-xs text-slate-300 font-medium">Analyzing your gameplay & earnings stats...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-amber-400 flex items-center">
                <Lightbulb className="w-4 h-4 mr-1.5" /> Recommended Strategies to Reach $50 Threshold
              </div>
              {tips.map((tip, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                onClose();
                setActiveTab('arcade');
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-extrabold text-sm shadow-lg shadow-purple-600/25 transition-all flex items-center justify-center space-x-2"
            >
              <span>Play Arcade Games Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
