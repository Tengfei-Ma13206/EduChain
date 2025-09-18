import 'dotenv/config';
import { ethers } from "ethers";
import { createRequire } from "module";
const require = createRequire(import.meta.url);


async function main() {
    const contractAddress = "0x535F0cD530FeA6aF88A8bdA289E213fe996f3717";
    const contractABI = require('../artifacts/contracts/EduChain.sol/EduChain.json').abi;

    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
    const wallet = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY, provider);
    const contract = new ethers.Contract(contractAddress, contractABI, wallet);

    const studentAddress = process.env.STUDENT_ADDRESS;
    const tokenId = 1;
    const imageHash = "0x2aead9df4125b8a768692ff3c97f9fd086994d26fb6564bdd5f4e4752488a794";

    console.log("Issuing certificate...");
    const tx = await contract.issue(studentAddress, tokenId, imageHash);
    console.log("Transaction sent, waiting for confirmation...");
    await tx.wait();
    console.log(`Transaction confirmed! Hash: ${tx.hash}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});