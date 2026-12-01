export interface UserProfile {
  name: string;
  gender: string;
  age: number | string;
  occupation: string;
  email: string;
  recoveryEmail: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  country: string;
  nomineeDetail: string;
  pinCode: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  avatar: string;
  currency: string;
  coins: number;
  lifetimeEarnings: number;
  gamesPlayed: number;
  loginStreak: number;
  lastLoginDate: string;
  referralCode: string;
  referredCount: number;
  role: 'user' | 'admin';
}

export interface BankDetails {
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  country: string;
  isVerified: boolean;
  linkedDate?: string;
}

export interface PayoutRequest {
  id: string;
  userId: string;
  userName: string;
  amountUsd: number;
  coinsDeducted: number;
  bankName: string;
  accountNumberMasked: string;
  status: 'pending_mapping' | 'reserved' | 'clearing' | 'disbursed' | 'failed';
  requestedAt: string;
  estimatedArrival: string;
  referenceCode: string;
}

export interface Transaction {
  id: string;
  type: 'earn' | 'payout' | 'bonus' | 'referral' | 'admin_reserve';
  amountCoins: number;
  amountUsd?: number;
  description: string;
  timestamp: string;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AnnualAward {
  id: string;
  category: string; // Art, Literature, Dance, Film, Acting, Medicine, Engineering, Agriculture, Sports, Industry, Banking, Entrepreneurship, Leadership, Courage, Organization
  title: string;
  recipientName: string;
  country: string;
  prizeUsd: number;
  status: 'announced' | 'payout_issued' | 'claimed';
  year: number;
  description: string;
}
