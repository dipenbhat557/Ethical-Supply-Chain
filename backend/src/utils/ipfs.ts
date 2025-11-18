import fs from "fs";
import path from "path";
import crypto from "crypto";
import config from "../config/index.js";

// Simple file storage for prototype (can be replaced with actual IPFS client)
// For production, use web3.storage or pinata.cloud

export async function uploadToIPFS(file: Express.Multer.File): Promise<string> {
  // For prototype: store file locally and generate a hash as CID
  // In production, upload to actual IPFS service
  const fileHash = crypto.createHash("sha256").update(file.buffer).digest("hex");
  const cid = `Qm${fileHash.substring(0, 44)}`; // Simulate IPFS CID format
  
  // Store file in uploads directory
  const uploadDir = path.resolve(config.uploadDir);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  
  const filePath = path.join(uploadDir, `${cid}-${file.originalname}`);
  fs.writeFileSync(filePath, file.buffer);
  
  return cid;
}

export function getFileFromIPFS(cid: string): string | null {
  // For prototype: retrieve from local storage
  const uploadDir = path.resolve(config.uploadDir);
  const files = fs.readdirSync(uploadDir);
  
  const file = files.find((f) => f.startsWith(cid));
  if (file) {
    return path.join(uploadDir, file);
  }
  
  return null;
}

export function getIPFSUrl(cid: string): string {
  return `${config.ipfsGateway}${cid}`;
}

