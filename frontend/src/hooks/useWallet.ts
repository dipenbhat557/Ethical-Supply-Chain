import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { getProvider, getContract } from "../lib/contract";

interface UserRole {
  role: string;
  name: string;
  stake: string;
  active: boolean;
}

export function useWallet() {
  const [account, setAccount] = useState<string | null>(null);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);

  async function checkConnection() {
    if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).ethereum) {
      const ethereum = (window as unknown as Record<string, unknown>).ethereum as { request: (args: { method: string }) => Promise<string[]> };
      const accounts = await ethereum.request({ method: "eth_accounts" });
      if (accounts.length > 0) {
        await connect();
      }
    }
  }

  useEffect(() => {
    checkConnection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function connect() {
    try {
      setLoading(true);
      
      // Mock mode - use demo address if MetaMask not available
      if (typeof window === "undefined" || !(window as unknown as Record<string, unknown>).ethereum) {
        console.log("MetaMask not available, using mock wallet");
        const mockAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";
        const mockProvider = await getProvider();
        
        setProvider(mockProvider);
        setAccount(mockAddress);
        await fetchUserRole(mockAddress);
        setLoading(false);
        return;
      }

      const provider = await getProvider();
      if (!provider) {
        throw new Error("No provider");
      }

      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setProvider(provider);
      setSigner(signer);
      setAccount(address);

      // Fetch user role
      await fetchUserRole(address);
    } catch (error) {
      console.error("Connection error:", error);
      // Fallback to mock mode
      const mockAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";
      setAccount(mockAddress);
      await fetchUserRole(mockAddress);
    } finally {
      setLoading(false);
    }
  }

  async function disconnect() {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setUserRole(null);
  }

  async function fetchUserRole(address: string) {
    try {
      // Try API first, fallback to mock if needed
      try {
        const userData = await fetch(`http://localhost:3000/api/users/${address}`).then(r => r.json());
        setUserRole({
          role: userData.role || "None",
          name: userData.name || "",
          stake: userData.stake || "0",
          active: userData.active !== false,
        });
      } catch {
        // Fallback: fetch from mock contract via API
        const provider = await getProvider();
        if (!provider) return;

        const contract = getContract(provider);
        const participant = await contract.getParticipant(address);
        const roleNames = ["None", "Supplier", "Manufacturer", "Auditor"];
        
        setUserRole({
          role: roleNames[Number(participant.role)] || "None",
          name: participant.name || "",
          stake: typeof participant.stake === "string" ? participant.stake : ethers.formatEther(participant.stake || 0),
          active: participant.active !== false,
        });
      }
    } catch (error) {
      console.error("Failed to fetch user role:", error);
      // Set default mock role
      setUserRole({
        role: "Supplier",
        name: "Demo User",
        stake: "10.0",
        active: true,
      });
    }
  }

  return {
    account,
    provider,
    signer,
    userRole,
    loading,
    connect,
    disconnect,
    fetchUserRole: () => account && fetchUserRole(account),
  };
}

