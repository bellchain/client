"use client";

import { Bell, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { truncateAddress } from "@/lib/utils";
import { useState, useEffect } from "react";
import { connectWallet, getWalletAddress } from "@/lib/stellar";

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const [wallet, setWallet] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    getWalletAddress().then(setWallet);
  }, []);

  async function handleConnect() {
    setConnecting(true);
    const address = await connectWallet();
    setWallet(address);
    setConnecting(false);
  }

  return (
    <header className="h-16 bg-dark-900 border-b border-slate-700/60 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-slate-100">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-500 hover:text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        {wallet ? (
          <div className="flex items-center gap-2 bg-primary-900/40 text-primary-300 px-3 py-1.5 rounded-lg text-sm font-medium">
            <Wallet className="w-4 h-4" />
            {truncateAddress(wallet)}
          </div>
        ) : (
          <Button size="sm" loading={connecting} onClick={handleConnect}>
            <Wallet className="w-4 h-4" />
            Connect Wallet
          </Button>
        )}
      </div>
    </header>
  );
}
