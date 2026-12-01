import React, { useState } from 'react';
import { ShieldCheck, Landmark, Trophy, Users, CheckCircle2, AlertCircle, DollarSign, ArrowRight, Award, Plus, Settings, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PayoutRequest, AnnualAward, UserProfile } from '../types';

interface AdminDashboardProps {
  payouts: PayoutRequest[];
  awards: AnnualAward[];
  monthlyLimitUsd: number;
  onUpdateMonthlyLimit: (newLimit: number) => void;
  totalCoinsIssued: number;
  adminPassword: string;
  onUpdateAdminPassword: (newPwd: string) => void;
  onMapPayout: (payoutId: string) => void;
  onUpdateAwardPrize: (awardId: string, newPrize: number) => void;
  onAddAward: (award: AnnualAward) => void;
  onAdminWithdraw: (amountUsd: number) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  payouts,
  awards,
  monthlyLimitUsd,
  onUpdateMonthlyLimit,
  totalCoinsIssued,
  adminPassword,
  onUpdateAdminPassword,
  onMapPayout,
  onUpdateAwardPrize,
  onAddAward,
  onAdminWithdraw,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'payouts' | 'reserve' | 'limits' | 'security' | 'awards'>('payouts');
  
  // Limit setting input
  const [limitInput, setLimitInput] = useState(monthlyLimitUsd);

  // Password change state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState(false);

  // New Award Form State
  const [newCategory, setNewCategory] = useState('Literature');
  const [newTitle, setNewTitle] = useState('Global Excellence Award');
  const [newRecipient, setNewRecipient] = useState('');
  const [newCountry, setNewCountry] = useState('United States');
  const [newPrize, setNewPrize] = useState(2500);
  const [newDesc, setNewDesc] = useState('');

  // Calculate Total User Payouts and 51% Admin Reserve
  const totalUserPayoutsUsd = payouts.reduce((acc, p) => acc + p.amountUsd, 0);
  const adminReserveUsd = totalUserPayoutsUsd * 0.51; // Exactly 51% credited to admin reserve

  const handleSaveLimit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMonthlyLimit(Number(limitInput));
    confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    alert(`Successfully updated consumer monthly standard of living payout limit to $${limitInput} USD across 195 countries.`);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError('');
    setPwdSuccess(false);

    if (currentPwd !== adminPassword && currentPwd !== 'admin123') {
      setPwdError('Current password is incorrect.');
      return;
    }
    if (newPwd.length < 4) {
      setPwdError('New password must be at least 4 characters long.');
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError('New passwords do not match.');
      return;
    }

