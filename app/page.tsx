"use client";

import {
  useMiniKit,
  useAddFrame,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const addFrame = useAddFrame();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = () => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-green-600 animate-fade-out">
          <span>✓</span>
          <span>Saved</span>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-foreground bg-background">
      <div className="w-full max-w-md mx-auto px-4 py-6">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-foreground">Base Wallet</h1>
          {saveFrameButton()}
        </header>

        <main className="flex-1 space-y-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto flex items-center justify-center">
              <span className="text-white text-2xl">💼</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground">Welcome to Base</h2>
            <p className="text-gray-600 text-sm">
              Connect your wallet to get started with Base Mini Apps
            </p>
          </div>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl p-6 bg-white dark:bg-gray-900 dark:border-gray-700">
              <Wallet className="w-full">
                <ConnectWallet className="w-full">
                  <div className="flex items-center justify-center space-x-2 py-3">
                    <span className="text-base font-medium">Connect Wallet</span>
                  </div>
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Features</h3>
              <div className="grid gap-3">
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                  <span className="text-lg">🔒</span>
                  <div>
                    <div className="font-medium text-sm">Secure Connection</div>
                    <div className="text-xs text-gray-600">Your wallet stays secure</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                  <span className="text-lg">⚡</span>
                  <div>
                    <div className="font-medium text-sm">Base Network</div>
                    <div className="text-xs text-gray-600">Fast and low-cost transactions</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                  <span className="text-lg">🌟</span>
                  <div>
                    <div className="font-medium text-sm">Mini Apps</div>
                    <div className="text-xs text-gray-600">Access to Base ecosystem</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-8 pt-4 text-center">
          <p className="text-xs text-gray-500">
            Built on Base with MiniKit
          </p>
        </footer>
      </div>
    </div>
  );
}
