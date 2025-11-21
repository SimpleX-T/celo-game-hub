import { EIP1193Provider } from 'viem';

declare global {
  interface Window {
    ethereum?: EIP1193Provider & {
      isMiniPay?: boolean;
      request: (args: { method: string; params?: any[] }) => Promise<any>;
    };
  }
}

export interface TransactionReceipt {
  status: string;
  transactionHash: string;
}

export enum Network {
  CELO_MAINNET = 'celo',
  CELO_ALFAJORES = 'celoAlfajores',
  CELO_SEPOLIA = 'celoSepolia',
}

export type GameView = 'home' | 'game' | 'shop' | 'create' | 'profile';

export interface Level {
  id: number;
  images: string[]; // 4 URLs
  answer: string;
  category: string; // e.g., "City", "Country", "Landmark"
}

export interface Inventory {
  lives: number;
  hints: number;
  shieldActive: boolean;
  coins: number; // Soft currency
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  priceCUSD: string;
  icon: string;
  type: 'lives' | 'hint' | 'shield';
  value: number;
}
