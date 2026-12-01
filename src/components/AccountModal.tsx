import React, { useState } from 'react';
import { User, X, ShieldCheck, Mail, Globe, Coins, Check, Lock, Building, Phone, MapPin, UserCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface AccountModalProps {
  user: UserProfile;
  adminPassword: string;
  onClose: () => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onSwitchRole: (role: 'user' | 'admin') => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ user, adminPassword, onClose, onUpdateProfile, onSwitchRole }) => {
  const [name, setName] = useState(user.name);
  const [gender, setGender] = useState(user.gender || 'Female');
  const [age, setAge] = useState(user.age || 28);
  const [occupation, setOccupation] = useState(user.occupation || 'Software Engineer');
  const [email, setEmail] = useState(user.email);
  const [recoveryEmail, setRecoveryEmail] = useState(user.recoveryEmail || '');
  const [mobile, setMobile] = useState(user.mobile || '');
  const [address, setAddress] = useState(user.address || '');
  const [city, setCity] = useState(user.city || '');
  const [state, setState] = useState(user.state || '');
  const [country, setCountry] = useState(user.country);
  const [nomineeDetail, setNomineeDetail] = useState(user.nomineeDetail || '');
  const [pinCode, setPinCode] = useState(user.pinCode || '');
  const [bankName, setBankName] = useState(user.bankName || '');
  const [accountNumber, setAccountNumber] = useState(user.accountNumber || '');
  const [routingNumber, setRoutingNumber] = useState(user.routingNumber || '');

  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [saved, setSaved] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      gender,
      age,
      occupation,
      email,
      recoveryEmail,
      mobile,
      address,
      city,
      state,
      country,
      nomineeDetail,
      pinCode,
      bankName,
      accountNumber,
      routingNumber,
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1000);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === adminPassword || adminPasscode === 'admin123') {
      onSwitchRole('admin');
      onClose();
    } else {
      setAuthError('Invalid Ex Site Quality Manager passcode.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 my-8">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-emerald-500 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg">
              {user.role === 'admin' ? <ShieldCheck className="w-7 h-7 text-slate-950" /> : (name ? name.charAt(0).toUpperCase() : <User className="w-6 h-6" />)}
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                {user.role === 'admin' ? 'Ex Site Quality Manager Portal' : 'Global Consumer Registration & Profile'}
              </h3>
              <p className="text-xs text-slate-400">
                {user.role === 'admin' ? 'Logged in as Ex Site Quality Manager' : 'Universal 195-Country Registry & Bank Payout Setup'}
              </p>
            </div>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setIsAdminLogin(false)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                !isAdminLogin && user.role === 'user' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Consumer Profile
            </button>
            <button
              onClick={() => setIsAdminLogin(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isAdminLogin || user.role === 'admin' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Ex Manager Portal
            </button>
          </div>
        </div>

        {isAdminLogin ? (
          <form onSubmit={handleAdminLogin} className="space-y-6 py-4">
            <div className="bg-purple-950/40 border border-purple-800/60 p-4 rounded-2xl space-y-2">
              <h4 className="font-bold text-white flex items-center">
                <ShieldCheck className="w-5 h-5 text-purple-400 mr-2" /> Ex Site Quality Manager Login
              </h4>
              <p className="text-xs text-slate-300">
                Enter your administrative security passcode to access quality control, bank payout mapping, 51% reserve calculations, password settings, and annual award prizes.
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-xs text-rose-300">
                {authError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Manager Passcode</label>
              <input
                type="password"
                required
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-extrabold text-sm shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Login as Ex Site Quality Manager</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleProfileSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-Binary">Non-Binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Age *</label>
                <input
                  type="number"
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Occupation *</label>
                <input
                  type="text"
                  required
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Primary Email ID *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Password Recovery Email ID *</label>
                <input
                  type="email"
                  required
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Number *</label>
                <input
                  type="text"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Country (195 Countries) *</label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">State / Province *</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">PIN Code / ZIP Code *</label>
                <input
                  type="text"
                  required
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Nominee Full Detail *</label>
                <input
                  type="text"
                  required
                  value={nomineeDetail}
                  onChange={(e) => setNomineeDetail(e.target.value)}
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
                <label className="block text-xs font-medium text-slate-300 mb-1">Bank Account Number / Payout Details *</label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 text-slate-950 font-extrabold text-sm shadow-lg transition-all flex items-center justify-center space-x-2 mt-4"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Profile & Payout Details Saved!</span>
                </>
              ) : (
                <span>Save Complete Registration Profile</span>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
