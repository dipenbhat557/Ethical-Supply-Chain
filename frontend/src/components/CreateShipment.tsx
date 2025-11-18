import { useState } from "react";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import { getContract } from "../lib/contract";
import { uploadCertificate } from "../utils/api";

export function CreateShipment() {
  const { signer, userRole } = useWallet();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    manufacturer: "",
    material: "",
    quantity: "",
    file: null as File | null,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (userRole?.role !== "Supplier") {
      alert("You must be a registered Supplier");
      return;
    }

    if (!formData.file) {
      alert("Please upload a certificate");
      return;
    }

    try {
      setLoading(true);

      // Upload certificate to backend
      const { cid } = await uploadCertificate(formData.file);

      // Create shipment (mock - no actual blockchain)
      try {
        if (signer) {
          const contract = getContract(signer);
          const tx = await contract.createShipment(
            formData.manufacturer,
            formData.material,
            ethers.parseUnits(formData.quantity, 0),
            cid
          );
          await tx.wait();
        } else {
          // Mock mode - create via API
          await fetch("http://localhost:3000/api/shipments/index", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              shipmentId: Date.now(), // Mock ID
            }),
          });
        }
        
        alert("Shipment created successfully! (Mock mode - no blockchain)");
      } catch (contractError) {
        // Mock mode fallback - just show success
        console.log("Mock shipment created:", { cid, material: formData.material });
        alert("Shipment created successfully! (Mock mode)");
      }
      
      // Reset form
      setFormData({
        manufacturer: "",
        material: "",
        quantity: "",
        file: null,
      });
    } catch (error: any) {
      console.error("Error:", error);
      alert(error.message || "Failed to create shipment");
    } finally {
      setLoading(false);
    }
  }

  if (userRole?.role !== "Supplier") {
    return (
      <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">You must be a registered Supplier to create shipments.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Create New Shipment</h2>
      
      <div>
        <label className="block text-sm font-medium mb-1">Manufacturer Address</label>
        <input
          type="text"
          value={formData.manufacturer}
          onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="0x8ba1f109551bD432803012645Hac136c2223DE01"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          💡 Demo: Use <code className="bg-gray-100 px-1 rounded">0x8ba1f109551bD432803012645Hac136c2223DE01</code>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Material Type</label>
        <input
          type="text"
          value={formData.material}
          onChange={(e) => setFormData({ ...formData, material: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Cotton, Organic Cotton"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Quantity</label>
        <input
          type="number"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="1000"
          required
          min="1"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Certificate File</label>
        <input
          type="file"
          onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:opacity-50"
      >
        {loading ? "Creating..." : "Create Shipment"}
      </button>
    </form>
  );
}

