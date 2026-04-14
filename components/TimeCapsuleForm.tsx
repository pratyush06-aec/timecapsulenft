"use client";

import React, { useState, useEffect } from "react";
import { forgeTimeCapsule } from "../app/actions";
import { mintTimeCapsule } from "../lib/contract";
import Loader from "./Loader";
import TimeCapsulePreview from "./TimeCapsulePreview";

type Phase = "form" | "forging" | "preview" | "sealing";

interface ForgeResult {
    imageUri: string;
    tokenUri: string;
}

const STYLES = ["Eternal", "Cyberpunk", "Vintage", "Celestial", "Steampunk", "Minimalist"];

const TimeCapsuleForm = ({ onForgeSuccess }: { onForgeSuccess?: (txHash: string) => void }) => {
    const [message, setMessage] = useState("");
    const [style, setStyle] = useState(STYLES[0]);
    const [unlockDate, setUnlockDate] = useState("");
    const [phase, setPhase] = useState<Phase>("form");
    const [statusMsg, setStatusMsg] = useState("");
    const [result, setResult] = useState<ForgeResult | null>(null);
    const [error, setError] = useState("");
    const [walletConnected, setWalletConnected] = useState(false);

    useEffect(() => {
        const checkWallet = async () => {
            if (typeof window === "undefined" || !window.ethereum) return;
            try {
                const accounts = await window.ethereum.request({ method: "eth_accounts" }) as string[];
                setWalletConnected(accounts && accounts.length > 0);
            } catch {
                setWalletConnected(false);
            }
        };
        checkWallet();

        if (typeof window !== "undefined" && window.ethereum) {
            window.ethereum.on("accountsChanged", (...args: unknown[]) => {
                const accounts = args[0] as string[];
                setWalletConnected(accounts && accounts.length > 0);
            });
        }
    }, []);

    const handleForge = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message || !style || !unlockDate) return;

        const unlockTimestamp = Math.floor(new Date(unlockDate).getTime() / 1000);
        const now = Math.floor(Date.now() / 1000);

        if (unlockTimestamp <= now) {
            setError("Unlock date must be in the future.");
            return;
        }

        setPhase("forging");
        setError("");
        setStatusMsg("Synthesizing temporal essence...");

        try {
            const data = await forgeTimeCapsule(message, style, unlockTimestamp);
            setResult(data);
            setPhase("preview");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Temporal forge failure";
            setError(msg);
            setPhase("form");
        }
    };

    const handleSeal = async () => {
        if (!result || !unlockDate) return;
        setPhase("sealing");
        setError("");

        const unlockTimestamp = Math.floor(new Date(unlockDate).getTime() / 1000);

        try {
            const tx = await mintTimeCapsule(result.tokenUri, unlockTimestamp);
            if (onForgeSuccess && tx) onForgeSuccess(tx.hash || "");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Temporal seal failed";
            setError(msg);
            setPhase("preview");
        }
    };

    const handleDiscard = () => {
        setResult(null);
        setPhase("form");
        setError("");
    };

    if (phase === "forging") {
        return (
            <div className="w-full max-w-xl glass p-12 rounded-3xl flex flex-col items-center space-y-8 animate-chrono glow-chrono">
                <div className="relative">
                   <div className="w-20 h-20 border-2 border-chrono-gold/30 rounded-full animate-gear"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                       <span className="text-3xl animate-pulse">⏳</span>
                   </div>
                </div>
                <Loader message={statusMsg} />
                <p className="text-[10px] font-mono text-chrono-gold/60 uppercase tracking-[0.3em]">
                   Aligning Chronometers • Crystallizing Memories • Piercing the Veil
                </p>
            </div>
        );
    }

    if ((phase === "preview" || phase === "sealing") && result) {
        return (
            <div className="w-full max-w-xl">
                {error && (
                    <div className="mb-4 glass px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/5">
                        <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest">{error}</p>
                    </div>
                )}
                <TimeCapsulePreview
                    imageUri={result.imageUri}
                    style={style}
                    message={message}
                    unlockDate={unlockDate}
                    onConfirm={handleSeal}
                    onDiscard={handleDiscard}
                    isSealing={phase === "sealing"}
                />
            </div>
        );
    }

    return (
        <form onSubmit={handleForge} className="w-full max-w-xl space-y-10 glass p-10 rounded-[3rem] border-chrono-gold/10 glow-chrono relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-chrono-gold/40 to-transparent animate-chrono"></div>
            
            <div className="space-y-2">
                <h2 className="text-5xl font-black text-white uppercase tracking-tighter neon-gold temporal-font">
                    Temporal Forge
                </h2>
                <p className="text-[11px] text-foreground/40 font-mono uppercase tracking-[0.4em] font-bold">Protocol: MOMENT_LOCK_v2.0</p>
            </div>

            <div className="space-y-8">
                <div className="flex flex-col gap-4">
                    <label className="text-[11px] text-chrono-gold font-mono uppercase tracking-[0.3em] font-bold ml-1 flex justify-between items-center">
                        Message to the Future
                        <span className="text-[9px] text-white/20 capitalize font-sans tracking-tight opacity-0 group-hover:opacity-100 transition-opacity">Immutable • Encrypted</span>
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write a message that will remain hidden until its time has come..."
                        className="w-full bg-background/30 border border-white/5 rounded-3xl p-6 focus:outline-none focus:border-chrono-gold/40 transition-all min-h-[140px] shadow-inner resize-none text-foreground placeholder:text-foreground/20 font-sans text-xl leading-relaxed"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-4">
                        <label className="text-[11px] text-chrono-gold font-mono uppercase tracking-[0.3em] font-bold ml-1">
                            Aesthetic Style
                        </label>
                        <select 
                            value={style}
                            onChange={(e) => setStyle(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-sans focus:outline-none focus:border-chrono-gold/40 transition-all text-white/80 appearance-none"
                        >
                            {STYLES.map(s => <option key={s} value={s} className="bg-background text-white">{s}</option>)}
                        </select>
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="text-[11px] text-chrono-gold font-mono uppercase tracking-[0.3em] font-bold ml-1">
                            Unlock Moment
                        </label>
                        <input
                            type="datetime-local"
                            value={unlockDate}
                            onChange={(e) => setUnlockDate(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-sans focus:outline-none focus:border-chrono-gold/40 transition-all text-white invert opacity-80"
                            required
                        />
                    </div>
                </div>
            </div>

            {error && (
                <div className="glass px-4 py-3 rounded-xl border border-red-500/20 bg-red-500/5">
                    <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest">{error}</p>
                </div>
            )}

            {!walletConnected && (
                <div className="flex items-center gap-4 glass p-5 rounded-3xl border-chrono-gold/20 bg-chrono-gold/5">
                    <div className="w-3 h-3 rounded-full bg-chrono-gold animate-pulse"></div>
                    <p className="text-[10px] font-mono text-chrono-gold/80 uppercase tracking-widest leading-relaxed font-bold">
                        Temporal Link Disconnected. Establish wallet connection to seal this capsule on-chain.
                    </p>
                </div>
            )}

            <div className="flex flex-col items-center gap-6">
                <button
                    type="submit"
                    disabled={!message || !unlockDate || !walletConnected}
                    className="w-full py-7 bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue text-white font-black uppercase tracking-[0.5em] rounded-3xl hover:scale-[1.03] transition-all active:scale-95 disabled:grayscale disabled:opacity-30 relative group overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.3)]"
                >
                    <span className="relative z-10">✦ Forge Time Capsule</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
                <div className="flex items-center gap-5 text-[9px] text-foreground/30 font-mono uppercase tracking-[0.3em] font-bold">
                   <span>Stability AI v2</span>
                   <span className="w-1 h-1 rounded-full bg-white/10"></span>
                   <span>IPFS Secret Vault</span>
                   <span className="w-1 h-1 rounded-full bg-white/10"></span>
                   <span>Nero Ledger</span>
                </div>
            </div>
        </form>
    );
};

export default TimeCapsuleForm;
