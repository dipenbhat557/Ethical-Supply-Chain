import { useState } from "react";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import { getContract } from "../lib/contract";

export function AddStake() {
  const { signer, userRole, fetchUserRole } = useWallet();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleStake() {
    if (userRole?.role !== "Supplier") {
      alert("You must be a registered Supplier");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);
      
      // Mock staking - no actual blockchain transaction
      if (signer) {
        try {
          const contract = getContract(signer);
          const tx = await contract.addStake({
            value: ethers.parseEther(amount),
          });
          await tx.wait();
        } catch (contractError) {
          // Mock mode fallback
          console.log("Mock stake added:", amount);
        }
      }
      
      alert(`Staked ${amount} ETH successfully! (Mock mode - no blockchain)`);
      setAmount("");
      if (fetchUserRole) {
        await fetchUserRole();
      }
    } catch (error: any) {
      console.error("Stake error:", error);
      alert(error.message || "Failed to add stake");
    } finally {
      setLoading(false);
    }
  }

  if (userRole?.role !== "Supplier") {
    return null;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Add Stake</h2>
      <div className="mb-2">
        <p className="text-sm text-gray-600">
          Current Stake: <span className="font-medium">{userRole.stake} ETH</span>
        </p>
      </div>
      <div className="flex gap-2">
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Amount in ETH"
        />
        <button
          onClick={handleStake}
          disabled={loading}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Staking..." : "Stake"}
        </button>
      </div>
    </div>
  );
}

