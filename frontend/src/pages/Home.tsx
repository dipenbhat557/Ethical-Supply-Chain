import { Dashboard } from "../components/Dashboard";
import { CreateShipment } from "../components/CreateShipment";
import { AddStake } from "../components/AddStake";
import { AuditorPanel } from "../components/AuditorPanel";
import { RoleInfo } from "../components/RoleInfo";
import { DemoGuide } from "../components/DemoGuide";

export function Home() {
  return (
    <div className="space-y-6">
      <DemoGuide />
      <RoleInfo />
      <Dashboard />
      <AddStake />
      <CreateShipment />
      <AuditorPanel />
    </div>
  );
}

