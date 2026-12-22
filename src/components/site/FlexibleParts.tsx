import { KindBadge } from "@/components/site/Clip";
import { CableInsertion } from "@/components/site/anim/CableInsertion";

export const FLEXIBLE_PARTS_CONTACT = "/contact?interest=Pilot%20Program&topic=flexible-parts";

export function CableFigure() {
  return (
    <div className="relative rounded-2xl border border-border bg-white p-4 shadow-[var(--shadow-card)]">
      <CableInsertion />
      <KindBadge kind="illustration" className="absolute left-7 top-7" />
    </div>
  );
}
