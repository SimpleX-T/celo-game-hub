import React from "react";
import { toast } from "sonner";

interface ChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  levelName: string;
}

export const ChallengeModal: React.FC<ChallengeModalProps> = ({ isOpen, onClose, score, levelName }) => {
  if (!isOpen) return null;

  const handleShare = () => {
    const text = `I just scored ${score} points on ${levelName} in GeoStake! 🌍 Can you beat me? Play now on MiniPay!`;
    const url = "https://minipay.opera.com"; // Replace with actual deep link if available

    if (navigator.share) {
      navigator.share({
        title: "GeoStake Challenge",
        text: text,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
      toast.success("Challenge copied to clipboard!");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 max-w-sm w-full shadow-[0_0_40px_rgba(168,85,247,0.2)] text-center relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          ✕
        </button>

        <div className="mb-4 text-5xl">🏆</div>

        <h3 className="text-2xl font-game font-bold text-white mb-2">
          NEW HIGH SCORE!
        </h3>

        <p className="text-slate-400 mb-6">
          You crushed <strong>{levelName}</strong> and earned <strong>{score} Credits</strong>.
        </p>

        <button
          onClick={handleShare}
          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg"
        >
          <span>Challenge Friends</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.231-.298.347-.497.116-.198.058-.371-.029-.544-.087-.174-.785-1.892-1.075-2.592-.283-.683-.571-.591-.784-.602l-.668-.014c-.231 0-.607.088-.924.434-.317.347-1.21 1.182-1.21 2.885 0 1.704 1.24 3.351 1.413 3.584.174.233 2.44 3.727 5.913 5.226.826.356 1.47.569 1.97.728.83.264 1.586.227 2.184.137.668-.1 1.758-.718 2.006-1.412.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};
