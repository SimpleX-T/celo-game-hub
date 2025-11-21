import React from "react";
import { ShopItem } from "../types";
import { SHOP_ITEMS } from "../constants";

interface ShopViewProps {
  buyItem: (item: ShopItem) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ buyItem }) => {
  return (
    <div className="p-4 pb-24 animate-fade-in">
      <h2 className="text-2xl font-game font-bold text-white mb-6 border-l-4 border-purple-500 pl-3 flex items-center gap-2">
        Supply Depot <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30">OPEN</span>
      </h2>
      <div className="grid gap-4">
        {SHOP_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-center justify-between hover:border-purple-500/50 transition-all group shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-950 rounded-xl flex items-center justify-center text-3xl border border-slate-800 group-hover:border-purple-500/30 transition-colors shadow-inner">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-lg group-hover:text-purple-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {item.description}
                </p>
              </div>
            </div>
            <button
              onClick={() => buyItem(item)}
              className="bg-slate-950 text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-lg text-sm font-game font-bold hover:bg-cyan-500 hover:text-slate-900 transition-all shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] active:scale-95"
            >
              {item.priceCUSD} <span className="text-[10px]">cUSD</span>
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-slate-900/50 p-4 rounded-xl text-center border border-slate-800">
        <p className="text-xs text-slate-500">
          Transactions secured via{" "}
          <span className="text-cyan-500 font-bold">MiniPay</span> Protocol
        </p>
      </div>
    </div>
  );
};
