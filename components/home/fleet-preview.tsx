import type { Vehicle } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { VehicleCard } from "@/components/shared/vehicle-card";

export function FleetPreview({ vehicles }: { vehicles: Vehicle[] }) {
  if (vehicles.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="THE LUXURY FLEET"
        title="Executive Chauffeur Cars, Minibuses & Safari 4x4s"
        lead="Every vehicle is serviced on schedule, comprehensively insured and GPS-tracked across Cape Town, Johannesburg, Pretoria and Durban. Available with a professional chauffeur or for self-drive car hire."
        href="/fleet"
        linkLabel="View full fleet"
      />

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <li key={vehicle.id}>
            <VehicleCard vehicle={vehicle} />
          </li>
        ))}
      </ul>
    </section>
  );
}
