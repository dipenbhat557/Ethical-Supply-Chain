import { useWallet } from "../hooks/useWallet";

export function RoleInfo() {
  const { account, userRole } = useWallet();

  if (!account || !userRole || userRole.role === "None") {
    return null;
  }

  const roleInfo = {
    Supplier: {
      color: "green",
      icon: "📦",
      description: "Create shipments, add stake, upload certificates",
      actions: ["Add Stake", "Create Shipment"],
    },
    Manufacturer: {
      color: "blue",
      icon: "🏭",
      description: "View shipments assigned to you, track status",
      actions: ["View Shipments"],
    },
    Auditor: {
      color: "orange",
      icon: "✅",
      description: "Audit shipments, set penalties, enforce compliance",
      actions: ["Perform Audits"],
    },
  };

  const info = roleInfo[userRole.role as keyof typeof roleInfo];

  if (!info) return null;

  const bgColors = {
    green: "bg-green-50 border-green-200",
    blue: "bg-blue-50 border-blue-200",
    orange: "bg-orange-50 border-orange-200",
  };

  const textColors = {
    green: "text-green-700",
    blue: "text-blue-700",
    orange: "text-orange-700",
  };

  const badgeColors = {
    green: "bg-green-200 text-green-800",
    blue: "bg-blue-200 text-blue-800",
    orange: "bg-orange-200 text-orange-800",
  };

  const bgClass = bgColors[info.color as keyof typeof bgColors];
  const textClass = textColors[info.color as keyof typeof textColors];
  const badgeClass = badgeColors[info.color as keyof typeof badgeColors];

  return (
    <div className={`${bgClass} border rounded-lg p-4 mb-4`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{info.icon}</span>
        <div className="flex-1">
          <h3 className={`font-semibold ${textClass} mb-1`}>
            You are a {userRole.role}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{info.description}</p>
          <div className="flex flex-wrap gap-2">
            {info.actions.map((action) => (
              <span
                key={action}
                className={`px-2 py-1 ${badgeClass} rounded text-xs font-medium`}
              >
                {action}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
