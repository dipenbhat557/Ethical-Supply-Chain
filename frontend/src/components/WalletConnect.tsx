import { useWallet } from "../hooks/useWallet";

export function WalletConnect() {
  const { account, userRole, loading, connect, disconnect } = useWallet();

  if (account) {
    return (
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <div className="font-medium">{account.slice(0, 6)}...{account.slice(-4)}</div>
          {userRole && userRole.role !== "None" && (
            <div className="text-gray-500 text-xs">{userRole.role}</div>
          )}
        </div>
        <button
          onClick={disconnect}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connect}
      disabled={loading}
      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
    >
      {loading ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}

