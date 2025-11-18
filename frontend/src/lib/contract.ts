import { ethers } from "ethers";

export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "";

export const CONTRACT_ABI = [
  "function registerParticipant(address who, uint8 r, string calldata name) external",
  "function addStake() external payable",
  "function createShipment(address manufacturer, string calldata material, uint256 quantity, string calldata cid) external",
  "function performAudit(uint256 shipmentId, bool passed, uint256 penaltyAmount) external",
  "function getShipment(uint256 id) external view returns (tuple(uint256 id, address supplier, address manufacturer, string material, uint256 quantity, string cid, uint256 timestamp, uint8 status))",
  "function getSupplierShipments(address supplier) external view returns (uint256[] memory)",
  "function getManufacturerShipments(address manufacturer) external view returns (uint256[] memory)",
  "function getParticipant(address who) external view returns (tuple(uint8 role, string name, uint256 stake, bool active))",
  "event ParticipantRegistered(address indexed who, uint8 role, string name)",
  "event StakeAdded(address indexed supplier, uint256 amount, uint256 newStake)",
  "event ShipmentCreated(uint256 indexed id, address indexed supplier, address indexed manufacturer, string material, string cid)",
  "event AuditPerformed(uint256 indexed id, address indexed auditor, bool passed, uint256 penalty)",
];

export function getContract(signerOrProvider: ethers.Provider | ethers.Signer) {
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
}

export async function getProvider(): Promise<ethers.BrowserProvider | null> {
  if (typeof window !== "undefined" && (window as any).ethereum) {
    return new ethers.BrowserProvider((window as any).ethereum);
  }
  return null;
}

