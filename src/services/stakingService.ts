import { payForItem } from "../utils/minipayUtils";

export interface StakeOption {
  label: string;
  amount: string;
  multiplier: number;
}

export const STAKE_OPTIONS: StakeOption[] = [
  { label: "Rookie", amount: "0.10", multiplier: 2 },
  { label: "Pro", amount: "0.50", multiplier: 3 },
  { label: "High Roller", amount: "1.00", multiplier: 5 },
];

export const calculatePotentialReward = (stakeAmount: string): number => {
  const stake = STAKE_OPTIONS.find((s) => s.amount === stakeAmount);
  if (!stake) return 20; // Base reward

  // Base reward + (Stake * Multiplier * 100 to convert to credits)
  // This is a simplified game economy model
  return 20 + (parseFloat(stake.amount) * stake.multiplier * 100);
};

export const processStake = async (
  userAddress: string,
  amount: string
): Promise<boolean> => {
  try {
    const tx = await payForItem(userAddress, amount);
    return !!tx;
  } catch (error) {
    console.error("Staking error:", error);
    return false;
  }
};
