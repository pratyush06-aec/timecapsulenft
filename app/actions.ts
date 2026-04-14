"use server";

import axios from "axios";
import { CapsuleActionResponse } from "@/lib/types";

const STABILITY_API_KEY = process.env.NEXT_STABILITY_API;
const PINATA_JWT = process.env.NEXT_PINATA_JWT;

/**
 * Single server action that:
 * 1. Generates symbolic Time Capsule art via Stability AI
 * 2. Uploads image to IPFS via Pinata
 * 3. Uploads metadata to IPFS via Pinata
 * 4. Returns tokenURI
 */
export async function forgeTimeCapsule(
    message: string,
    style: string,
    unlockTimestamp: number
): Promise<CapsuleActionResponse> {
    if (!STABILITY_API_KEY) throw new Error("Stability API Key is missing");
    if (!PINATA_JWT) throw new Error("Pinata JWT is missing");

    // Step 1: Generate image via Stability AI
    let base64Image: string;
    try {
        const engineId = "stable-diffusion-xl-1024-v1-0";
        const url = `https://api.stability.ai/v1/generation/${engineId}/text-to-image`;

        const response = await axios.post(
            url,
            {
                text_prompts: [
                    {
                        text: `A symbolic, ornate futuristic time capsule floating in a cosmic temporal void, ${style} aesthetic, intricate chronometers, glowing essence of memories trapped inside, cinematic lighting, 8k resolution, ethereal atmosphere, concept art, artistic representation of time being locked.`,
                        weight: 1,
                    },
                    {
                        text: "people, faces, animals, blurry, low quality, distorted, text, watermark, messy, realistic photos",
                        weight: -1
                    }
                ],
                cfg_scale: 8,
                height: 1024,
                width: 1024,
                steps: 40,
                samples: 1,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${STABILITY_API_KEY}`,
                },
            }
        );

        if (response.status !== 200) {
            throw new Error(`Stability AI Error: ${response.statusText}`);
        }

        base64Image = response.data.artifacts[0].base64;
    } catch (error: unknown) {
        console.error("AI Generation failed:", error);
        throw new Error("The Temporal Forge failed to synthesize your capsule. Try again.");
    }

    // Step 2 & 3: Upload image and metadata to IPFS
    try {
        const imageBuffer = Buffer.from(base64Image, "base64");
        const formData = new FormData();
        const blob = new Blob([imageBuffer], { type: "image/png" });
        formData.append("file", blob, "time-capsule.png");
        formData.append("pinataMetadata", JSON.stringify({ name: `TimeCapsule-${Date.now()}` }));

        const imgRes = await axios.post(
            "https://api.pinata.cloud/pinning/pinFileToIPFS",
            formData,
            {
                headers: {
                    Authorization: `Bearer ${PINATA_JWT}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        const imageUri = `ipfs://${imgRes.data.IpfsHash}`;

        // Upload metadata JSON to Pinata
        const metadata = {
            name: `Locked Moment #${Date.now().toString().slice(-4)}`,
            description: "A moment in time, locked until the future calls.",
            image: imageUri,
            attributes: [
                { trait_type: "Aesthetic", value: style },
                { trait_type: "Unlock Date", value: new Date(unlockTimestamp * 1000).toLocaleString() },
                { trait_type: "Status", value: "Locked" },
                { trait_type: "Content Type", value: "Secret Message" }
            ],
            // The message is stored in the metadata, but hidden by the contract until unlock
            properties: {
                message: message,
                unlock_timestamp: unlockTimestamp
            }
        };

        const jsonRes = await axios.post(
            "https://api.pinata.cloud/pinning/pinJSONToIPFS",
            metadata,
            {
                headers: {
                    Authorization: `Bearer ${PINATA_JWT}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return {
            imageUri,
            tokenUri: `ipfs://${jsonRes.data.IpfsHash}`,
        };
    } catch (error: unknown) {
        console.error("IPFS Upload failed:", error);
        throw new Error("Failed to anchor your capsule in the temporal stream (IPFS).");
    }
}


