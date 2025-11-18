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
    if (!signer || userRole?.role !== "Supplier") {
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

      // Create shipment on-chain
      const contract = getContract(signer);
      const tx = await contract.createShipment(
        formData.manufacturer,
        formData.material,
        ethers.parseUnits(formData.quantity, 0),
        cid
      );

      await tx.wait();
      alert("Shipment created successfully!");
      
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
          placeholder="0x..."
          required
        />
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

