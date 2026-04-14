"use client";

import React from "react";
import Image from "next/image";

interface TimeCapsulePreviewProps {
    imageUri: string;
    style: string;
    message: string;
    unlockDate: string;
    onConfirm: () => void;
    onDiscard: () => void;
    isSealing: boolean;
}

const TimeCapsulePreview = ({
    imageUri,
    style,
    message,
    unlockDate,
    onConfirm,
    onDiscard,
    isSealing,
}: TimeCapsulePreviewProps) => {
    const resolveIpfs = (uri: string) => {
        if (!uri) return "";
        if (uri.startsWith("ipfs://")) {
            return `https://gateway.pinata.cloud/ipfs/${uri.replace("ipfs://", "")}`;
        }
        return uri;
    };

    const imageUrl = resolveIpfs(imageUri);

    return (
        <div className="glass p-1.5 rounded-[3rem] border-chrono-gold/30 glow-chrono animate-chrono relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-chrono-gold/40 m-4 rounded-tl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-chrono-gold/40 m-4 rounded-br-3xl"></div>

            <div className="relative aspect-square w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                <Image
                    src={imageUrl}
                    alt="Temporal Manifestation"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    unoptimized
                />
                
                {/* Overlay Branding */}
                <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-10 space-y-6">
                    <div className="flex items-center gap-4">
                        <span className="px-4 py-2 bg-chrono-gold text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-[0_0_20px_rgba(212,175,55,0.5)] font-mono">
                            STYLE: {style}
                        </span>
                        <div className="flex-1 h-px bg-linear-to-r from-chrono-gold/40 to-transparent"></div>
                    </div>
                    
                    <div className="space-y-4">
                        <p className="text-white/90 font-serif italic text-2xl leading-relaxed line-clamp-2">
                            &ldquo;{message}&rdquo;
                        </p>
                        <div className="flex items-center gap-3 text-chrono-gold/60 font-mono text-[10px] uppercase tracking-widest font-bold">
                            <span className="animate-blink">⌛</span> UNLOCKS: {new Date(unlockDate).toLocaleString()}
                        </div>
                    </div>
                </div>

                {isSealing && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 z-30">
                        <div className="relative">
                            <div className="w-24 h-24 border-2 border-chrono-gold/20 rounded-full animate-gear"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-chrono-gold/20 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                        <div className="text-center space-y-2">
                            <h3 className="text-chrono-gold font-black uppercase tracking-[0.5em] text-sm animate-chrono">Sealing Temporal Capsule</h3>
                            <p className="text-[10px] text-foreground/40 font-mono uppercase tracking-[0.3em] font-bold">Anchoring Metadata on Nero Chain</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-10 space-y-8">
                <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter neon-gold temporal-font">Manifestation Refined</h3>
                    <p className="text-xs text-foreground/40 leading-relaxed font-sans font-bold">
                        The temporal image has been synthesized correctly. Once sealed, this moment will be hidden until the chosen date.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <button
                        onClick={onDiscard}
                        disabled={isSealing}
                        className="py-5 glass border border-white/5 text-white/40 font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl hover:bg-white/10 hover:text-white transition-all disabled:opacity-30 active:scale-95"
                    >
                        ✗ Dissolve
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isSealing}
                        className="py-5 bg-linear-to-r from-chrono-gold via-temporal-purple to-nebula-blue text-white font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all active:scale-95 disabled:opacity-30 relative overflow-hidden"
                    >
                        ✦ Seal Capsule
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TimeCapsulePreview;
