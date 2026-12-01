import type { LucideIcon } from "lucide-react";
import {
  Bath,
  Building2,
  House,
  KeyRound,
  Sparkles,
  Truck,
} from "lucide-react";
import type { ServiceIcon } from "@/lib/site";

const icons: Record<ServiceIcon, LucideIcon> = {
  home: House,
  sparkles: Sparkles,
  move: Truck,
  key: KeyRound,
  building: Building2,
  bath: Bath,
};

export function ServiceGlyph({
  name,
  size = 22,
  className,
}: {
  name: ServiceIcon;
  size?: number;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.8} className={className} />;
}
