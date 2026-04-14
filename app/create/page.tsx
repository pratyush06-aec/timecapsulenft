"use client";

import React, { useState } from "react";
import Link from "next/link";
import WalletConnect from "../../components/WalletConnect";
import TimeCapsuleForm from "../../components/TimeCapsuleForm";

const TimeCapsuleForgePage = () => {
    const [mintedTx, setMintedTx] = useState<string | null>(null);

    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden bg-background">
            {/* Temporal Background Elements */}
            <div className="absolute top-[10%] left-[-10%] w-[700px] h-[700px] bg-temporal-purple/10 rounded-full blur-[160px] animate-drift opacity-30"></div>
            <div className="absolute bottom-0 right-[-10%] w-[700px] h-[700px] bg-chrono-gold/10 rounded-full blur-[160px] animate-chrono opacity-20"></div>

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
                    <Link href="/feed" className="text-[11px] font-mono text-chrono-gold hover:text-white transition-colors uppercase tracking-[0.5em] font-bold">
                        Vaults
                    </Link>
                    <WalletConnect />
                </div>
            </header>

            {/* Forge Content */}
            <section className="flex flex-col items-center max-w-6xl w-full space-y-16 z-20 py-12">
                {!mintedTx ? (
                    <div className="w-full flex flex-col items-center space-y-16 animate-enter">
                        <div className="text-center space-y-6">
                            <div className="inline-flex items-center gap-3 px-5 py-2 glass rounded-full border border-chrono-gold/20 mb-2 shadow-inner">
                                <span className="w-2 h-2 rounded-full bg-chrono-gold animate-blink"></span>
                                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-chrono-gold/80 font-bold">Temporal Forge Ready</span>
                            </div>
                            <h1 className="text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none temporal-font text-white">
                                Forge <span className="neon-gold text-chrono-gold bg-clip-text bg-linear-to-r from-chrono-gold to-temporal-purple">Eternity</span>
                            </h1>
                            <p className="text-xs text-foreground/40 font-mono uppercase tracking-[0.4em] font-bold max-w-xl mx-auto leading-relaxed">
                                Crystallize your present moments into immutable digital capsules
                            </p>
                        </div>
                        <TimeCapsuleForm 
                            onForgeSuccess={(hash) => {
                                setMintedTx(hash);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }} 
                        />
                    </div>
                ) : (
                    <div className="w-full max-w-2xl glass p-20 rounded-[4rem] border-chrono-gold/20 glow-chrono shadow-[0_0_60px_rgba(212,175,55,0.2)] animate-enter-success flex flex-col items-center text-center space-y-12 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-chrono-gold/40 to-transparent opacity-50 animate-chrono"></div>
                        
                        <div className="w-48 h-48 rounded-full border-2 border-chrono-gold/40 flex items-center justify-center animate-chrono shadow-[0_0_50px_rgba(212,175,55,0.3)] relative">
                            <span className="text-8xl">💎</span>
                            <div className="absolute inset-0 rounded-full border border-temporal-purple animate-blink opacity-30"></div>
                            <div className="absolute inset-[-15px] rounded-full border border-chrono-gold/10 animate-gear opacity-20"></div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-6xl font-black tracking-tighter uppercase text-chrono-gold temporal-font neon-gold leading-none">
                                Capsule <br/> Sealed
                            </h2>
                            <p className="text-sm font-sans italic text-foreground/60 max-w-md mx-auto leading-relaxed font-bold">
                                Your moment has been successfully anchored in the temporal stream of the Nero Chain. It will remain hidden until its time has come.
                            </p>
                        </div>

                        <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

                        <div className="flex flex-col gap-6 w-full">
                           <a 
                             href={`https://testnet.neroscan.io/tx/${mintedTx}`} 
                             target="_blank" 
                             className="text-[11px] font-mono text-chrono-gold hover:text-white transition-all uppercase tracking-[0.3em] bg-white/5 py-6 rounded-3xl border border-white/5 hover:border-chrono-gold/40 group overflow-hidden relative font-bold"
                           >
                             <span className="relative z-10">View Transaction On Explorer</span>
                             <div className="absolute inset-0 bg-chrono-gold/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                           </a>
                           
                           <div className="flex flex-col sm:flex-row gap-6">
                                <button 
                                    onClick={() => setMintedTx(null)}
                                    className="flex-1 py-7 glass border border-white/5 text-white/50 font-black uppercase text-[11px] tracking-[0.5em] rounded-3xl hover:bg-white/10 hover:text-white transition-all active:scale-95"
                                >
                                    Forge New
                                </button>
                                <Link href="/feed" className="flex-1">
                                    <button className="w-full py-7 bg-linear-to-r from-chrono-gold to-temporal-purple text-black font-black uppercase text-[11px] tracking-[0.5em] rounded-3xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(212,175,55,0.4)] active:scale-95">
                                        View Vaults
                                    </button>
                                </Link>
                           </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center py-16 text-[11px] text-foreground/20 font-mono uppercase z-50 border-t border-white/5 mt-20 font-bold">
                <div className="flex items-center gap-4">
                    <span className="w-2 h-2 rounded-full bg-chrono-gold animate-blink"></span>
                    <span>Temporal Node: ACTIVE [SYNC-99]</span>
                </div>
                <span className="text-chrono-gold animate-chrono tracking-[0.6em] font-bold">CRYSTALLIZING TIME...</span>
                <div className="flex gap-10">
                   <span>NERO Testnet</span>
                   <span>Stability AI v2</span>
                </div>
            </footer>

            <style jsx>{`
                @keyframes enter {
                    from { opacity: 0; transform: translateY(60px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-enter {
                    animation: enter 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes enter-success {
                    from { opacity: 0; scale: 0.8; }
                    to { opacity: 1; scale: 1; }
                }
                .animate-enter-success {
                    animation: enter-success 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </main>
    );
};

export default TimeCapsuleForgePage;


