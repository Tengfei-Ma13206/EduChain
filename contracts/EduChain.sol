// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract EduChain is ERC721, Ownable {
    using Strings for uint256;

    mapping(uint256 => string) private _tokenHashes;

    constructor() ERC721("EduChain", "EDU") Ownable(msg.sender) {}

    function _update(address to, uint256 tokenId, address auth)
        internal
        override(ERC721)
        returns (address)
    {
        if (_ownerOf(tokenId) != address(0)) {
            require(to == address(0), "EduChain: token is not transferable");
        }
        return super._update(to, tokenId, auth);
    }

    function issue(address student, uint256 tokenId, string calldata imageHash) public onlyOwner {
        _safeMint(student, tokenId);
        _tokenHashes[tokenId] = imageHash;
    }

    function verify(uint256 tokenId, string calldata imageHash) public view returns (bool) {
        string memory storedHash = _tokenHashes[tokenId];
        return keccak256(abi.encodePacked(storedHash)) == keccak256(abi.encodePacked(imageHash));
    }

    function getStudent(uint256 tokenId) public view returns (address) {
        return ownerOf(tokenId);
    }

    function getTokenHash(uint256 tokenId) public view returns (string memory) {
        return _tokenHashes[tokenId];
    }
}