"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import WalletConnect from "../../components/WalletConnect";
import TimeCapsuleCard from "../../components/TimeCapsuleCard";
import Loader from "../../components/Loader";
import { TimeCapsule } from "../../lib/types";

const TemporalVaultsPage = () => {
    const [capsules, setCapsules] = useState<TimeCapsule[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [vaultStats, setVaultStats] = useState({ locked: 0, unlocked: 0 });

    useEffect(() => {
        const loadVaults = async () => {
            setLoading(true);
            setError("");
            try {
                const res = await fetch("/api/feed");
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error((body as { error?: string }).error || `HTTP ${res.status}`);
                }
                const data = await res.json();
                const fetchedCapsules = data.capsules || data.thoughts || []; 
                setCapsules(fetchedCapsules);

                let locked = 0;
                let unlocked = 0;
                fetchedCapsules.forEach((c: TimeCapsule) => {
                    if (c.isUnlocked) unlocked++;
                    else locked++;
                });
                setVaultStats({ locked, unlocked });
            } catch (err: unknown) {
                console.error("Vault synchronization failure:", err);
                setError(err instanceof Error ? err.message : "Temporal link severed. The Vaults are unreachable.");
            } finally {
                setLoading(false);
            }
        };

        loadVaults();
    }, []);

    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden bg-background">
            {/* Temporal Background */}
            <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] bg-temporal-purple/5 rounded-full blur-[150px] pointer-events-none animate-drift" />
            <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] bg-chrono-gold/5 rounded-full blur-[150px] pointer-events-none animate-chrono" />

            {/* Header */}
            <header className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-center z-50 gap-6 sm:gap-0 mt-4">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity group">
                        <div className="w-14 h-14 border-2 border-chrono-gold rotate-45 flex items-center justify-center animate-chrono shadow-[0_0_20px_rgba(212,175,55,0.3)] bg-background/40">
                            <span className="text-white -rotate-45 font-black text-2xl temporal-font group-hover:scale-110 transition-transform">TC</span>
                        </div>
                        <div className="flex flex-col -space-y-1">
                            <span className="text-3xl font-black tracking-tighter uppercase text-white temporal-font">
                                Time<span className="text-chrono-gold">Capsule</span>
                            </span>
                        </div>
                    </Link>
                </div>
                <div className="flex items-center gap-10">
                    <Link href="/create" className="text-[11px] font-mono text-chrono-gold hover:text-white transition-colors uppercase tracking-[0.5em] font-bold">
                        Forge New
                    </Link>
                    <WalletConnect />
                </div>
            </header>

            {/* Vault Content */}
            <section className="flex flex-col items-center max-w-7xl w-full space-y-20 z-20 py-12">
                <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-12">

                    {/* Sidebar — Temporal Resonance */}
                    <aside className="lg:col-span-1 space-y-12 order-2 lg:order-1">
                        <div className="glass p-10 rounded-[3rem] border-chrono-gold/10 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-chrono-gold to-transparent opacity-30 animate-chrono"></div>
                            <h2 className="text-sm font-black text-white uppercase tracking-[0.4em] mb-12 neon-gold temporal-font">
                                Temporal Flux
                            </h2>
                            <div className="space-y-10 font-bold">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center px-1 font-mono text-[10px] uppercase">
                                        <span className="text-white/40 tracking-widest">Locked Moments</span>
                                        <span className="text-chrono-gold">{vaultStats.locked}</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/5 relative rounded-full overflow-hidden">
                                        <div
                                            className="absolute top-0 left-0 h-full bg-chrono-gold shadow-[0_0_15px_rgba(212,175,55,0.6)] transition-all duration-1000"
                                            style={{ width: `${(vaultStats.locked / capsules.length) * 100 || 0}%` }}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center px-1 font-mono text-[10px] uppercase">
                                        <span className="text-white/40 tracking-widest">Released into Light</span>
                                        <span className="text-chrono-gold">{vaultStats.unlocked}</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/5 relative rounded-full overflow-hidden">
                                        <div
                                            className="absolute top-0 left-0 h-full bg-temporal-purple shadow-[0_0_15px_rgba(114,9,183,0.6)] transition-all duration-1000"
                                            style={{ width: `${(vaultStats.unlocked / capsules.length) * 100 || 0}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-10 rounded-[2.5rem] border-white/5 bg-white/2 relative group shadow-2xl">
                            <p className="text-[12px] font-sans uppercase text-foreground/40 leading-relaxed mb-10 italic tracking-tight font-bold">
                                &ldquo;Time is a river, but these capsules are the stones that break its current, holding onto the light of a moment long after its passed.&rdquo;
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-chrono-gold uppercase tracking-[0.3em] italic opacity-80">
                                    {loading ? "Aligning Flux..." : "Temporal Sync Confirmed"}
                                </span>
                                <div className="w-3 h-3 rounded-full bg-chrono-gold animate-blink shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
                            </div>
                        </div>

                        {/* Global Nodes summary */}
                        <div className="glass p-12 rounded-[4rem] border-white/5 text-center group hover:border-chrono-gold/30 transition-all duration-700 hover:glow-chrono relative overflow-hidden shadow-2xl">
                             <div className="absolute inset-0 bg-chrono-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <p className="text-6xl font-black text-white temporal-font group-hover:neon-gold transition-all mb-3 relative z-10">{capsules.length}</p>
                            <p className="text-[11px] font-mono text-foreground/30 uppercase tracking-[0.5em] font-bold relative z-10">
                                Temporal Seals
                            </p>
                        </div>
                    </aside>

                    {/* Main Feed Grid */}
                    <div className="lg:col-span-3 space-y-16 order-1 lg:order-2">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/5 pb-16">
                            <div className="space-y-4">
                                <h1 className="text-8xl font-black tracking-tighter uppercase leading-none temporal-font text-white">
                                    The <span className="text-chrono-gold neon-gold">Vaults</span>
                                </h1>
                                <p className="text-sm text-foreground/40 font-mono uppercase tracking-[0.5em] font-black">
                                    Observing the crystallization of decentralized moments
                                </p>
                            </div>
                            <div className="flex items-center gap-12 text-[11px] font-mono uppercase text-foreground/30 font-black tracking-[0.4em]">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-chrono-gold rounded-full animate-blink"></div>
                                    <span className="text-chrono-gold">Active Stream</span>
                                </div>
                                <div className="w-px h-8 bg-white/10" />
                                <span>{capsules.length} Seals Anchored</span>
                            </div>
                        </div>

                        {loading ? (
                            <div className="py-40 flex justify-center w-full">
                                <Loader message="Piercing temporal frequencies..." />
                            </div>
                        ) : error ? (
                            <div className="py-40 text-center glass rounded-[4rem] border border-red-500/20 p-20 glow-chrono shadow-2xl">
                                <p className="text-red-400 font-mono text-base uppercase tracking-[0.5em] mb-8 font-black">
                                    Chrono-Link Fractured
                                </p>
                                <p className="text-red-400/50 font-mono text-[12px] uppercase mb-12 max-w-xl mx-auto tracking-[0.3em] leading-loose font-bold">{error}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="text-[12px] font-mono text-chrono-gold uppercase hover:text-white transition-all border-2 border-chrono-gold/30 px-16 py-6 rounded-4xl hover:bg-chrono-gold/10 tracking-[0.5em] font-black active:scale-95"
                                >
                                    ✦ Re-Forge Connection
                                </button>
                            </div>
                        ) : capsules.length === 0 ? (
                            <div className="py-56 text-center glass rounded-[5rem] border-white/5 p-32 relative group overflow-hidden shadow-2xl">
                                <div className="absolute inset-0 bg-radial-to-c from-chrono-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1500"></div>
                                <div className="text-9xl mb-16 animate-drift filter grayscale opacity-10 group-hover:opacity-40 group-hover:grayscale-0 transition-all duration-1000">⏳</div>
                                <p className="text-foreground/30 font-mono text-base uppercase tracking-[0.6em] mb-16 font-bold">
                                    The Temporal Void is Silent
                                </p>
                                <Link href="/create">
                                    <button className="px-20 py-8 bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue text-white font-black uppercase text-[14px] tracking-[0.6em] rounded-4xl hover:scale-110 transition-all shadow-2xl hover:shadow-[0_0_50px_rgba(212,175,55,0.4)]">
                                        ✦ Forge First Capsule
                                    </button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-12 animate-enter">
                                {capsules.map((c) => (
                                    <TimeCapsuleCard key={c.tokenId} capsule={c} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center py-20 gap-10 text-[12px] text-foreground/20 font-mono uppercase z-50 border-t border-white/5 mt-20 font-black">
                <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-chrono-gold animate-blink shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
                    <span className="tracking-[0.4em]">Temporal Flux: STABLE [Σ=0.002s]</span>
                </div>
                <span className="temporal-font tracking-[0.6em] opacity-40 italic">Crystallization of decentralized psyche</span>
                <div className="flex items-center gap-6">
                    <span className="tracking-[0.3em]">NODE: CHRONO-7A-X9</span>
                    <div className="w-1.5 h-1.5 bg-white/10 rounded-full"></div>
                    <span className="tracking-[0.3em]">{new Date().getFullYear()}</span>
                </div>
            </footer>

            <style jsx>{`
                @keyframes enter {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-enter {
                    animation: enter 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </main>
    );
};

export default TemporalVaultsPage;

