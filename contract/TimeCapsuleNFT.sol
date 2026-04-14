// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

// OpenZeppelin imports (Remix-compatible)
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.3/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.3/contracts/access/Ownable.sol";

contract TimeCapsuleNFT is ERC721URIStorage, Ownable {
    
    uint256 public tokenCounter;

    // Time-lock mappings
    mapping(uint256 => uint256) public unlockTime;
    mapping(uint256 => string) private lockedTokenURIs;

    // Optional placeholder URI (can be empty or generic metadata)
    string private constant PLACEHOLDER_URI = "";

    constructor() ERC721("TimeCapsuleNFT", "TCAP") {
        tokenCounter = 0;
    }

    function mintTimeCapsule(
        string memory _tokenURI,
        uint256 _unlockTimestamp
    ) public returns (uint256) {
        require(_unlockTimestamp > block.timestamp, "Unlock time must be in future");

        uint256 tokenId = tokenCounter;

        _safeMint(msg.sender, tokenId);

        lockedTokenURIs[tokenId] = _tokenURI;
        unlockTime[tokenId] = _unlockTimestamp;

        tokenCounter++;

        return tokenId;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "Token does not exist");

        if (block.timestamp < unlockTime[tokenId]) {
            return PLACEHOLDER_URI;
        }

        return lockedTokenURIs[tokenId];
    }

    function isUnlocked(uint256 tokenId) public view returns (bool) {
        require(_exists(tokenId), "Token does not exist");
        return block.timestamp >= unlockTime[tokenId];
    }
}