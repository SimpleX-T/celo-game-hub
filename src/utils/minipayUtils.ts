import {
  createWalletClient,
  createPublicClient,
  custom,
  http,
  formatEther,
  parseUnits,
  encodeFunctionData,
  Address,
} from "viem";
import { celo, celoSepolia } from "viem/chains";
import {
  STABLE_TOKEN_ABI,
  CURRENT_CUSD_ADDRESS,
  USE_TESTNET,
  TREASURY_ADDRESS,
} from "../constants";

const chain = USE_TESTNET ? celoSepolia : celo;

// Public Client for reading chain state
export const publicClient = createPublicClient({
  chain,
  transport: http(),
});

// Wallet Client for user interactions
export const getWalletClient = () => {
  if (typeof window !== "undefined" && window.ethereum) {
    return createWalletClient({
      chain,
      transport: custom(window.ethereum),
    });
  }
  return null;
};

// Check if the app is running inside MiniPay
export const isMiniPayWallet = (): boolean => {
  return (
    typeof window !== "undefined" &&
    window.ethereum !== undefined &&
    window.ethereum.isMiniPay === true
  );
};

// Get accounts without prompting (useful for checking existing connections)
export const getConnectedAccounts = async (): Promise<string[]> => {
  if (typeof window !== "undefined" && window.ethereum) {
    try {
      const accounts = (await window.ethereum.request({
        method: "eth_accounts",
        params: [],
      })) as string[];
      return accounts || [];
    } catch (error) {
      console.error("Error getting connected accounts:", error);
      return [];
    }
  }
  return [];
};

export const getUserAddress = async (): Promise<string | null> => {
  if (typeof window !== "undefined" && window.ethereum) {
    try {
      // Check if user is using MiniPay for implicit connection
      if (window.ethereum.isMiniPay) {
        // MiniPay auto-connects - request accounts directly
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
          params: [],
        });
        // MiniPay injects one address in array form
        return accounts[0] || null;
      } else {
        // For other wallets, use standard request
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
          params: [],
        });
        return accounts[0] || null;
      }
    } catch (error) {
      console.error("Error getting address:", error);
      return null;
    }
  }
  return null;
};

export const checkCUSDBalance = async (address: string): Promise<string> => {
  try {
    const balance = await publicClient.readContract({
      address: CURRENT_CUSD_ADDRESS as Address,
      abi: STABLE_TOKEN_ABI,
      functionName: "balanceOf",
      args: [address as Address],
    } as any); // Type assertion for viem compatibility
    return formatEther(balance as bigint);
  } catch (error) {
    console.error("Error checking balance:", error);
    return "0";
  }
};

export const estimateStableTransferGas = async (
  from: string,
  to: string,
  amount: string
) => {
  const client = getWalletClient();
  if (!client) return null;

  try {
    const data = encodeFunctionData({
      abi: STABLE_TOKEN_ABI,
      functionName: "transfer",
      args: [to as Address, parseUnits(amount, 18)],
    });

    const gasEstimate = await publicClient.estimateGas({
      account: from as Address,
      to: CURRENT_CUSD_ADDRESS as Address,
      data,
      // @ts-ignore - Viem types for Celo specifically support feeCurrency
      feeCurrency: CURRENT_CUSD_ADDRESS,
    });

    return gasEstimate;
  } catch (error) {
    console.error("Gas estimation failed:", error);
    return null;
  }
};

export const payForItem = async (
  userAddress: string,
  amount: string
): Promise<string | null> => {
  const client = getWalletClient();
  if (!client) throw new Error("No wallet found");

  try {
    const hash = await client.writeContract({
      address: CURRENT_CUSD_ADDRESS as Address,
      abi: STABLE_TOKEN_ABI,
      functionName: "transfer",
      args: [TREASURY_ADDRESS as Address, parseUnits(amount, 18)],
      account: userAddress as Address,
      chain: undefined,
      // @ts-ignore - Fee currency support
      feeCurrency: CURRENT_CUSD_ADDRESS,
    });

    console.log("Transaction submitted:", hash);

    // Wait for transaction confirmation
    const receipt = await publicClient.waitForTransactionReceipt({
      hash,
      timeout: 60_000, // 60 seconds timeout
    });

    if (receipt.status === "success") {
      console.log("Transaction confirmed successfully:", hash);
      return hash;
    } else {
      console.error("Transaction failed:", hash);
      return null;
    }
  } catch (error) {
    console.error("Payment failed:", error);
    return null;
  }
};
