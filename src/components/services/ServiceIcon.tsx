import { Wifi, Clapperboard, Tv, Network, Cctv, Globe } from "lucide-react";
import type { ServiceItem } from "@/data/services";

const ICON_MAP = {
  Wifi,
  Clapperboard,
  Tv,
  Network,
  Cctv,
  Globe,
} as const;

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} />;
}
