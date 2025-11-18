import { ethers } from "ethers";
import config from "../config/index.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let contract: ethers.Contract | null = null;
let provider: ethers.Provider | null = null;

export async function getContract() {
  if (contract) return contract;

  provider = new ethers.JsonRpcProvider(config.rpcUrl);
  
  // For now, we'll need to load ABI from artifacts after compilation
  // In production, you'd store this in a config or load from artifacts
  const artifactsPath = path.join(__dirname, "../../artifacts/contracts/EthicalSupply.sol/EthicalSupply.json");
  
  let abi: any[] = [];
  if (fs.existsSync(artifactsPath)) {
    const artifacts = JSON.parse(fs.readFileSync(artifactsPath, "utf-8"));
    abi = artifacts.abi;
  }

  if (!config.contractAddress) {
    throw new Error("CONTRACT_ADDRESS not set in environment variables");
  }

  contract = new ethers.Contract(config.contractAddress, abi, provider);
  return contract;
}

export function getProvider() {
  if (!provider) {
    provider = new ethers.JsonRpcProvider(config.rpcUrl);
  }
  return provider;
}

