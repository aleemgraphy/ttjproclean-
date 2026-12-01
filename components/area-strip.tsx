import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export function AreaStrip() {
  const items = [...site.neighborhoods, ...site.neighborhoods];
  return (
    <div className="area-strip">
      <div className="container area-strip__inner">
        <span className="area-strip__label">
          <MapPin size={15} aria-hidden="true" />
          Neighborhoods we love
        </span>
        <div className="area-strip__marquee" aria-hidden="true">
          <div className="area-strip__track">
            {items.map((neighborhood, index) => (
              <span className="area-strip__pill" key={`${neighborhood}-${index}`}>
                {neighborhood}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
