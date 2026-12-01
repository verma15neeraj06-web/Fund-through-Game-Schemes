import React, { useState } from 'react';
import { Trophy, Users, Copy, Check, Sparkles, Coins, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface LeaderboardProps {
  user: UserProfile;
  onCopyReferral: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ user, onCopyReferral }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://coinstream.app/join?ref=${user.referralCode}`);
    setCopied(true);
    onCopyReferral();
    setTimeout(() => setCopied(false), 2000);
  };

  const topUsers = [
    { rank: 1, name: 'Alex Rivera', country: '🇺🇸 US', coins: 48500, usd: '$485.00' },
    { rank: 2, name: 'Sophia Chen', country: '🇨🇦 CA', coins: 39200, usd: '$392.00' },
    { rank: 3, name: 'Liam O\'Connor', country: '🇬🇧 UK', coins: 31000, usd: '$310.00' },
    { rank: 4, name: user.name || 'You', country: `📍 ${user.country}`, coins: user.coins, usd: `$${(user.coins / 100).toFixed(2)}`, isUser: true },
    { rank: 5, name: 'Mateo Silva', country: '🇧🇷 BR', coins: 18400, usd: '$184.00' },
    { rank: 6, name: 'Yuki Tanaka', country: '🇯🇵 JP', coins: 15900, usd: '$159.00' },
  ].sort((a, b) => b.coins - a.coins);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
            <Trophy className="w-6 h-6 text-purple-400" />
          </div>
          <h2 className="text-2xl font-black text-white">Rankings & Referral Program</h2>
        </div>
        <p className="text-slate-300 text-sm max-w-2xl">
          Compete with global gamers on the earnings leaderboard and invite friends to earn an instant 1,000 coins bonus for every referral!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Referral Box */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                <Users className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-white">Invite & Earn 1,000 Coins</h3>
                <p className="text-xs text-slate-400">Per active referred friend</p>
              </div>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-3">
              <div className="text-xs text-slate-300">Your Unique Referral Link</div>
              <div className="flex items-center space-x-2 bg-slate-900 p-2.5 rounded-xl border border-slate-700">
                <input
                  type="text"
                  readOnly
                  value={`https://coinstream.app/join?ref=${user.referralCode}`}
                  className="bg-transparent text-xs text-amber-300 w-full focus:outline-none font-mono truncate"
                />
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shrink-0"
                  title="Copy link"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>Total Friends Referred:</span>
              <span className="text-amber-400 font-bold text-sm">{user.referredCount} Friends</span>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Leaderboard Table */}
        <div className="lg:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center">
                <Award className="w-5 h-5 text-amber-400 mr-2" />
                <span>Global Top Earners</span>
              </h3>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">
                Weekly Prize Pool: $5,000
              </span>
            </div>

            <div className="space-y-3">
              {topUsers.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    item.isUser
                      ? 'bg-amber-500/15 border-amber-500/50 shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/60'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm ${
                      item.rank === 1 ? 'bg-amber-400 text-slate-950 shadow-md' :
                      item.rank === 2 ? 'bg-slate-300 text-slate-950' :
                      item.rank === 3 ? 'bg-amber-700 text-white' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      #{item.rank}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center space-x-2">
                        <span>{item.name}</span>
                        {item.isUser && <span className="text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-black">YOU</span>}
                      </div>
                      <div className="text-xs text-slate-400">{item.country}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-black text-amber-400">{item.coins.toLocaleString()} Coins</div>
                    <div className="text-xs text-emerald-400 font-bold">{item.usd} USD</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
