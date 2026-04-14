export interface CapsuleMetadata {
    name?: string;
    description?: string;
    image?: string;
    locked?: boolean;
    attributes?: {
        trait_type: string;
        value: string;
    }[];
    properties?: {
        message?: string;
        unlock_timestamp?: number;
    };
}

export interface TimeCapsule {
    tokenId: number;
    tokenURI: string;
    owner: string;
    unlockTime: number;
    isUnlocked: boolean;
    metadata: CapsuleMetadata;
}


export interface CapsuleActionResponse {
    imageUri: string;
    tokenUri: string;
}


