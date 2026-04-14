import { ethers } from "ethers";
import { timeCapsuleNFTAbi } from "./abi";

export const CONTRACT_ADDRESS = "0xC291B137C1B22849e89DC723084330Ed7Cb27C6d";
const NERO_RPC = "https://rpc-testnet.nerochain.io";

export const getContract = async (signerOrProvider: ethers.Signer | ethers.Provider) => {
    return new ethers.Contract(CONTRACT_ADDRESS, timeCapsuleNFTAbi, signerOrProvider);
};

export const mintTimeCapsule = async (tokenURI: string, unlockTimestamp: number) => {
    if (typeof window === "undefined" || !window.ethereum) throw new Error("Wallet not found");

    const provider = new ethers.BrowserProvider(window.ethereum);
    const network = await provider.getNetwork();

    // Nero Chain Testnet — Chain ID: 689 (0x2B1)
    if (network.chainId !== BigInt(689)) {
        throw new Error("Incorrect Temporal Frequency. Please switch your wallet to the Nero Chain Testnet.");
    }

    const signer = await provider.getSigner();
    const contract = await getContract(signer);

    // Using BigInt for the timestamp to ensure precision
    // And adding a manual gasLimit as a buffer for the Nero Chain node
    const tx = await contract.mintTimeCapsule(tokenURI, BigInt(unlockTimestamp), {
        gasLimit: 300000
    });

    return await tx.wait();
};

export const fetchAllCapsules = async () => {
    const provider = new ethers.JsonRpcProvider(NERO_RPC);
    const contract = await getContract(provider);

    const totalCounter = await contract.tokenCounter();
    const total = Number(totalCounter);
    const capsules = [];

    const resolveIpfs = (uri: string) => {
        if (!uri) return "";
        if (uri.startsWith("ipfs://")) {
            return `https://gateway.pinata.cloud/ipfs/${uri.replace("ipfs://", "")}`;
        }
        return uri;
    };

    for (let i = 0; i < total; i++) {
        try {
            const isUnlocked = await contract.isUnlocked(i);
            const unlockTime = await contract.unlockTime(i);
            const owner = await contract.ownerOf(i);

            let metadata = { name: `Capsule #${i}`, description: "Locked Moment", locked: true };
            let uri = "";

            if (isUnlocked) {
                uri = await contract.tokenURI(i);
                const res = await fetch(resolveIpfs(uri));
                if (res.ok) {
                    metadata = await res.json();
                }
            }

            capsules.push({
                tokenId: i,
                tokenURI: uri,
                owner,
                unlockTime: Number(unlockTime),
                isUnlocked,
                metadata
            });
        } catch (e) {
            console.error(`Error fetching capsule ${i}:`, e);
        }
    }

    return capsules.reverse();
};


