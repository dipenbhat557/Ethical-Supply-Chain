import { Dashboard } from "../components/Dashboard";
import { CreateShipment } from "../components/CreateShipment";
import { AddStake } from "../components/AddStake";
import { AuditorPanel } from "../components/AuditorPanel";

export function Home() {
  return (
    <div className="space-y-6">
      <Dashboard />
      <AddStake />
      <CreateShipment />
      <AuditorPanel />
    </div>
  );
}

