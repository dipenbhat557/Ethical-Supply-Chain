import { useState } from "react";
import { useWallet } from "../hooks/useWallet";

export function DemoGuide() {
  const [isOpen, setIsOpen] = useState(true);
  const { account, userRole } = useWallet();

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-600 transition z-50"
      >
        📖 Show Demo Guide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-green-600">🌱 Ethical Supply Chain - Demo Guide</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-xl font-semibold mb-2">🎯 What is this app?</h3>
            <p className="text-gray-700 mb-2">
              This is a blockchain-based ethical supply chain tracking system. It allows:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
              <li><strong>Suppliers</strong> to create shipments with certificates</li>
              <li><strong>Manufacturers</strong> to receive and track shipments</li>
              <li><strong>Auditors</strong> to audit shipments and enforce penalties</li>
              <li>Automatic penalty system when audits fail</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-2">🚀 Quick Start</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="font-medium mb-2">Current Status:</p>
              <p className="text-sm">
                Wallet: {account ? `${account.slice(0, 10)}...` : "Not connected"}<br />
                Role: <strong>{userRole?.role || "None"}</strong>
              </p>
            </div>

            <div className="space-y-3">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold">Step 1: Connect Wallet</h4>
                <p className="text-sm text-gray-600">
                  Click "Connect Wallet" in the top right. If MetaMask isn't installed, 
                  a mock wallet will connect automatically (Demo Mode).
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Step 2: You're Already Registered!</h4>
                <p className="text-sm text-gray-600">
                  The demo comes with pre-registered accounts:
                </p>
                <ul className="text-xs text-gray-600 mt-1 ml-4 list-disc">
                  <li><strong>Supplier:</strong> 0x742d...f0bEb (already connected)</li>
                  <li><strong>Manufacturer:</strong> 0x8ba1...2223</li>
                  <li><strong>Auditor:</strong> 0x1234...7890</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-semibold">Step 3: Try the Features</h4>
                <p className="text-sm text-gray-600">
                  Based on your role, you can perform different actions below.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-2">👥 User Roles & Actions</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4 bg-green-50">
                <h4 className="font-semibold text-green-700 mb-2">📦 Supplier</h4>
                <p className="text-xs text-gray-600 mb-2">You can:</p>
                <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
                  <li>Add stake (security deposit)</li>
                  <li>Create new shipments</li>
                  <li>Upload certificates</li>
                  <li>View your shipments</li>
                </ul>
              </div>

              <div className="border rounded-lg p-4 bg-blue-50">
                <h4 className="font-semibold text-blue-700 mb-2">🏭 Manufacturer</h4>
                <p className="text-xs text-gray-600 mb-2">You can:</p>
                <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
                  <li>View shipments assigned to you</li>
                  <li>Track shipment status</li>
                  <li>Receive penalties from failed audits</li>
                  <li>View certificates</li>
                </ul>
              </div>

              <div className="border rounded-lg p-4 bg-orange-50">
                <h4 className="font-semibold text-orange-700 mb-2">✅ Auditor</h4>
                <p className="text-xs text-gray-600 mb-2">You can:</p>
                <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
                  <li>View pending shipments</li>
                  <li>Perform audits (Pass/Fail)</li>
                  <li>Set penalty amounts</li>
                  <li>Trigger automatic penalties</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-2">📝 Demo Flow</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                <div>
                  <p className="font-medium">As Supplier:</p>
                  <p className="text-sm text-gray-600">
                    Scroll down to "Add Stake" and add some ETH (mock). Then use "Create New Shipment" 
                    to create a shipment with a certificate file. Use manufacturer address: 
                    <code className="bg-gray-200 px-1 rounded">0x8ba1f109551bD432803012645Hac136c2223DE01</code>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                <div>
                  <p className="font-medium">As Auditor:</p>
                  <p className="text-sm text-gray-600">
                    Disconnect and connect as Auditor (address: 0x1234...7890). Scroll to "Auditor Panel". 
                    Enter the shipment ID (0, 1, 2...) and perform an audit. Try both Pass and Fail scenarios!
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                <div>
                  <p className="font-medium">View Results:</p>
                  <p className="text-sm text-gray-600">
                    Go back to Supplier view to see audit results. Failed audits trigger automatic penalties 
                    (shown in stake reduction).
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚠️ Demo Mode</h3>
            <p className="text-sm text-yellow-700">
              This is running in <strong>MOCK MODE</strong> - no actual blockchain is used. 
              All transactions are simulated instantly. Perfect for demos and presentations!
            </p>
          </section>

          <button
            onClick={() => setIsOpen(false)}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition font-medium"
          >
            Got it! Start Exploring
          </button>
        </div>
      </div>
    </div>
  );
}

