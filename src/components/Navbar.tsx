import React from 'react';
import { Coins, Landmark, Trophy, Gamepad2, LayoutDashboard, Sparkles, User, ShieldCheck, Award } from 'lucide-react';
import { UserProfile, BankDetails } from '../types';
import { LanguageSelector } from './LanguageSelector';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
  bank: BankDetails | null;
  onOpenCoach: () => void;
  onOpenAccount: () => void;
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  bank,
  onOpenCoach,
  onOpenAccount,
  selectedCountry,
  onSelectCountry,
  onLogout,
}) => {
  const usdValue = (user.coins / 100).toFixed(2);
  const threshold = 50.00; // $50 minimum payout threshold

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
              <img src="/src/assets/images/coinstream_logo_1796102378457.jpg" alt="CoinStream Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-black bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400 bg-clip-text text-transparent">
                CoinStream
              </h1>
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-medium text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/50">
                  {user.role === 'admin' ? '🛡️ Ex Site Quality Manager' : '🌍 Global 195 Countries'}
                </span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-800/60 p-1.5 rounded-2xl border border-slate-700/50">
            {user.role === 'admin' ? (
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'admin'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Ex Site Quality Manager</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('arcade')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'arcade'
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Arcade Games</span>
                </button>

                <button
                  onClick={() => setActiveTab('bank')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'bank'
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Landmark className="w-4 h-4" />
                  <span>Bank & Payouts</span>
                </button>
              </>
            )}

            <button
              onClick={() => setActiveTab('awards')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'awards'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Annual Awards</span>
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'leaderboard'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Rankings</span>
            </button>
          </nav>

          {/* Right Action Widgets */}
          <div className="flex items-center space-x-3">
            
            {/* 195 Country Translation Selector */}
            <div className="hidden xl:block">
              <LanguageSelector selectedCountry={selectedCountry} onSelectCountry={onSelectCountry} />
            </div>

            {/* Coin & USD Balance Pill */}
            {user.role !== 'admin' && (
              <div className="bg-slate-800/90 border border-slate-700 px-4 py-2 rounded-2xl hidden sm:flex items-center space-x-3 shadow-inner">
                <div className="flex items-center space-x-1.5">
                  <Coins className="w-5 h-5 text-amber-400" />
                  <span className="font-extrabold text-amber-300 text-base">{user.coins.toLocaleString()}</span>
                </div>
                <div className="h-4 w-px bg-slate-700"></div>
                <div className="text-right">
                  <span className="text-xs text-emerald-400 font-bold block">${usdValue}</span>
                  <span className="text-[10px] text-slate-400 block leading-none">USD Value</span>
                </div>
              </div>
            )}

            {/* AI Advisor Button */}
            {user.role !== 'admin' && (
              <button
                onClick={onOpenCoach}
                className="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/20 transition-all border border-purple-400/30"
                title="AI Earnings Coach"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
                <span>AI Coach</span>
              </button>
            )}

            {/* Account Profile / Admin Button */}
            <button
              onClick={onOpenAccount}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all"
              title="Account Profile & Profile Settings"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-950 text-sm ${
                user.role === 'admin' ? 'bg-purple-500 text-white' : 'bg-gradient-to-tr from-amber-500 to-emerald-500'
              }`}>
                {user.role === 'admin' ? <ShieldCheck className="w-5 h-5 text-white" /> : (user.name ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />)}
              </div>
              <span className="text-xs font-bold text-white hidden sm:inline-block truncate max-w-[140px]">
                {user.role === 'admin' ? 'Ex Quality Manager' : user.name || 'Consumer'}
              </span>
            </button>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="text-xs text-slate-400 hover:text-rose-400 px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all"
              title="Logout"
            >
              Logout
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="lg:hidden flex items-center justify-around bg-slate-900 border-t border-slate-800 py-2.5 px-2">
        {user.role === 'admin' ? (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center space-y-1 text-xs font-medium ${
              activeTab === 'admin' ? 'text-purple-400' : 'text-slate-400'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Admin</span>
          </button>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center space-y-1 text-xs font-medium ${
                activeTab === 'dashboard' ? 'text-amber-400' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('arcade')}
              className={`flex flex-col items-center space-y-1 text-xs font-medium ${
                activeTab === 'arcade' ? 'text-amber-400' : 'text-slate-400'
              }`}
            >
              <Gamepad2 className="w-5 h-5" />
              <span>Arcade</span>
            </button>
            <button
              onClick={() => setActiveTab('bank')}
              className={`flex flex-col items-center space-y-1 text-xs font-medium ${
                activeTab === 'bank' ? 'text-amber-400' : 'text-slate-400'
              }`}
            >
              <Landmark className="w-5 h-5" />
              <span>Bank</span>
            </button>
          </>
        )}
        <button
          onClick={() => setActiveTab('awards')}
          className={`flex flex-col items-center space-y-1 text-xs font-medium ${
            activeTab === 'awards' ? 'text-amber-400' : 'text-slate-400'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>Awards</span>
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center space-y-1 text-xs font-medium ${
            activeTab === 'leaderboard' ? 'text-amber-400' : 'text-slate-400'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span>Rankings</span>
        </button>
      </div>

    </header>
  );
};
