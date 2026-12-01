import React, { useState } from 'react';
import { Coins, Landmark, Trophy, Gamepad2, ArrowUpRight, Flame, Gift, ShieldCheck, CheckCircle2, ChevronRight, Sparkles, AlertCircle } from 'lucide-react';
import { UserProfile, BankDetails, Transaction, PayoutRequest } from '../types';

interface DashboardProps {
  user: UserProfile;
  bank: BankDetails | null;
  transactions: Transaction[];
  payouts: PayoutRequest[];
  setActiveTab: (tab: string) => void;
  onClaimStreak: () => void;
  onOpenAccount: () => void;
  onOpenCoach: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  bank,
  transactions,
  payouts,
  setActiveTab,
  onClaimStreak,
  onOpenAccount,
  onOpenCoach,
}) => {
  const [streakClaimed, setStreakClaimed] = useState(false);

  const usdValue = Number((user.coins / 100).toFixed(2));
  const threshold = 50.00; // $50 minimum payout threshold
  const progressPercent = Math.min(100, (usdValue / threshold) * 100);
  const remainingUsd = Math.max(0, threshold - usdValue);

  const handleClaim = () => {
    onClaimStreak();
    setStreakClaimed(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Welcome Banner & Account Verification Warning if not verified */}
      {!bank?.isVerified && (
        <div className="bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-emerald-500/15 border border-amber-500/30 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/40">
              <AlertCircle className="w-6 h-6 text-amber-400 animate-bounce" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Link Your Bank Account to Enable Real Payouts</h2>
              <p className="text-slate-300 text-sm mt-1">
                You've earned <span className="text-amber-400 font-bold">{user.coins.toLocaleString()} coins (${usdValue})</span>! Link your bank account or payout destination to claim direct wire/ACH transfers when you reach the $50 threshold.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenAccount}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 transition-all shrink-0 flex items-center space-x-2"
          >
            <Landmark className="w-4 h-4" />
            <span>Link Bank Account Now</span>
          </button>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Coin Balance Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-400">Available Coin Balance</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
              <Coins className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-400">{user.coins.toLocaleString()}</div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">USD Equiv:</span>
            <span className="text-emerald-400 font-bold">${usdValue.toFixed(2)}</span>
          </div>
        </div>

        {/* Payout Threshold Progress Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-400">Bank Payout Threshold ($50)</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
              <Landmark className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{progressPercent.toFixed(1)}%</div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 mt-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-amber-400 h-2.5 rounded-full transition-all duration-1000"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="mt-2 text-xs text-slate-400 flex justify-between">
            <span>{remainingUsd > 0 ? `$${remainingUsd.toFixed(2)} remaining` : 'Threshold Reached!'}</span>
            <button onClick={() => setActiveTab('bank')} className="text-amber-400 hover:underline font-semibold flex items-center">
              Payouts <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Games Played Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-400">Casual Games Played</span>
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
              <Gamepad2 className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div className="text-3xl font-black text-white">{user.gamesPlayed}</div>
          <div className="mt-2 text-xs text-slate-400 flex justify-between">
            <span>Play to earn coins</span>
            <button onClick={() => setActiveTab('arcade')} className="text-blue-400 hover:underline font-semibold flex items-center">
              Play Now <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Login Streak Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-400">Daily Login Streak</span>
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <Flame className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <div className="text-3xl font-black text-white">{user.loginStreak} Days</div>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">+250 coins daily bonus</span>
            <button
              onClick={handleClaim}
              disabled={streakClaimed}
              className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                streakClaimed
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white shadow-md'
              }`}
            >
              {streakClaimed ? 'Claimed Today' : 'Claim Bonus'}
            </button>
          </div>
        </div>

      </div>

      {/* Main Content Split: Quick Arcade Launcher & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Play & Earn Arcade Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-extrabold text-white">Top Earning Games & Quests</h3>
              <p className="text-slate-400 text-sm">Play casual games to instantly generate real coins for your bank payout.</p>
            </div>
            <button
              onClick={() => setActiveTab('arcade')}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20"
            >
              <span>View All Arcade</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Game Card 1 */}
            <div
              onClick={() => setActiveTab('arcade')}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 cursor-pointer transition-all hover:shadow-xl hover:shadow-amber-500/10 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1 rounded-bl-2xl border-l border-b border-amber-500/30">
                Win up to 1,000 Coins
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center mb-4 border border-amber-500/30 group-hover:scale-110 transition-transform">
                <Gift className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">Fortune Spin & Win</h4>
              <p className="text-slate-400 text-xs mt-1">Spin the daily lucky wheel to instantly win high-value coin rewards.</p>
              <div className="mt-4 flex items-center text-xs font-bold text-amber-400">
                <span>Play Now</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>

            {/* Game Card 2 */}
            <div
              onClick={() => setActiveTab('arcade')}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 hover:border-emerald-500/50 rounded-3xl p-6 cursor-pointer transition-all hover:shadow-xl hover:shadow-emerald-500/10 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-bl-2xl border-l border-b border-emerald-500/30">
                Win 500 Coins
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-emerald-400" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">AI Daily Trivia Challenge</h4>
              <p className="text-slate-400 text-xs mt-1">Answer smart AI-generated trivia correctly to claim high rewards.</p>
              <div className="mt-4 flex items-center text-xs font-bold text-emerald-400">
                <span>Play Now</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>

            {/* Game Card 3 */}
            <div
              onClick={() => setActiveTab('arcade')}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 cursor-pointer transition-all hover:shadow-xl hover:shadow-blue-500/10 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-bl-2xl border-l border-b border-blue-500/30">
                Win 250 Coins
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-4 border border-blue-500/30 group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">Memory Match Pairs</h4>
              <p className="text-slate-400 text-xs mt-1">Test your memory by matching card pairs within the time limit.</p>
              <div className="mt-4 flex items-center text-xs font-bold text-blue-400">
                <span>Play Now</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>

            {/* Game Card 4 */}
            <div
              onClick={() => setActiveTab('arcade')}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 hover:border-purple-500/50 rounded-3xl p-6 cursor-pointer transition-all hover:shadow-xl hover:shadow-purple-500/10 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-purple-500/20 text-purple-400 text-xs font-bold px-3 py-1 rounded-bl-2xl border-l border-b border-purple-500/30">
                Idle Mining
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4 border border-purple-500/30 group-hover:scale-110 transition-transform">
                <Coins className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">Crypto Tapper & Miner</h4>
              <p className="text-slate-400 text-xs mt-1">Tap to mine coins and buy auto-miners for passive coin generation.</p>
              <div className="mt-4 flex items-center text-xs font-bold text-purple-400">
                <span>Play Now</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>

          </div>
        </div>

        {/* Right Col: Bank & Activity Feed */}
        <div className="space-y-6">
          
          {/* Bank Summary Widget */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-white flex items-center">
                <Landmark className="w-5 h-5 text-emerald-400 mr-2" />
                <span>Bank Account</span>
              </h4>
              <button onClick={onOpenAccount} className="text-xs text-amber-400 font-semibold hover:underline">
                {bank ? 'Manage' : 'Link'}
              </button>
            </div>

            {bank?.isVerified ? (
              <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-1 text-emerald-400" /> Verified Payout Destination
                  </span>
                  <span className="text-[10px] bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded-full font-bold">Active</span>
                </div>
                <div className="text-sm font-bold text-white">{bank.bankName}</div>
                <div className="text-xs text-slate-400">Account: •••• {bank.accountNumber.slice(-4)}</div>
                <div className="text-xs text-slate-400">Holder: {bank.accountHolder}</div>
              </div>
            ) : (
              <div className="bg-amber-950/40 border border-amber-800/60 rounded-2xl p-4 text-center space-y-3">
                <p className="text-xs text-amber-200">No verified bank account linked yet. Required for direct wire / ACH payouts.</p>
                <button
                  onClick={onOpenAccount}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all"
                >
                  Link Bank Account
                </button>
              </div>
            )}
          </div>

          {/* Recent Activity Ledger */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-white">Recent Earnings</h4>
              <span className="text-xs text-slate-400">{transactions.length} events</span>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No earnings yet. Play casual games to start earning coins!
                </div>
              ) : (
                transactions.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between bg-slate-800/60 p-3 rounded-2xl border border-slate-700/50">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        tx.type === 'earn' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        tx.type === 'bonus' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                        tx.type === 'payout' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                        {tx.type === 'earn' ? '🪙' : tx.type === 'bonus' ? '🎁' : tx.type === 'payout' ? '🏦' : '👥'}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{tx.description}</div>
                        <div className="text-[10px] text-slate-400">{tx.timestamp}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-black ${tx.type === 'payout' ? 'text-rose-400' : 'text-amber-400'}`}>
                        {tx.type === 'payout' ? '-' : '+'}{tx.amountCoins.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
