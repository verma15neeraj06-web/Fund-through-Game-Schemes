import React, { useState, useEffect } from 'react';
import { UserProfile, BankDetails, Transaction, PayoutRequest, AnnualAward } from './types';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { Arcade } from './components/Arcade';
import { BankPayouts } from './components/BankPayouts';
import { Leaderboard } from './components/Leaderboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AwardsSection } from './components/AwardsSection';
import { AiCoachModal } from './components/AiCoachModal';
import { AccountModal } from './components/AccountModal';

export default function App() {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('coinstream_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      name: 'Elena Rostova',
      gender: 'Female',
      age: 29,
      occupation: 'AI Researcher',
      email: 'elena@coinstream.app',
      recoveryEmail: 'recovery.elena@domain.com',
      mobile: '+1 (555) 892-1034',
      address: '742 Evergreen Terrace',
      city: 'San Francisco',
      state: 'California',
      country: 'United States',
      nomineeDetail: 'Michael Rostova (Brother)',
      pinCode: '94107',
      bankName: 'Chase Bank',
      accountNumber: '•••• 4921',
      routingNumber: '021000021',
      avatar: '',
      currency: 'USD',
      coins: 6500, // $65.00
      lifetimeEarnings: 65.00,
      gamesPlayed: 18,
      loginStreak: 7,
      lastLoginDate: new Date().toLocaleDateString(),
      referralCode: 'CS77892',
      referredCount: 4,
      role: 'user',
    };
  });

  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('coinstream_admin_pwd') || 'admin123';
  });

  const [bank, setBank] = useState<BankDetails | null>(() => {
    const saved = localStorage.getItem('coinstream_bank');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      accountHolder: 'Elena Rostova',
      bankName: 'Chase Bank',
      accountNumber: '123456784921',
      routingNumber: '021000021',
      country: 'United States',
      isVerified: true,
      linkedDate: '2026-01-15',
    };
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('coinstream_tx');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { id: 'tx-1', type: 'bonus', amountCoins: 1000, description: 'Global Registration Bonus', timestamp: '3 days ago' },
      { id: 'tx-2', type: 'earn', amountCoins: 500, description: 'AI Trivia Challenge Win', timestamp: 'Yesterday' },
    ];
  });

  const [payouts, setPayouts] = useState<PayoutRequest[]>(() => {
    const saved = localStorage.getItem('coinstream_payouts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: 'po-1',
        userId: 'u-1',
        userName: 'Elena Rostova',
        amountUsd: 55.00,
        coinsDeducted: 5500,
        bankName: 'Chase Bank',
        accountNumberMasked: '•••• 4921',
        status: 'pending_mapping',
        requestedAt: '2026-11-28',
        estimatedArrival: '1-2 Business Days',
        referenceCode: 'REF-889312',
      }
    ];
  });

  const [awards, setAwards] = useState<AnnualAward[]>(() => {
    const saved = localStorage.getItem('coinstream_awards');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: 'aw-1',
        category: 'Literature',
        title: 'Global Literature Laureate',
        recipientName: 'Haruki Murakami',
        country: 'Japan',
        prizeUsd: 10000,
        status: 'announced',
        year: 2026,
        description: 'Awarded for extraordinary global contributions to magical realism and contemporary literature.',
      },
      {
        id: 'aw-2',
        category: 'Medicine',
        title: 'Biotech Innovation Award',
        recipientName: 'Dr. Jennifer Doudna',
        country: 'United States',
        prizeUsd: 15000,
        status: 'announced',
        year: 2026,
        description: 'For revolutionary advancements in genetic engineering and CRISPR therapeutics.',
      },
      {
        id: 'aw-3',
        category: 'Acting',
        title: 'Global Cinema Acting Honors',
        recipientName: 'Michelle Yeoh',
        country: 'Malaysia',
        prizeUsd: 8000,
        status: 'announced',
        year: 2026,
        description: 'Recognizing powerful lifetime cinematic performances and cultural representation.',
      },
      {
        id: 'aw-4',
        category: 'Leadership',
        title: 'Statesmanship & Governance Award',
        recipientName: 'Global Presidential Council',
        country: 'Switzerland',
        prizeUsd: 20000,
        status: 'announced',
        year: 2026,
        description: 'Honoring exemplary executive governance and cross-border diplomatic courage.',
      },
    ];
  });

  const [monthlyLimitUsd, setMonthlyLimitUsd] = useState<number>(6000); // $6,000 per month limit per consumer across 195 countries
  const [totalCoinsIssued, setTotalCoinsIssued] = useState<number>(1450250); // Total CoinStream coins issued under scheme

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedCountry, setSelectedCountry] = useState<string>('United States (English)');
  const [showCoach, setShowCoach] = useState(false);
  const [showAccount, setShowAccount] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('coinstream_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('coinstream_admin_pwd', adminPassword);
  }, [adminPassword]);

  useEffect(() => {
    if (bank) {
      localStorage.setItem('coinstream_bank', JSON.stringify(bank));
    }
  }, [bank]);

  useEffect(() => {
    localStorage.setItem('coinstream_tx', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('coinstream_payouts', JSON.stringify(payouts));
  }, [payouts]);

  useEffect(() => {
    localStorage.setItem('coinstream_awards', JSON.stringify(awards));
  }, [awards]);

  const handleEarnCoins = (amount: number, gameName: string) => {
    setUser((prev) => ({
      ...prev,
      coins: prev.coins + amount,
      lifetimeEarnings: Number((prev.lifetimeEarnings + amount / 100).toFixed(2)),
      gamesPlayed: prev.gamesPlayed + 1,
    }));
    setTotalCoinsIssued((c) => c + amount);

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'earn',
      amountCoins: amount,
      description: gameName,
      timestamp: 'Just now',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleClaimStreak = () => {
    const bonus = 250;
    setUser((prev) => ({
      ...prev,
      coins: prev.coins + bonus,
      loginStreak: prev.loginStreak + 1,
    }));
    setTotalCoinsIssued((c) => c + bonus);

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'bonus',
      amountCoins: bonus,
      description: 'Daily Login Streak Bonus',
      timestamp: 'Just now',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleSaveBank = (newBank: BankDetails) => {
    setBank(newBank);
    setUser((prev) => ({
      ...prev,
      bankName: newBank.bankName,
      accountNumber: newBank.accountNumber,
    }));
  };

  const handleRequestPayout = (amountUsd: number) => {
    if (amountUsd > monthlyLimitUsd) {
      alert(`Payout exceeds monthly standard of living limit of $${monthlyLimitUsd.toLocaleString()} USD.`);
      return;
    }
    const coinsDeducted = Math.round(amountUsd * 100);
    if (user.coins < coinsDeducted) return;

    setUser((prev) => ({
      ...prev,
      coins: prev.coins - coinsDeducted,
    }));

    const newPayout: PayoutRequest = {
      id: `po-${Date.now()}`,
      userId: 'u-' + Date.now(),
      userName: user.name,
      amountUsd,
      coinsDeducted,
      bankName: bank?.bankName || 'Verified Bank',
      accountNumberMasked: `•••• ${bank?.accountNumber.slice(-4) || '1234'}`,
      status: 'pending_mapping',
      requestedAt: new Date().toLocaleDateString(),
      estimatedArrival: '1-2 Business Days',
      referenceCode: `REF-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    setPayouts((prev) => [newPayout, ...prev]);

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'payout',
      amountCoins: coinsDeducted,
      amountUsd,
      description: `Direct Bank Payout ($${amountUsd.toFixed(2)})`,
      timestamp: 'Just now',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleMapPayout = (payoutId: string) => {
    setPayouts((prev) =>
      prev.map((p) => (p.id === payoutId ? { ...p, status: 'reserved' } : p))
    );
  };

  const handleUpdateAwardPrize = (awardId: string, newPrize: number) => {
    setAwards((prev) =>
      prev.map((a) => (a.id === awardId ? { ...a, prizeUsd: newPrize } : a))
    );
  };

  const handleAddAward = (award: AnnualAward) => {
    setAwards((prev) => [award, ...prev]);
  };

  const handleAdminWithdraw = (amountUsd: number) => {
    alert(`Successfully withdrew $${amountUsd.toFixed(2)} USD from 51% Admin Reserve Account to Ex Site Quality Manager treasury.`);
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const handleSwitchRole = (role: 'user' | 'admin') => {
    setUser((prev) => ({ ...prev, role }));
    if (role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setUser((prev) => ({ ...prev, role: 'user' }));
    setActiveTab('dashboard');
    setShowAccount(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        bank={bank}
        onOpenCoach={() => setShowCoach(true)}
        onOpenAccount={() => setShowAccount(true)}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
        onLogout={handleLogout}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && user.role !== 'admin' && (
          <Dashboard
            user={user}
            bank={bank}
            transactions={transactions}
            payouts={payouts}
            setActiveTab={setActiveTab}
            onClaimStreak={handleClaimStreak}
            onOpenAccount={() => setShowAccount(true)}
            onOpenCoach={() => setShowCoach(true)}
          />
        )}

        {activeTab === 'arcade' && user.role !== 'admin' && (
          <Arcade onEarnCoins={handleEarnCoins} />
        )}

        {activeTab === 'bank' && user.role !== 'admin' && (
          <BankPayouts
            user={user}
            bank={bank}
            payouts={payouts}
            monthlyLimitUsd={monthlyLimitUsd}
            onSaveBank={handleSaveBank}
            onRequestPayout={handleRequestPayout}
          />
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard
            user={user}
            onCopyReferral={() => {}}
          />
        )}

        {activeTab === 'awards' && (
          <AwardsSection awards={awards} />
        )}

        {activeTab === 'admin' && user.role === 'admin' ? (
          <AdminDashboard
            payouts={payouts}
            awards={awards}
            monthlyLimitUsd={monthlyLimitUsd}
            onUpdateMonthlyLimit={setMonthlyLimitUsd}
            totalCoinsIssued={totalCoinsIssued}
            adminPassword={adminPassword}
            onUpdateAdminPassword={setAdminPassword}
            onMapPayout={handleMapPayout}
            onUpdateAwardPrize={handleUpdateAwardPrize}
            onAddAward={handleAddAward}
            onAdminWithdraw={handleAdminWithdraw}
          />
        ) : activeTab === 'admin' && user.role !== 'admin' ? (
          <div className="max-w-md mx-auto my-20 p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center space-y-4 shadow-2xl">
            <h3 className="text-xl font-black text-white">Owner / Manager Authorization Required</h3>
            <p className="text-slate-400 text-xs">Only the authorized Ex Site Quality Manager can execute administrative modifications and access this portal.</p>
            <button
              onClick={() => setShowAccount(true)}
              className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow transition-all"
            >
              Login as Ex Site Quality Manager
            </button>
          </div>
        ) : null}
      </main>

      {showCoach && (
        <AiCoachModal
          user={user}
          onClose={() => setShowCoach(false)}
          setActiveTab={setActiveTab}
        />
      )}

      {showAccount && (
        <AccountModal
          user={user}
          adminPassword={adminPassword}
          onClose={() => setShowAccount(false)}
          onUpdateProfile={handleUpdateProfile}
          onSwitchRole={handleSwitchRole}
        />
      )}

      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>© 2026 CoinStream Arcade, Annual Awards & Global Payout Network (195 Countries). Ex Site Quality Manager Secured.</p>
      </footer>

    </div>
  );
}