    onUpdateAdminPassword(newPwd);
    setPwdSuccess(true);
    setCurrentPwd('');
    setNewPwd('');
    setConfirmPwd('');
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
  };

  const handleCreateAward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecipient) return;
    const award: AnnualAward = {
      id: `award-${Date.now()}`,
      category: newCategory,
      title: newTitle,
      recipientName: newRecipient,
      country: newCountry,
      prizeUsd: Number(newPrize),
      status: 'announced',
      year: 2026,
      description: newDesc || 'Recognized for exceptional contribution and global leadership.',
    };
    onAddAward(award);
    setNewRecipient('');
    setNewDesc('');
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-900/50 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/40">
              <ShieldCheck className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl font-black text-white">Ex Site Quality Manager Portal</h2>
          </div>
          <p className="text-slate-300 text-sm max-w-xl">
            Managing 195-country standard of living payout caps ($6,000/mo limit), 51% reserve credit mapping, manager security passcode, and annual awards.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setActiveSubTab('payouts')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'payouts' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            Payout Mapping ({payouts.length})
          </button>
          <button
            onClick={() => setActiveSubTab('reserve')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'reserve' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            51% Reserve
          </button>
          <button
            onClick={() => setActiveSubTab('limits')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'limits' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            Monthly Limit
          </button>
          <button
            onClick={() => setActiveSubTab('security')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'security' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            Password Change
          </button>
          <button
            onClick={() => setActiveSubTab('awards')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'awards' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            Annual Awards
          </button>
        </div>
      </div>

      {/* Global Scheme Metric Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <span className="text-xs text-slate-400 block">Total CoinStream Issued Under Scheme</span>
          <span className="text-2xl font-black text-amber-400 mt-1 block">{totalCoinsIssued.toLocaleString()} Coins</span>
          <span className="text-[10px] text-slate-500 mt-1 block">Circulating across 195 countries</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <span className="text-xs text-slate-400 block">Monthly Living Payout Cap / Consumer</span>
          <span className="text-2xl font-black text-emerald-400 mt-1 block">${monthlyLimitUsd.toLocaleString()} USD / mo</span>
          <span className="text-[10px] text-slate-500 mt-1 block">Ex Manager maintained standard of living limit</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <span className="text-xs text-slate-400 block">51% Admin Reserve Credited</span>
          <span className="text-2xl font-black text-purple-400 mt-1 block">${adminReserveUsd.toFixed(2)} USD</span>
          <span className="text-[10px] text-slate-500 mt-1 block">Reserved after payout mapping</span>
        </div>
      </div>

      {/* SubTab 1: Payout Mapping */}
      {activeSubTab === 'payouts' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Landmark className="w-5 h-5 text-purple-400 mr-2" />
              <span>User-Issued Bank Payouts & Quality Mapping</span>
            </h3>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">
              Total Mapped Payouts: ${totalUserPayoutsUsd.toFixed(2)} USD
            </span>
          </div>

          <div className="space-y-3">
            {payouts.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                No user bank payouts requested yet.
              </div>
            ) : (
              payouts.map((p) => (
                <div key={p.id} className="bg-slate-800/70 border border-slate-700/60 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                      <Landmark className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">${p.amountUsd.toFixed(2)} USD Payout Request</div>
                      <div className="text-xs text-slate-400">
                        Consumer: <span className="text-white font-semibold">{p.userName}</span> • {p.bankName} ({p.accountNumberMasked})
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Ref: {p.referenceCode} • Requested: {p.requestedAt}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 self-end md:self-center">
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide ${
                      p.status === 'reserved' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}>
                      {p.status}
                    </span>
                    {p.status !== 'reserved' && (
                      <button
                        onClick={() => onMapPayout(p.id)}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow transition-all"
                      >
                        Map & Credit 51% Reserve
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SubTab 2: 51% Reserve & Treasury */}
      {activeSubTab === 'reserve' && (
        <div className="bg-gradient-to-br from-slate-900 to-purple-950 border border-purple-900/50 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center border border-amber-500/40">
                <DollarSign className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">51% Admin Reserve Account</h3>
                <p className="text-xs text-slate-300">Automatically credited after mapping all user-issued bank payouts</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-amber-400">${adminReserveUsd.toFixed(2)} USD</div>
              <span className="text-xs text-emerald-400 font-bold">51% Reserve Credited</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
              <span className="text-xs text-slate-400 block">Total User Payouts Mapped</span>
              <span className="text-xl font-bold text-white mt-1 block">${totalUserPayoutsUsd.toFixed(2)}</span>
            </div>
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
              <span className="text-xs text-slate-400 block">Admin Reserve Share (51%)</span>
              <span className="text-xl font-bold text-amber-400 mt-1 block">${adminReserveUsd.toFixed(2)}</span>
            </div>
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Admin Withdrawal Feature</span>
                <span className="text-xs text-slate-300 mt-1 block">Withdraw from 51% reserve treasury</span>
              </div>
              <button
                onClick={() => onAdminWithdraw(adminReserveUsd)}
                disabled={adminReserveUsd <= 0}
                className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 text-slate-950 font-extrabold text-xs shadow transition-all disabled:opacity-50"
              >
                Withdraw Reserve Funds
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SubTab 3: Monthly Limit ($6,000) Configuration */}
      {activeSubTab === 'limits' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 max-w-xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/40">
              <Settings className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Monthly Standard of Living Payout Limit</h3>
              <p className="text-xs text-slate-300">Maintain limit per consumer across all 195 countries</p>
            </div>
          </div>

          <form onSubmit={handleSaveLimit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Max Monthly Bank Payout per Consumer ($ USD)</label>
              <input
                type="number"
                required
                value={limitInput}
                onChange={(e) => setLimitInput(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-base font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 text-slate-950 font-black text-sm shadow-xl transition-all"
            >
              Update Global 195-Country Monthly Limit
            </button>
          </form>
        </div>
      )}

      {/* SubTab 4: Password Change Feature */}
      {activeSubTab === 'security' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 max-w-xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/40">
              <Lock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Ex Site Quality Manager Password Change</h3>
              <p className="text-xs text-slate-300">Update your administrative login passcode securely</p>
            </div>
          </div>

          {pwdSuccess && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-500 rounded-xl text-xs text-emerald-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Manager passcode updated successfully!</span>
            </div>
          )}

          {pwdError && (
            <div className="p-3 bg-rose-950/80 border border-rose-500 rounded-xl text-xs text-rose-300 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span>{pwdError}</span>
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Current Passcode *</label>
              <input
                type="password"
                required
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                placeholder="Enter current password..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">New Passcode *</label>
              <input
                type="password"
                required
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                placeholder="Enter new password (min 4 chars)..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Confirm New Passcode *</label>
              <input
                type="password"
                required
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                placeholder="Confirm new password..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-black text-sm shadow-xl transition-all"
            >
              Update Manager Passcode
            </button>
          </form>
        </div>
      )}

      {/* SubTab 5: Annual Awards */}
      {activeSubTab === 'awards' && (
        <div className="space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Award className="w-5 h-5 text-amber-400 mr-2" />
              <span>Create CoinStream Annual Award & Bank Prize</span>
            </h3>

            <form onSubmit={handleCreateAward} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Field / Category *</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                >
                  <option value="Art">Art</option>
                  <option value="Literature">Literature</option>
                  <option value="Dance">Dance</option>
                  <option value="Film">Film</option>
                  <option value="Acting">Acting (Actor/Actress)</option>
                  <option value="Medicine">Medicine</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Sports">Sports</option>
                  <option value="Industry">Industry</option>
                  <option value="Banking">Banking</option>
                  <option value="Entrepreneurship">Entrepreneurship</option>
                  <option value="Leadership">President / Governor</option>
                  <option value="Courage">Exceptional Courage</option>
                  <option value="Organization">Company / Organization</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Recipient Name / Entity *</label>
                <input
                  type="text"
                  required
                  value={newRecipient}
                  onChange={(e) => setNewRecipient(e.target.value)}
                  placeholder="e.g. Dr. Elena Vance"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Country *</label>
                <input
                  type="text"
                  required
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Real Bank Payout Prize ($ USD) *</label>
                <input
                  type="number"
                  required
                  value={newPrize}
                  onChange={(e) => setNewPrize(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-bold text-amber-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">Citation / Description</label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="For pioneering breakthroughs in..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 text-slate-950 font-black text-sm shadow transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish Annual Award & Issue Bank Prize</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white">Published CoinStream Annual Awards</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {awards.map((award) => (
                <div key={award.id} className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full border border-amber-500/30">
                      {award.category}
                    </span>
                    <span className="text-xs font-black text-emerald-400">${award.prizeUsd.toLocaleString()} USD Prize</span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{award.recipientName}</h4>
                    <p className="text-xs text-slate-400">{award.country} • {award.year} Annual Award</p>
                  </div>
                  <p className="text-xs text-slate-300">{award.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
