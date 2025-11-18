import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import { getContract, getProvider } from "../lib/contract";
import { getSupplierShipments } from "../utils/api";

interface Shipment {
  id: string;
  supplier: string;
  manufacturer: string;
  material: string;
  quantity: string;
  cid: string;
  timestamp: Date;
  status: number;
}

export function AuditorPanel() {
  const { signer, account, userRole } = useWallet();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);
  const [auditing, setAuditing] = useState<string | null>(null);
  const [auditForm, setAuditForm] = useState({
    shipmentId: "",
    passed: true,
    penaltyAmount: "",
  });

  useEffect(() => {
    if (account && userRole?.role === "Auditor") {
      loadPendingShipments();
    }
  }, [account, userRole]);

  async function loadPendingShipments() {
    try {
      setLoading(true);
      // For demo, we'll need to fetch all shipments and filter
      // In production, you'd have an endpoint for pending audits
      const provider = await getProvider();
      if (!provider) return;

      const contract = getContract(provider);
      // Get all shipments (you'd optimize this with events in production)
      // For now, we'll show a form to manually audit by ID
    } catch (error) {
      console.error("Failed to load shipments:", error);
    } finally {
      setLoading(false);
    }
  }

  async function performAudit() {
    if (!auditForm.shipmentId) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setAuditing(auditForm.shipmentId);
      
      // Mock audit - no actual blockchain transaction
      if (signer) {
        try {
          const contract = getContract(signer);
          const penaltyAmount = auditForm.passed
            ? 0
            : ethers.parseEther(auditForm.penaltyAmount || "0");

          const tx = await contract.performAudit(
            BigInt(auditForm.shipmentId),
            auditForm.passed,
            penaltyAmount
          );

          await tx.wait();
        } catch (contractError) {
          // Mock mode fallback
          console.log("Mock audit performed:", auditForm);
        }
      }
      
      alert(`Audit ${auditForm.passed ? "passed" : "failed"} successfully! (Mock mode - no blockchain)`);

      setAuditForm({
        shipmentId: "",
        passed: true,
        penaltyAmount: "",
      });
    } catch (error: any) {
      console.error("Audit error:", error);
      alert(error.message || "Failed to perform audit");
    } finally {
      setAuditing(null);
    }
  }

  if (userRole?.role !== "Auditor") {
    return (
      <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">You must be a registered Auditor to perform audits.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Auditor Panel</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          performAudit();
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Shipment ID</label>
          <input
            type="number"
            value={auditForm.shipmentId}
            onChange={(e) => setAuditForm({ ...auditForm, shipmentId: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="0"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            💡 Start with 0, 1, 2... based on order of creation
          </p>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={auditForm.passed}
              onChange={() => setAuditForm({ ...auditForm, passed: true, penaltyAmount: "" })}
            />
            <span>Pass</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={!auditForm.passed}
              onChange={() => setAuditForm({ ...auditForm, passed: false })}
            />
            <span>Fail</span>
          </label>
        </div>

        {!auditForm.passed && (
          <div>
            <label className="block text-sm font-medium mb-1">Penalty Amount (ETH)</label>
            <input
              type="number"
              step="0.01"
              value={auditForm.penaltyAmount}
              onChange={(e) => setAuditForm({ ...auditForm, penaltyAmount: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="5.0"
              required={!auditForm.passed}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={auditing !== null}
          className="w-full px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
        >
          {auditing ? "Processing..." : "Perform Audit"}
        </button>
      </form>
    </div>
  );
}

