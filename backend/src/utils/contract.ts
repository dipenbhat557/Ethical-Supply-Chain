// Mock contract implementation - no actual blockchain connection
import config from "../config/index.js";

// Mock data storage
const mockParticipants: Map<string, any> = new Map();
const mockShipments: Map<number, any> = new Map();
let nextShipmentId = 0;

export async function getContract() {
  // Return mock contract interface
  return {
    getParticipant: async (address: string) => {
      const participant = mockParticipants.get(address.toLowerCase()) || {
        role: 0, // None
        name: "",
        stake: "0",
        active: false,
      };
      return participant;
    },
    getShipment: async (id: number) => {
      return mockShipments.get(id) || null;
    },
    getSupplierShipments: async (address: string) => {
      const shipments: number[] = [];
      for (const [id, shipment] of mockShipments.entries()) {
        if (shipment.supplier.toLowerCase() === address.toLowerCase()) {
          shipments.push(id);
        }
      }
      return shipments;
    },
    getManufacturerShipments: async (address: string) => {
      const shipments: number[] = [];
      for (const [id, shipment] of mockShipments.entries()) {
        if (shipment.manufacturer.toLowerCase() === address.toLowerCase()) {
          shipments.push(id);
        }
      }
      return shipments;
    },
    createShipment: async (manufacturer: string, material: string, quantity: bigint, cid: string) => {
      const id = nextShipmentId++;
      // In real implementation, supplier comes from msg.sender - for mock, use default
      const supplierAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"; // Default mock supplier
      const shipment = {
        id: BigInt(id),
        supplier: supplierAddress,
        manufacturer,
        material,
        quantity,
        cid,
        timestamp: BigInt(Math.floor(Date.now() / 1000)),
        status: 0, // Created
      };
      mockShipments.set(id, shipment);
      return { hash: `0x${Math.random().toString(16).slice(2)}`, wait: async () => {} };
    },
    addStake: async (options: { value: bigint }) => {
      return { hash: `0x${Math.random().toString(16).slice(2)}`, wait: async () => {} };
    },
    performAudit: async (shipmentId: number, passed: boolean, penaltyAmount: bigint) => {
      const shipment = mockShipments.get(shipmentId);
      if (shipment) {
        shipment.status = passed ? 1 : 2; // Passed or Failed
      }
      return { hash: `0x${Math.random().toString(16).slice(2)}`, wait: async () => {} };
    },
    registerParticipant: async (address: string, role: number, name: string) => {
      mockParticipants.set(address.toLowerCase(), {
        role,
        name,
        stake: "0",
        active: true,
      });
      return { hash: `0x${Math.random().toString(16).slice(2)}`, wait: async () => {} };
    },
  };
}

export function getProvider() {
  // Return mock provider
  return {
    getSigner: () => ({
      getAddress: async () => "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb", // Mock address
    }),
    send: async () => {},
  };
}

// Mock helper functions for registration
export function mockRegisterParticipant(address: string, role: number, name: string) {
  mockParticipants.set(address.toLowerCase(), {
    role,
    name,
    stake: "0",
    active: true,
  });
}

export function mockSetSupplierStake(address: string, stake: string) {
  const participant = mockParticipants.get(address.toLowerCase());
  if (participant) {
    participant.stake = stake;
  }
}

// Initialize with some mock data for demo
mockRegisterParticipant("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb", 1, "Supplier Co"); // Supplier
mockSetSupplierStake("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb", "10000000000000000000"); // 10 ETH
mockRegisterParticipant("0x8ba1f109551bD432803012645Hac136c2223DE01", 2, "Manufacturer Co"); // Manufacturer
mockRegisterParticipant("0x1234567890123456789012345678901234567890", 3, "Auditor Co"); // Auditor
