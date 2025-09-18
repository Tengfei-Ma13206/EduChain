import { keccak256 } from "ethers";
import fs from "fs";
import path from "path";

async function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Please provide a file path as an argument.");
    process.exit(1);
  }

  const absolutePath = path.resolve(filePath);
  if (!fs.existsSync(absolutePath)) {
    console.error(`File not found at: ${absolutePath}`);
    process.exit(1);
  }

  const fileBuffer = fs.readFileSync(absolutePath);
  const hash = keccak256(fileBuffer);

  console.log(`The keccak256 hash of the file is: ${hash}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});