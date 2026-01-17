
import { Match, MatchType, MatchStatus, User, LeaderboardEntry, TournamentCategoryConfig } from './types';

// Added missing email property, totalWinnings and usedVoucherCodes
export const MOCK_USER: User = {
  id: 'u1',
  name: 'Baba',
  email: 'baba@sjb.com',
  phone: '+923563452468',
  password: '12345678',
  depositBalance: 500,
  winningBalance: 120,
  totalWinnings: 1500,
  kills: 15,
  matchesPlayed: 4,
  referralCode: 'DDCF3',
  isAdmin: true,
  joinedMatchIds: [],
  usedVoucherCodes: [],
  lastReadNotificationTimestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
};

// Added missing email property, totalWinnings and usedVoucherCodes
export const INITIAL_USERS: User[] = [
  MOCK_USER,
  {
    id: 'u2',
    name: 'img.galaxy',
    email: 'galaxy@sjb.com',
    phone: '+923001234567',
    password: '12345678',
    depositBalance: 100,
    winningBalance: 310,
    totalWinnings: 2450,
    kills: 45,
    matchesPlayed: 12,
    referralCode: 'GALAXY1',
    joinedMatchIds: [],
    usedVoucherCodes: [],
    lastReadNotificationTimestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  }
];

export const INITIAL_CATEGORIES: TournamentCategoryConfig[] = [
    { id: 'BR_PER_KILL', name: 'BR PER KILL', imageUrl: 'https://picsum.photos/seed/cat1/200/200' },
    { id: 'BR_SURVIVAL', name: 'BR SURVIVAL', imageUrl: 'https://picsum.photos/seed/cat2/200/200' },
    { id: 'BR_DUO_SQUAD', name: 'BR DUO - SQUAD', imageUrl: 'https://picsum.photos/seed/cat3/200/200' },
    { id: 'LW_1VS1', name: 'LW 1 VS 1', imageUrl: 'https://picsum.photos/seed/cat4/200/200' },
    { id: 'LW_2VS2', name: 'LW 2 VS 2', imageUrl: 'https://picsum.photos/seed/cat5/200/200' },
    { id: 'CS_1VS1', name: 'CS 1 VS 1', imageUrl: 'https://picsum.photos/seed/cat6/200/200' },
    { id: 'CS_2VS2', name: 'CS 2 VS 2', imageUrl: 'https://picsum.photos/seed/cat7/200/200' },
    { id: 'CS_4VS4', name: 'CS 4 VS 4', imageUrl: 'https://picsum.photos/seed/cat8/200/200' },
    { id: 'LW_LOW_ENTRY', name: 'LW LOW ENTRY', imageUrl: 'https://picsum.photos/seed/cat9/200/200' },
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    title: 'BR PER KILL TOUR ⚡',
    category: 'BR_PER_KILL',
    type: MatchType.SOLO,
    status: MatchStatus.UPCOMING,
    prize: 1200,
    perKill: 30,
    entryFee: 45,
    startTime: '2026-01-14T18:30:00',
    totalSlots: 48,
    filledSlots: 8,
    imageUrl: 'https://picsum.photos/seed/freefire1/800/400',
    mapName: 'Bermuda',
    rules: '1. No teaming up in Solo matches.\n2. Emulators are strictly prohibited.\n3. Using any kind of hack will result in a permanent ban.\n4. Abusive language in chat is not allowed.'
  },
  {
    id: 'm2',
    title: 'CS SURVIVAL ELITE',
    category: 'BR_SURVIVAL',
    type: MatchType.SQUAD,
    status: MatchStatus.UPCOMING,
    prize: 5000,
    perKill: 0,
    entryFee: 100,
    startTime: '2026-01-15T20:00:00',
    totalSlots: 12,
    filledSlots: 4,
    imageUrl: 'https://picsum.photos/seed/freefire2/800/400',
    mapName: 'Kalahari',
    rules: '1. All players must join the room within 10 minutes of ID/Pass sharing.\n2. Squads must have all 4 members present.\n3. No third-party apps for communication advantage.'
  }
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'img.galaxy', winnings: 310 },
  { id: '2', name: 'AHMED EXE', winnings: 240 },
  { id: '3', name: 'T U F A N.Go', winnings: 225 },
  { id: '4', name: 'F4X.EMPIRE', winnings: 145 },
  { id: '5', name: 'X DJEXO', winnings: 120 },
  { id: '6', name: 'REEM OFICIAL', winnings: 90 },
  { id: '7', name: 'ziaiss', winnings: 90 },
  { id: '8', name: 'Saim !', winnings: 80 },
];
