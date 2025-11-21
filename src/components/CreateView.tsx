import React, { useState } from "react";
import { toast } from "sonner";

interface CreateViewProps {
  setView: (view: any) => void;
}

export const CreateView: React.FC<CreateViewProps> = ({ setView }) => {
  const [creatorUrl1, setCreatorUrl1] = useState("");
  const [creatorAnswer, setCreatorAnswer] = useState("");

  return (
    <div className="p-4 pb-24 animate-fade-in">
      <h2 className="text-2xl font-game font-bold text-white mb-2 border-l-4 border-indigo-500 pl-3">
        Studio
      </h2>
      <p className="text-slate-400 text-sm mb-8 font-medium">
        Design a new data node. Earn 5% royalties.
      </p>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Sector
          </label>
          <div className="relative">
            <select className="w-full p-4 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none appearance-none font-medium transition-colors">
              <option>City Structure</option>
              <option>Geographic Feature</option>
              <option>Hidden Anomaly</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
              ▼
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Target ID (Answer)
          </label>
          <input
            type="text"
            value={creatorAnswer}
            onChange={(e) => setCreatorAnswer(e.target.value)}
            placeholder="e.g. KYOTO"
            className="w-full p-4 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none placeholder-slate-600 font-mono transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Visual Data Source (URL)
          </label>
          <input
            type="text"
            value={creatorUrl1}
            onChange={(e) => setCreatorUrl1(e.target.value)}
            placeholder="https://..."
            className="w-full p-4 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none placeholder-slate-600 font-mono transition-colors"
          />
          <p className="text-[10px] text-slate-500 mt-1">
            * Single URL input active for prototype protocol.
          </p>
        </div>

        <div className="pt-6">
          <button
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-game font-bold tracking-widest shadow-[0_0_25px_rgba(79,70,229,0.4)] hover:shadow-[0_0_35px_rgba(79,70,229,0.6)] transition-all uppercase active:scale-95"
            onClick={() => {
              toast.success("Data node uploaded to chain.", {
                description: "Awaiting consensus.",
              });
              setView("home");
            }}
          >
            Mint Level (0.01 cUSD)
          </button>
        </div>
      </div>
    </div>
  );
};
