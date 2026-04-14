import { ethers } from "ethers";

export const NERO_CHAIN_ID = "0x2B1"; // 689 decimal — Nero Chain Testnet
export const NERO_CHAIN_NAME = "Nero Chain Testnet";
export const NERO_RPC_URL = "https://rpc-testnet.nerochain.io";
export const NERO_SYMBOL = "NERO";
export const NERO_EXPLORER = "https://testnet.neroscan.io";

export const normalizeChainId = (id: string | number | bigint): string => {
  if (typeof id === 'string' && id.startsWith('0x')) {
    return id.toLowerCase();
  }
  return `0x${BigInt(id).toString(16)}`.toLowerCase();
};

export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error("No crypto wallet found. Please install MetaMask.");
  }

  try {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    return { provider, signer, address };
  } catch (error: unknown) {
    console.error("Wallet connection error:", error);
    throw error;
  }
};

export const getProvider = () => {
    if (typeof window !== "undefined" && window.ethereum) {
        return new ethers.BrowserProvider(window.ethereum);
    }
    return new ethers.JsonRpcProvider(NERO_RPC_URL);
};

export const getSigner = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    return await provider.getSigner();
};

export const getAddress = async () => {
    const signer = await getSigner();
    return await signer.getAddress();
};

export const truncateAddress = (address: string) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
