"use client";

import React from "react";
import Link from "next/link";
import WalletConnect from "../components/WalletConnect";

const TimeCapsuleLanding = () => {
    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden bg-background">
            {/* Temporal Background Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-chrono-gold to-transparent animate-chrono opacity-30"></div>
            <div className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-temporal-purple/10 rounded-full blur-[160px] animate-drift opacity-20"></div>
            <div className="absolute bottom-[5%] left-[-10%] w-[700px] h-[700px] bg-nebula-blue/10 rounded-full blur-[160px] animate-drift opacity-10"></div>
            
            {/* Chrono Particles */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-chrono-gold rounded-full animate-blink"></div>
                <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-temporal-purple rounded-full animate-blink delay-700"></div>
                <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-nebula-blue rounded-full animate-blink delay-1000"></div>
            </div>

            {/* Header */}
            <header className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-center z-50 gap-6 sm:gap-0 mt-4">
                <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="relative w-16 h-16 border-2 border-chrono-gold/40 flex items-center justify-center rounded-3xl group-hover:border-chrono-gold transition-all duration-700 shadow-[0_0_30px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                        <span className="text-white font-black text-4xl temporal-font group-hover:scale-110 transition-transform">TC</span>
                        <div className="absolute top-0 left-0 w-full h-full border border-white/5 rounded-3xl animate-gear -z-10"></div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-chrono-gold rounded-full animate-blink"></div>
                    </div>
                    <div className="flex flex-col -space-y-1">
                        <span className="text-4xl font-black tracking-tighter uppercase text-white group-hover:neon-gold transition-all temporal-font">
                            Time<span className="text-chrono-gold">Capsule</span>
                        </span>
                        <span className="text-[10px] font-mono tracking-[0.6em] uppercase text-foreground/40 text-center font-bold">Moments Locked Forever</span>
                    </div>
                </div>
                <WalletConnect />
            </header>

            {/* Hero Section */}
            <section className="flex flex-col items-center text-center max-w-7xl space-y-24 z-20 py-24 md:py-32">
                <div className="space-y-12">
                    <div className="inline-flex items-center gap-3 px-5 py-2.5 glass rounded-full border border-chrono-gold/20 mb-6 animate-chrono shadow-inner">
                        <div className="w-2 h-2 rounded-full bg-chrono-gold animate-blink"></div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-chrono-gold/80 font-bold">Temporal Sync Link Active • Nero Chain</span>
                    </div>
                    
                    <h1 className="text-8xl md:text-[12rem] font-black tracking-[ -0.08em] leading-[0.8] uppercase temporal-font">
                        Pierce The<br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue bg-size-[200%_auto] animate-chrono neon-gold">Temporal Veil.</span>
                    </h1>
                    
                    <p className="text-xl md:text-3xl text-foreground/50 font-sans max-w-5xl mx-auto leading-relaxed tracking-tight px-6 font-bold">
                       Capture ephemeral moments and seal them in immutable digital capsules. 
                       <span className="text-white italic font-serif mx-2">TimeCapsuleNFT</span> allows you to send messages to the future, hidden by the blockchain until its time has come.
                    </p>
                </div>

                {/* Pipeline Flow (Temporal themed) */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full px-6">
                    {[
                        { step: "01", title: "Forge", desc: "Compose your message and choose its release moment." },
                        { step: "02", title: "Manifest", desc: "AI synthesizes a symbolic representation of your memory." },
                        { step: "03", title: "Seal", desc: "Encoded into the IPFS vault with temporal metadata." },
                        { step: "04", title: "Release", desc: "The capsule reveals its secrets only at the exact timestamp." }
                    ].map((item, idx) => (
                        <div key={idx} className="group glass p-12 rounded-[3.5rem] border-white/5 hover:border-chrono-gold/40 transition-all hover:-translate-y-4 glow-chrono relative overflow-hidden text-left shadow-2xl">
                            <div className="absolute top-0 right-0 p-8 text-[12px] font-mono text-white/5 group-hover:text-chrono-gold/20 transition-colors uppercase tracking-[0.6em] font-black">{item.step}</div>
                            <div className="w-12 h-12 border border-white/10 rounded-2xl mb-8 flex items-center justify-center group-hover:border-chrono-gold/40 transition-all group-hover:rotate-12 group-hover:scale-110">
                                <span className="text-white/20 group-hover:text-chrono-gold transition-colors">✦</span>
                            </div>
                            <h3 className="text-2xl font-black uppercase text-white tracking-tighter mb-4 group-hover:neon-gold transition-all temporal-font">{item.title}</h3>
                            <p className="text-[12px] uppercase font-mono text-foreground/30 leading-relaxed group-hover:text-foreground/60 transition-colors font-bold">{item.desc}</p>
                            <div className="w-0 group-hover:w-full h-[3px] bg-linear-to-r from-chrono-gold to-transparent absolute bottom-0 left-0 transition-all duration-1000"></div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-12 pt-20">
                    <Link href="/create">
                        <button className="px-20 py-8 bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue text-white font-black uppercase tracking-[0.6em] rounded-4xl hover:scale-110 transition-all shadow-[0_0_60px_rgba(212,175,55,0.4)] active:scale-95 group relative overflow-hidden text-sm">
                           <span className="relative z-10 font-bold">✦ Forge Capsule</span>
                           <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                        </button>
                    </Link>
                    <Link href="/feed">
                        <button className="px-20 py-8 glass border border-chrono-gold/40 text-chrono-gold font-black uppercase tracking-[0.6em] rounded-4xl hover:bg-chrono-gold/10 transition-all active:scale-95 neon-gold text-sm">
                            Temporal Vaults
                        </button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center py-16 gap-10 text-[12px] text-foreground/20 font-mono uppercase z-50 border-t border-white/5 mt-20 px-6 font-bold">
                <div className="flex items-center gap-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-chrono-gold border border-chrono-gold/40 animate-blink shadow-[0_0_15px_rgba(212,175,55,0.5)]"></div>
                    <span className="tracking-[0.3em]">Temporal Node: STABLE [99.9% SYNC]</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <span className="temporal-font tracking-[0.6em] opacity-40 italic text-[10px]">Crystallized on Nero Ledger</span>
                    <span className="text-[10px] opacity-20 tracking-widest leading-relaxed">© 2026 TimeCapsuleNFT Protocol • Moments Locked Forever</span>
                </div>
                <div className="flex gap-12 opacity-40 hover:opacity-100 transition-opacity tracking-widest">
                    <span>Stability AI v2</span>
                    <span>Pinata Secret Vault</span>
                    <span>Nero Chain Edge</span>
                </div>
            </footer>
        </main>
    );
};

export default TimeCapsuleLanding;


