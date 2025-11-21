import React, { useState, useEffect, useCallback } from "react";
import {
  getUserAddress,
  checkCUSDBalance,
  payForItem,
  isMiniPayWallet,
  getConnectedAccounts,
} from "./utils/minipayUtils";
import { GAME_LEVELS, DEMO_MODE } from "./constants";
import { GameView, Inventory, ShopItem } from "./types";
import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { HomeView } from "./components/HomeView";
import { GameView as GeoStakeGame } from "./components/GameView";
import { ShopView } from "./components/ShopView";
import { CreateView } from "./components/CreateView";
import { StakingModal } from "./components/StakingModal";
import { OnboardingFlow, UserPreferences } from "./components/OnboardingFlow";
import { ChallengeModal } from "./components/ChallengeModal";
import { GameHub } from "./components/GameHub";
import { generateLevel } from "./services/geminiService";
import { toast } from "sonner";

import { StreetViewGame } from "./games/StreetViewGame";
import { SnakeGame } from "./games/SnakeGame";
import { Game2048 } from "./games/Game2048";

const App: React.FC = () => {
  // -- Global State --
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string>("0.00");
  const [activeGame, setActiveGame] = useState<string | null>(null); // 'geostake', 'geohub', 'snake', '2048' or null (Hub)

  // -- GeoStake Specific State --
  const [view, setView] = useState<GameView>("home");
  const [inventory, setInventory] = useState<Inventory>({
    lives: 3,
    coins: 100,
    hints: 5,
    streak: 0,
  });
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [showStakingModal, setShowStakingModal] = useState(false);
  const [currentStake, setCurrentStake] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [lastReward, setLastReward] = useState(0);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [currentLevel, setCurrentLevel] = useState<any>(GAME_LEVELS[0]);
  const [isLoadingLevel, setIsLoadingLevel] = useState(false);

  // 1. Initialization
  const initializeUser = useCallback(async () => {
    const isMiniPay = isMiniPayWallet();
    if (isMiniPay) {
      const accounts = await getConnectedAccounts();
      if (accounts.length > 0) {
        setAddress(accounts[0]);
        const bal = await checkCUSDBalance(accounts[0]);
        setBalance(bal);
      } else {
        const userAddr = await getUserAddress();
        if (userAddr) {
          setAddress(userAddr);
          const bal = await checkCUSDBalance(userAddr);
          setBalance(bal);
        }
      }
    } else if (DEMO_MODE) {
        setAddress("0xDemoUser123");
        setBalance("10.00");
    }
  }, []);

  useEffect(() => {
    initializeUser();
  }, [initializeUser]);

  // -- GeoStake Logic --
  const fetchNewLevel = async (prefs: UserPreferences) => {
    setIsLoadingLevel(true);
    const toastId = toast.loading("Generating Mission Data...");

    try {
      const levelData = await generateLevel(prefs.continent, prefs.difficulty);
      const images = levelData.image_keywords.map((keyword: string) =>
        `https://image.pollinations.ai/prompt/${encodeURIComponent(keyword)}?width=400&height=300&nologo=true`
      );
      const newLevel = {
        id: Date.now(),
        category: levelData.category,
        answer: levelData.answer.toUpperCase(),
        images: images
      };
      setCurrentLevel(newLevel);
      toast.dismiss(toastId);
      toast.success("Mission Target Acquired!");
    } catch (error) {
      console.error(error);
      toast.dismiss(toastId);
      toast.error("Mission Generation Failed. Using Backup.");
      setCurrentLevel(GAME_LEVELS[Math.floor(Math.random() * GAME_LEVELS.length)]);
    } finally {
      setIsLoadingLevel(false);
    }
  };

  const confirmStake = async (amount: string) => {
      if (!address && !DEMO_MODE) {
          toast.error("Wallet not connected!");
          return;
      }
      try {
          const toastId = toast.loading(DEMO_MODE ? "Processing Demo Stake..." : "Processing Stake...");
          let tx: string | null = null;
          if (DEMO_MODE) {
            await new Promise(resolve => setTimeout(resolve, 1500));
            tx = "0xDEMO_" + Math.random().toString(36).substring(7);
          } else {
            tx = await payForItem(address!, amount);
          }

          if (tx) {
              toast.dismiss(toastId);
              toast.success("Stake Placed!", { description: `Amount: ${amount} cUSD` });
              setCurrentStake(amount);
              setShowStakingModal(false);
              setView("game");
              if (!DEMO_MODE && address) {
                const newBalance = await checkCUSDBalance(address);
                setBalance(newBalance);
              }
          } else {
              toast.dismiss(toastId);
              toast.error("Transaction failed.");
          }
      } catch (e) {
          console.error(e);
          toast.error("Error processing stake.");
      }
  };

  const handleLevelComplete = () => {
    const baseReward = 10;
    const stakeMultiplier = currentStake ? parseFloat(currentStake) * 10 : 1;
    const reward = Math.floor(baseReward * stakeMultiplier);

    setInventory((prev) => ({ ...prev, coins: prev.coins + reward, streak: prev.streak + 1 }));
    setCurrentStake(null);
    setLastReward(reward);

    toast.success(`MISSION ACCOMPLISHED`, { description: `Reward: ${reward} Credits` });

    setTimeout(() => {
      setShowChallengeModal(true);
      if (preferences) fetchNewLevel(preferences);
      setView("home");
    }, 1000);
  };

  const handleLevelFail = () => {
    setInventory((prev) => ({ ...prev, lives: Math.max(0, prev.lives - 1), streak: 0 }));
    setCurrentStake(null);
    toast.error("MISSION FAILED", { description: "Life lost. Stake forfeited." });
    setView("home");
  };

  // -- Render Logic --
  const renderContent = () => {
    if (!activeGame) {
      return <GameHub onSelectGame={setActiveGame} balance={balance} />;
    }

    switch (activeGame) {
      case "geostake":
        return (
          <>
            {view === "home" && (
                <HomeView
                    onStartGame={() => {
                        if (currentStake) setView("game");
                        else setShowStakingModal(true);
                    }}
                    onOpenShop={() => setView("shop")}
                    onOpenCreate={() => setView("create")}
                />
            )}
            {view === "game" && (
                <GeoStakeGame
                    level={currentLevel}
                    inventory={inventory}
                    setInventory={setInventory}
                    onLevelComplete={handleLevelComplete}
                    onLevelFail={handleLevelFail}
                    setView={setView}
                />
            )}
            {view === "shop" && (
                <ShopView
                    inventory={inventory}
                    setInventory={setInventory}
                    onClose={() => setView("home")}
                    address={address}
                    refreshBalance={async () => {
                        if (address) {
                            const bal = await checkCUSDBalance(address);
                            setBalance(bal);
                        }
                    }}
                />
            )}
            {view === "create" && (
                <CreateView onClose={() => setView("home")} />
            )}

            {/* GeoStake Modals */}
            {showStakingModal && (
                <StakingModal
                  onConfirm={confirmStake}
                  onCancel={() => setShowStakingModal(false)}
                  balance={balance}
                />
            )}
            {showOnboarding && (
              <OnboardingFlow
                onComplete={(prefs) => {
                  setPreferences(prefs);
                  setShowOnboarding(false);
                  fetchNewLevel(prefs);
                }}
              />
            )}
            <ChallengeModal
              isOpen={showChallengeModal}
              onClose={() => setShowChallengeModal(false)}
              score={lastReward}
              levelName={currentLevel.answer}
            />
          </>
        );
      case "geohub":
        return <StreetViewGame />;
      case "snake":
        return <SnakeGame />;
      case "2048":
        return <Game2048 />;
      default:
        return <GameHub onSelectGame={setActiveGame} balance={balance} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      <Header
        balance={balance}
        lives={activeGame === 'geostake' ? inventory.lives : undefined}
        streak={activeGame === 'geostake' ? inventory.streak : undefined}
        onBack={activeGame ? () => setActiveGame(null) : undefined}
      />

      <main className="pt-20 pb-24 max-w-md mx-auto relative">
        {renderContent()}
      </main>

      {activeGame === 'geostake' && <BottomNav currentView={view} setView={setView} />}
    </div>
  );
};

export default App;
