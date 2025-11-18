import { useState, useEffect, useCallback } from "react";
import { useWallet } from "../hooks/useWallet";
import { getSupplierShipments, getManufacturerShipments } from "../utils/api";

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

export function Dashboard() {
  const { account, userRole } = useWallet();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);

  const loadShipments = useCallback(async () => {
    if (!account || !userRole) return;

    try {
      setLoading(true);
      let data: Shipment[] = [];

      if (userRole.role === "Supplier") {
        data = await getSupplierShipments(account);
      } else if (userRole.role === "Manufacturer") {
        data = await getManufacturerShipments(account);
      }

      setShipments(data);
    } catch (error) {
      console.error("Failed to load shipments:", error);
    } finally {
      setLoading(false);
    }
  }, [account, userRole]);

  useEffect(() => {
    if (account && userRole) {
      loadShipments();
    }
  }, [account, userRole, loadShipments]);

  const statusLabels = ["Created", "Passed", "Failed"];
  const statusColors = ["bg-gray-200", "bg-green-200 text-green-800", "bg-red-200 text-red-800"];

  if (!account) {
    return (
      <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-800">Please connect your wallet to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <div className="text-sm text-gray-600">
          Role: <span className="font-medium">{userRole?.role || "None"}</span>
          {userRole?.role === "Supplier" && (
            <span className="ml-4">
              Stake: <span className="font-medium">{userRole.stake} ETH</span>
            </span>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : shipments.length === 0 ? (
        <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-gray-600 mb-2">No shipments found.</p>
          {userRole?.role === "Supplier" && (
            <p className="text-sm text-gray-500">
              💡 <strong>Tip:</strong> Scroll down to "Create New Shipment" to create your first shipment!
            </p>
          )}
          {userRole?.role === "Manufacturer" && (
            <p className="text-sm text-gray-500">
              💡 Shipments will appear here once a supplier creates one for you.
            </p>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {shipments.map((shipment) => (
            <div
              key={shipment.id}
              className="p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">Shipment #{shipment.id}</h3>
                  <p className="text-sm text-gray-600">{shipment.material}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    statusColors[shipment.status] || "bg-gray-200"
                  }`}
                >
                  {statusLabels[shipment.status] || "Unknown"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                <div>
                  <span className="text-gray-600">Quantity:</span>{" "}
                  <span className="font-medium">{shipment.quantity}</span>
                </div>
                <div>
                  <span className="text-gray-600">Date:</span>{" "}
                  <span className="font-medium">
                    {new Date(shipment.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Supplier:</span>{" "}
                  <span className="font-mono text-xs">{shipment.supplier.slice(0, 10)}...</span>
                </div>
                <div>
                  <span className="text-gray-600">Manufacturer:</span>{" "}
                  <span className="font-mono text-xs">
                    {shipment.manufacturer.slice(0, 10)}...
                  </span>
                </div>
              </div>

              {shipment.cid && (
                <div className="mt-3">
                  <a
                    href={`https://ipfs.io/ipfs/${shipment.cid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline text-sm"
                  >
                    View Certificate →
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

