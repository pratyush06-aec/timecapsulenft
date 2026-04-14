"use client";

import React, { useState, useEffect, useCallback } from "react";
import { connectWallet, truncateAddress, NERO_CHAIN_ID, normalizeChainId } from "../lib/ethers";

const WalletConnect = () => {
    const [address, setAddress] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true); // Start loading to check session
    const [error, setError] = useState<string>("");
    const [wrongNetwork, setWrongNetwork] = useState<boolean>(false);
    const [mounted, setMounted] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const restoreSession = useCallback(async () => {
        if (typeof window === "undefined" || !window.ethereum) {
            setLoading(false);
            return;
        }

        try {
            const accounts = await window.ethereum.request({ method: "eth_accounts" }) as string[];
            if (accounts && accounts.length > 0) {
                const chainId = await window.ethereum.request({ method: "eth_chainId" }) as string;
                
                const isWrong = normalizeChainId(chainId) !== normalizeChainId(NERO_CHAIN_ID);
                setWrongNetwork(isWrong);
                setAddress(accounts[0]);
                if (isWrong) {
                    console.warn(`[Wallet] Wrong network detected: ${chainId}. Frequency alignment required.`);
                } else {
                    console.log(`[Wallet] Session restored: ${accounts[0]}`);
                }
            } else {
                console.log("[Wallet] No existing session found.");
                setAddress("");
            }
        } catch (err) {
            console.error("[Wallet] Session restoration failed:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleConnect = async () => {
        setLoading(true);
        setError("");
        try {
            const { address: userAddress } = await connectWallet();
            console.log(`[Wallet] Connected manually: ${userAddress}`);
            setAddress(userAddress);
            // Re-check network after connection
            const chainId = await window.ethereum.request({ method: "eth_chainId" }) as string;
            setWrongNetwork(normalizeChainId(chainId) !== normalizeChainId(NERO_CHAIN_ID));
        } catch (err: unknown) {
            const error = err as { message?: string };
            const errorMessage = error?.message || "Temporal link failed.";
            console.error(`[Wallet] Connection error: ${errorMessage}`);
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleDisconnect = () => {
        console.log("[Wallet] Disconnecting...");
        setAddress("");
        setWrongNetwork(false);
        setShowDropdown(false);
    };

    useEffect(() => {
        setMounted(true);
        restoreSession();

        if (typeof window === "undefined" || !window.ethereum) return;

        const handleAccountsChanged = (args: unknown) => {
            const accounts = args as string[];
            console.log("[Wallet] Accounts changed:", accounts);
            if (!accounts || accounts.length === 0) {
                setAddress("");
                setWrongNetwork(false);
            } else {
                setAddress(accounts[0]);
                restoreSession();
            }
        };

        const handleChainChanged = (args: unknown) => {
            const chainId = args as string;
            console.log("[Wallet] Chain changed:", chainId);
            restoreSession();
        };

        window.ethereum.on("accountsChanged", handleAccountsChanged);
        window.ethereum.on("chainChanged", handleChainChanged);

        return () => {
            window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
            window.ethereum.removeListener("chainChanged", handleChainChanged);
        };
    }, [restoreSession]);

    if (!mounted) {
        return (
            <button disabled className="glass px-6 py-2 rounded-full border border-white/10 text-white/20 font-bold uppercase tracking-widest text-[10px]">
                Aligning...
            </button>
        );
    }

    if (loading) {
        return (
            <div className="glass px-5 py-2 rounded-full border border-chrono-gold/30 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-chrono-gold animate-ping" />
                <span className="text-[10px] font-mono text-chrono-gold uppercase tracking-[0.3em] font-bold">
                    Harmonizing...
                </span>
            </div>
        );
    }

    if (address) {
        return (
            <div className="relative">
                <div className="flex items-center gap-3">
                    {wrongNetwork && (
                        <div className="glass px-4 py-2 rounded-full border border-red-500/50 bg-red-500/10 animate-chrono">
                            <span className="text-[9px] text-red-400 font-bold uppercase tracking-widest">
                                ⚠ Wrong Network
                            </span>
                        </div>
                    )}
                    <button 
                        onClick={() => setShowDropdown(!showDropdown)}
                        className={`flex items-center gap-3 glass px-5 py-2.5 rounded-full border ${wrongNetwork ? 'border-red-500/30' : 'border-temporal-purple/40'} shadow-2xl group hover:border-chrono-gold/50 transition-all`}
                    >
                        <div className={`w-2.5 h-2.5 rounded-full ${wrongNetwork ? 'bg-red-500' : 'bg-chrono-gold animate-blink shadow-[0_0_10px_rgba(212,175,55,0.8)]'}`} />
                        <span className="font-mono text-[13px] text-chrono-gold font-black tracking-tight">
                            {truncateAddress(address)}
                        </span>
                        <svg className={`w-4 h-4 text-chrono-gold/50 transition-transform duration-500 ${showDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                {showDropdown && (
                    <div className="absolute right-0 mt-3 w-48 glass rounded-3xl border border-white/10 py-2 shadow-2xl z-50 animate-chrono">
                        <button
                            onClick={handleDisconnect}
                            className="w-full text-left px-6 py-4 text-[11px] font-mono font-black uppercase text-red-400 hover:bg-red-400/10 transition-colors tracking-widest border-b border-white/5"
                        >
                            Disconnect
                        </button>
                        <div className="px-6 py-3">
                            <p className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Temporal Frequency</p>
                            <p className={`text-[10px] font-mono ${wrongNetwork ? 'text-red-400' : 'text-chrono-gold/40'} truncate font-bold`}>
                                {wrongNetwork ? 'Incorrect Chain' : 'Nero Testnet Active'}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-end gap-1">
            <button
                onClick={handleConnect}
                disabled={loading}
                className="bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue px-10 py-3 rounded-full text-white font-black uppercase tracking-[0.25em] hover:scale-105 transition-all duration-500 active:scale-95 disabled:opacity-50 text-[11px] shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)]"
            >
                Secure Connection
            </button>
            {error && (
                <span className="text-[9px] text-red-400 font-mono uppercase px-1 font-black mt-2 tracking-widest">{error}</span>
            )}
        </div>
    );
};

export default WalletConnect;
