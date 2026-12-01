import React, { useState } from 'react';
import { Landmark, ShieldCheck, CheckCircle2, Clock, AlertCircle, Coins, ArrowRight, Download, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile, BankDetails, PayoutRequest } from '../types';

interface BankPayoutsProps {
  user: UserProfile;
  bank: BankDetails | null;
  payouts: PayoutRequest[];
  monthlyLimitUsd: number;
  onSaveBank: (bank: BankDetails) => void;
  onRequestPayout: (amountUsd: number) => void;
}

export const BankPayouts: React.FC<BankPayoutsProps> = ({
  user,
  bank,
  payouts,
  monthlyLimitUsd,
  onSaveBank,
  onRequestPayout,
}) => {
  const [holder, setHolder] = useState(bank?.accountHolder || user.name || '');
  const [bankName, setBankName] = useState(bank?.bankName || '');
  const [accountNumber, setAccountNumber] = useState(bank?.accountNumber || '');
  const [routingNumber, setRoutingNumber] = useState(bank?.routingNumber || '');
  const [country, setCountry] = useState(bank?.country || user.country || 'United States');
  const [isEditing, setIsEditing] = useState(!bank?.isVerified);

  const usdValue = Number((user.coins / 100).toFixed(2));
  const threshold = 50.00; // $50 minimum threshold
  const canPayout = usdValue >= threshold && bank?.isVerified && usdValue <= monthlyLimitUsd;

  const handleBankSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holder || !bankName || !accountNumber) {
      alert('Please fill out all required bank details.');
      return;
    }
    const newBank: BankDetails = {
      accountHolder: holder,
      bankName,
      accountNumber,
      routingNumber,
      country,
      isVerified: true,
      linkedDate: new Date().toLocaleDateString(),
    };
    onSaveBank(newBank);
    setIsEditing(false);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  const handleRequestPayoutClick = () => {
    if (!canPayout) return;
    if (usdValue > monthlyLimitUsd) {
      alert(`Payout exceeds the monthly standard of living limit of $${monthlyLimitUsd.toLocaleString()} USD set by the admin.`);
      return;
    }
    onRequestPayout(usdValue);
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <Landmark className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-black text-white">Bank Account & Payouts</h2>
        </div>
        <p className="text-slate-300 text-sm max-w-2xl">
          Link your verified bank account to receive direct ACH / Wire payouts. Monthly standard of living payout limit maintained by admin: <span className="text-amber-400 font-bold">${monthlyLimitUsd.toLocaleString()} USD / month</span> across 195 countries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Bank Account Setup / Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mr-2" />
                <span>Bank Verification</span>
              </h3>
              {bank?.isVerified && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-xs text-amber-400 font-semibold hover:underline"
                >
                  Edit Bank
                </button>
              )}
            </div>

            {bank?.isVerified && !isEditing ? (
              <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-emerald-900 text-emerald-200 px-2.5 py-1 rounded-full flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified Account
                  </span>
                  <span className="text-xs text-slate-400">{bank.country}</span>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Bank Name</div>
                  <div className="text-base font-bold text-white">{bank.bankName}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Account Number</div>
                  <div className="text-sm font-mono text-emerald-400">•••• •••• {bank.accountNumber.slice(-4)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Account Holder</div>
                  <div className="text-sm font-semibold text-white">{bank.accountHolder}</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBankSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Account Holder Name *</label>
                  <input
                    type="text"
                    required
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Bank Name *</label>
                  <input
                    type="text"
                    required
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Account Number / IBAN *</label>
                  <input
                    type="text"
                    required
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Routing / SWIFT Code</label>
                  <input
                    type="text"
                    value={routingNumber}
                    onChange={(e) => setRoutingNumber(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm shadow-lg mt-2"
                >
                  Verify & Link Bank Account
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right 2 Cols: Payout Request & History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Request Bank Payout</h3>
                <p className="text-slate-400 text-xs mt-1">
                  Threshold: <span className="text-white font-bold">$50.00</span> • Monthly Limit: <span className="text-amber-400 font-bold">${monthlyLimitUsd.toLocaleString()}</span>
                </p>
              </div>
              <div className="bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700 text-right">
                <span className="text-xs text-slate-400 block">Available Balance</span>
                <span className="text-lg font-black text-amber-400">${usdValue.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleRequestPayoutClick}
              disabled={!canPayout}
              className={`w-full py-4 rounded-2xl font-black text-base shadow-xl transition-all flex items-center justify-center space-x-2 ${
                canPayout
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 text-slate-950 shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <Landmark className="w-5 h-5" />
              <span>{canPayout ? `Withdraw $${usdValue.toFixed(2)} to Bank Account` : `Reach $50 Threshold (Max $${monthlyLimitUsd.toLocaleString()}/mo)`}</span>
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white">Payout History & Mapping Tracking</h4>
              <span className="text-xs text-slate-400">{payouts.length} transfers</span>
            </div>

            <div className="space-y-3">
              {payouts.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs">
                  No payouts requested yet.
                </div>
              ) : (
                payouts.map((p) => (
                  <div key={p.id} className="bg-slate-800/70 border border-slate-700/60 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                        <Landmark className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">${p.amountUsd.toFixed(2)} USD Payout</div>
                        <div className="text-xs text-slate-400">
                          {p.bankName} ({p.accountNumberMasked}) • Ref: {p.referenceCode}
                        </div>
                      </div>
                    </div>

                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${
                      p.status === 'reserved' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}>
                      {p.status}
                    </span>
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
