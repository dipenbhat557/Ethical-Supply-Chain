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

  useEffect(() => {
    checkConnection();
  }, []);

  async function checkConnection() {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      const accounts = await (window as any).ethereum.request({ method: "eth_accounts" });
      if (accounts.length > 0) {
        await connect();
      }
    }
  }

  async function connect() {
    try {
      setLoading(true);
      if (typeof window === "undefined" || !(window as any).ethereum) {
        alert("Please install MetaMask!");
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
      alert("Failed to connect wallet");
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
      const provider = await getProvider();
      if (!provider) return;

      const contract = getContract(provider);
      const participant = await contract.getParticipant(address);
      const roleNames = ["None", "Supplier", "Manufacturer", "Auditor"];
      
      setUserRole({
        role: roleNames[Number(participant.role)],
        name: participant.name,
        stake: ethers.formatEther(participant.stake),
        active: participant.active,
      });
    } catch (error) {
      console.error("Failed to fetch user role:", error);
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

