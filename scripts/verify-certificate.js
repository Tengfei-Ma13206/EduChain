import 'dotenv/config';
import { ethers } from "ethers";
import { createRequire } from "module";
const require = createRequire(import.meta.url);

async function main() {
    const contractAddress = "0x535F0cD530FeA6aF88A8bdA289E213fe996f3717";
    const contractABI = require('../artifacts/contracts/EduChain.sol/EduChain.json').abi;

    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
    const contract = new ethers.Contract(contractAddress, contractABI, provider);

    const tokenId = 1;
    const imageHash = "0x2aead9df4125b8a768692ff3c97f9fd086994d26fb6564bdd5f4e4752488a794";

    console.log(`Verifying certificate with tokenId: ${tokenId}...`);
    const isValid = await contract.verify(tokenId, imageHash);

    if (isValid) {
        console.log("Verification successful: The certificate is valid.");
    } else {
        console.log("Verification failed: The certificate is not valid or the hash does not match.");
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});