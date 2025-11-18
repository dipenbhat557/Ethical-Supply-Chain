import { config } from "dotenv";
config();

export default {
  port: process.env.PORT || 3000,
  contractAddress: process.env.CONTRACT_ADDRESS || "MOCK_CONTRACT",
  rpcUrl: process.env.RPC_URL || "http://127.0.0.1:8545",
  privateKey: process.env.PRIVATE_KEY || "",
  uploadDir: process.env.UPLOAD_DIR || "./uploads",
  ipfsGateway: process.env.IPFS_GATEWAY || "https://ipfs.io/ipfs/",
};

