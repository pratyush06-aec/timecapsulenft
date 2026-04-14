"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TimeCapsule } from "../lib/types";

interface TimeCapsuleCardProps {
    capsule: TimeCapsule;
}

const TimeCapsuleCard = ({ capsule }: TimeCapsuleCardProps) => {
    const [timeLeft, setTimeLeft] = useState("");
    const [isUnlocked, setIsUnlocked] = useState(capsule.isUnlocked);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = Math.floor(Date.now() / 1000);
            const diff = capsule.unlockTime - now;

            if (diff <= 0) {
                setTimeLeft("UNLOCKED");
                if (!isUnlocked) setIsUnlocked(true);
                clearInterval(timer);
            } else {
                const days = Math.floor(diff / 86400);
                const hours = Math.floor((diff % 86400) / 3600);
                const mins = Math.floor((diff % 3600) / 60);
                const secs = diff % 60;
                setTimeLeft(`${days}D ${hours}H ${mins}M ${secs}S`);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [capsule.unlockTime, isUnlocked]);

    const resolveIpfs = (uri: string) => {
        if (!uri) return "";
        if (uri.startsWith("ipfs://")) {
            return `https://gateway.pinata.cloud/ipfs/${uri.replace("ipfs://", "")}`;
        }
        return uri;
    };

    return (
        <div className="group glass p-2 rounded-[2.5rem] border-chrono-gold/10 hover:border-chrono-gold/30 hover:glow-chrono transition-all duration-700 animate-drift relative overflow-hidden">
            <div className="relative aspect-square w-full rounded-4xl overflow-hidden bg-black/40">
                {isUnlocked ? (
                    <>
                        <Image
                            src={resolveIpfs(capsule.tokenURI || capsule.metadata.image || "")}
                            alt={capsule.metadata.name || "Capsule Image"}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            unoptimized
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-6 space-y-2">
                             <h4 className="text-white font-black uppercase text-sm tracking-tighter neon-gold temporal-font">
                                 {capsule.metadata.name || `Capsule #${capsule.tokenId}`}
                             </h4>
                             <p className="text-white/60 text-[10px] font-serif italic line-clamp-2 leading-relaxed">
                                 &ldquo;{capsule.metadata.properties?.message || capsule.metadata.description}&rdquo;
                             </p>
                        </div>
                        <div className="absolute top-4 right-4 bg-chrono-gold/90 text-black text-[9px] font-black uppercase px-3 py-1 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                            REVEALED
                        </div>
                    </>
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-6 text-center bg-radial-gradient from-chrono-gold/5 via-transparent to-transparent">
                        <div className="relative">
                            <div className="w-20 h-20 border border-chrono-gold/20 rounded-full animate-gear"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-3xl animate-pulse grayscale group-hover:grayscale-0 transition-all">🔒</span>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-chrono-gold/60 font-black uppercase text-[10px] tracking-[0.4em]">Locked Moment</h4>
                            <p className="text-[14px] font-mono text-white/90 font-bold animate-blink tracking-tighter">
                                {timeLeft}
                            </p>
                        </div>
                        <div className="text-[8px] text-white/20 uppercase tracking-[0.2em] font-mono leading-relaxed max-w-[150px] mx-auto">
                            Metadata hidden until the future calls this moment back to light.
                        </div>
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col space-y-4">
                <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-[0.2em] font-bold">
                    <span className="text-white/30">Owner</span>
                    <span className="text-chrono-gold/50">{capsule.owner.slice(0,6)}...{capsule.owner.slice(-4)}</span>
                </div>
                <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-[0.2em] font-bold">
                    <span className="text-white/30">ID</span>
                    <span className="text-chrono-gold/50">TCAP_{capsule.tokenId}</span>
                </div>
            </div>
        </div>
    );
};

export default TimeCapsuleCard;
