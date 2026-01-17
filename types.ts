
export enum MatchType {
  SOLO = 'Solo',
  DUO = 'Duo',
  SQUAD = 'Squad'
}

export interface TournamentCategoryConfig {
  id: string; // e.g., 'BR_PER_KILL'
  name: string; // e.g., 'BR PER KILL'
  imageUrl: string;
}

export enum MatchStatus {
  UPCOMING = 'Upcoming',
  ONGOING = 'Ongoing',
  RESULTS = 'Results'
}

export interface PlayerRegistration {
  userId: string;
  userName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  ignName: string;
  ignUid: string;
  slotNumber: number;
  timestamp: string;
}

export interface MatchResult {
  userId: string;
  userName:string;
  kills: number;
  prize: number;
  rank: number;
}

export interface Match {
  id: string;
  title: string;
  category: string;
  type: MatchType;
  status: MatchStatus;
  prize: number;
  perKill: number;
  entryFee: number;
  startTime: string;
  totalSlots: number;
  filledSlots: number;
  imageUrl: string;
  mapName: string;
  registrations?: PlayerRegistration[];
  results?: MatchResult[];
  roomId?: string;
  roomPassword?: string;
  isManualTimeout?: boolean;
  rules?: string;
}

export interface AdminPermissions {
  canManageMatches: boolean;
  canManageTransactions: boolean;
  canManageUsers: boolean;
  canManageVouchers: boolean;
  canManageSettings: boolean;
  canManageStaff: boolean;
  canManageHistory?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  avatarUrl?: string;
  depositBalance: number;
  winningBalance: number;
  totalWinnings: number;
  kills: number;
  matchesPlayed: number;
  referralCode: string;
  isAdmin?: boolean;
  permissions?: AdminPermissions;
  isBlocked?: boolean;
  banReason?: string;
  joinedMatchIds: string[];
  usedVoucherCodes: string[];
  referredBy?: string; // ID of the user who referred this user
  lastReadNotificationTimestamp?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userEmail?: string;
  userPhone?: string;
  type: 'Deposit' | 'Withdraw' | 'Convert' | 'Share';
  amount: number;
  status: 'Pending' | 'Success' | 'Rejected';
  date: string;
  paymentMethod?: string;
  accountNumber?: string;
  accountName?: string;
  details?: string;
}

export interface VoucherCode {
  code: string;
  amount: number;
  expiry: string;
  maxUses: number;
  usedCount: number;
  createdBy: string;
}

export interface VoucherLog {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  code: string;
  amount: number;
  timestamp: string;
}

export interface PromoSlide {
  id: string;
  imageUrl: string;
  linkUrl: string;
  title: string;
}

export interface ReferralLog {
  id: string;
  referrerId: string;
  referrerName: string;
  newUserId: string;
  newUserName: string;
  timestamp: string;
  newUserReward: number;
  referrerReward: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  referralCodeUsed: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  isEnabled: boolean;
}

export interface AppConfig {
  appName: string;
  appLogoUrl: string;
  isMaintenance: boolean;
  maintenanceMessage: string;
  announcement: string;
  promoSlides: PromoSlide[];
  sjbYouTubeUrl: string;
  eliteSupportUrl: string;
  websiteUrl?: string;
  aboutText: string;
  rulesText: string;
  privacyPolicyText: string;
  shareAppUrl: string;
  shareAppText?: string;
  referralConfig: {
    isEnabled: boolean;
    newUserReward: number;
    referrerReward: number;
  };
  referralImageUrl?: string;
  referralText?: string;
  oneAccountPerDevice: boolean;
  paymentMethods: PaymentMethod[];
  themeColor: string;
  promoSliderSpeed?: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  winnings: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
}