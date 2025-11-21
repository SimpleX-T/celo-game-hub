import { ShopItem, Level } from './types';

// StableToken ABI (Minimal for Balance/Transfer)
export const STABLE_TOKEN_ABI = [
  {
    inputs: [{ name: '_owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'balance', type: 'uint256' }],
    type: 'function',
    stateMutability: 'view',
  },
  {
    inputs: [
      { name: '_to', type: 'address' },
      { name: '_value', type: 'uint256' },
    ],
    name: 'transfer',
    outputs: [{ name: '', type: 'bool' }],
    type: 'function',
    stateMutability: 'nonpayable',
  },
  {
    inputs: [],
    name: 'decimals',
    outputs: [{ name: '', type: 'uint8' }],
    type: 'function',
    stateMutability: 'view',
  },
] as const;

// Addresses
export const CUSD_ADDRESS_MAINNET = "0x765DE816845861e75A25fCA122bb6898B8B1282a";
export const CUSD_ADDRESS_TESTNET = "0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1"; // Celo Sepolia cUSD

// Simulating a Treasury Address (Where user payments go)
// In a real app, this would be the developer's wallet or a contract
export const TREASURY_ADDRESS = "0x1234567890123456789012345678901234567890";

// Config
export const USE_TESTNET = true; // Set to false for production
export const DEMO_MODE = true; // Set to true for dummy staking
export const CURRENT_CUSD_ADDRESS = USE_TESTNET ? CUSD_ADDRESS_TESTNET : CUSD_ADDRESS_MAINNET;

// Game Data
export const GAME_LEVELS: Level[] = [
  {
    id: 1,
    category: "City",
    answer: "PARIS",
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80", // Eiffel
      "https://images.unsplash.com/photo-1511739001486-6bfe10ce7859?auto=format&fit=crop&w=400&q=80", // Cafe
      "https://images.unsplash.com/photo-1499856871940-a09627c6d7db?auto=format&fit=crop&w=400&q=80", // Louvre
      "https://images.unsplash.com/photo-1503917988258-f87a78e3c99d?auto=format&fit=crop&w=400&q=80"  // Street
    ]
  },
  {
    id: 2,
    category: "Country",
    answer: "JAPAN",
    images: [
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=400&q=80", // Cherry Blossom
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=400&q=80", // Tokyo Street
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80", // Torii Gate
      "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=400&q=80"  // Food/Lanterns
    ]
  },
  {
    id: 3,
    category: "Geography",
    answer: "DESERT",
    images: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1546519638-68e109498ad8?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1610984898280-6275b536d262?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: 4,
    category: "Landmark",
    answer: "PYRAMID",
    images: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1566192254979-b31832979a6b?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1599664225237-38a63dda4d6c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1539650116455-29cb5563dd29?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: 5,
    category: "City",
    answer: "LONDON",
    images: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: 6,
    category: "Nature",
    answer: "JUNGLE",
    images: [
      "https://images.unsplash.com/photo-1565138146061-e29b079736c0?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1534531173927-aeb928d54385?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1596328546171-77e37b5e8b3d?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1543051932-6ef9fecfbc80?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: 7,
    category: "City",
    answer: "DUBAI",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1523815119304-615b662936fb?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: 8,
    category: "Country",
    answer: "ITALY",
    images: [
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=400&q=80"
    ]
  }
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'refill_lives',
    name: 'Full Health',
    description: 'Restore 5 Lives instantly.',
    priceCUSD: '0.50',
    icon: '❤️',
    type: 'lives',
    value: 5
  },
  {
    id: 'streak_shield',
    name: 'Streak Shield',
    description: 'Protect your streak for 24h.',
    priceCUSD: '1.00',
    icon: '🛡️',
    type: 'shield',
    value: 1
  },
  {
    id: 'hints_pack',
    name: '3 AI Hints',
    description: 'Get 3 clues from Gemini AI.',
    priceCUSD: '0.20',
    icon: '💡',
    type: 'hint',
    value: 3
  }
];

export const GAMES_LIST = [
  {
    id: 'geostake',
    name: 'GeoStake',
    description: 'Guess the location from AI-generated images and stake on your knowledge.',
    icon: '🌍',
    color: 'from-blue-500 to-cyan-500',
    category: 'Featured'
  },
  {
    id: 'geohub',
    name: 'Street View',
    description: 'Explore the world and guess where you are.',
    icon: '🗺️',
    color: 'from-green-500 to-emerald-500',
    category: 'Featured'
  },
  {
    id: 'snake',
    name: 'Snake',
    description: 'Classic snake game. Eat and grow!',
    icon: '🐍',
    color: 'from-green-400 to-lime-500',
    category: 'Arcade'
  },
  {
    id: '2048',
    name: '2048',
    description: 'Combine tiles to reach 2048.',
    icon: '🔢',
    color: 'from-yellow-400 to-orange-500',
    category: 'Puzzle'
  }
];