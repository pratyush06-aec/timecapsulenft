import { NextResponse } from "next/server";
import { ethers } from "ethers";
import { timeCapsuleNFTAbi } from "@/lib/abi";
import { CapsuleMetadata } from "@/lib/types";

export const CONTRACT_ADDRESS = "0xC291B137C1B22849e89DC723084330Ed7Cb27C6d";
const NERO_RPC = "https://rpc-testnet.nerochain.io";
const PINATA_GATEWAY = "https://gateway.pinata.cloud/ipfs";

function resolveIpfs(uri: string): string {
    if (!uri) return "";
    if (uri.startsWith("ipfs://")) {
        return `${PINATA_GATEWAY}/${uri.replace("ipfs://", "")}`;
    }
    return uri;
}

export async function GET() {
    try {
        const provider = new ethers.JsonRpcProvider(NERO_RPC);
        const contract = new ethers.Contract(CONTRACT_ADDRESS, timeCapsuleNFTAbi, provider);

        const totalCounter = await contract.tokenCounter();
        const totalSlice = Number(totalCounter);

        if (totalSlice === 0) {
            return NextResponse.json({ capsules: [] });
        }

        const ids = Array.from({ length: totalSlice }, (_, i) => i);
        const now = Math.floor(Date.now() / 1000);

        const capsules = await Promise.all(
            ids.map(async (tokenId) => {
                try {
                    const [tokenURI, owner, unlockTime] = await Promise.all([
                        contract.tokenURI(tokenId),
                        contract.ownerOf(tokenId),
                        contract.unlockTime(tokenId),
                    ]);

                    const isUnlocked = now >= Number(unlockTime);
                    let metadata: CapsuleMetadata = {};
                    const metadataUrl = resolveIpfs(tokenURI as string);

                    if (metadataUrl && !metadataUrl.includes("placeholder")) {
                        try {
                            const res = await fetch(metadataUrl, {
                                next: { revalidate: 3600 },
                            });
                            if (res.ok) {
                                metadata = await res.json();
                            }
                        } catch (err) {
                            console.error(`Metadata fetch error for capsule ${tokenId}:`, err);
                        }
                    }

                    return {
                        tokenId: Number(tokenId),
                        tokenURI: tokenURI as string,
                        owner: owner as string,
                        unlockTime: Number(unlockTime),
                        isUnlocked,
                        metadata: {
                            ...metadata,
                            image: resolveIpfs(metadata.image || ""),
                        },
                    };
                } catch (err) {
                    console.error(`Error fetching capsule ${tokenId}:`, err);
                    return null;
                }
            })
        );

        const validCapsules = capsules.filter(Boolean).reverse();

        return NextResponse.json({ capsules: validCapsules });
    } catch (err) {
        console.error("Feed API error:", err);
        return NextResponse.json(
            { error: "Failed to synchronize with temporal ledger" },
            { status: 500 }
        );
    }
}


