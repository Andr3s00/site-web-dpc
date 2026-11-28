import {
  Activity,
  Cloud,
  Cpu,
  Eye,
  Gauge,
  Headphones,
  Laptop,
  Lightbulb,
  Lock,
  Network,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Wrench,
  Zap,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/lib/icons";

const icons: Record<IconName, LucideIcon> = {
  headphones: Headphones,
  clipboard: ClipboardCheck,
  wrench: Wrench,
  gauge: Gauge,
  network: Network,
  shield: ShieldCheck,
  search: Search,
  eye: Eye,
  lightbulb: Lightbulb,
  laptop: Laptop,
  cpu: Cpu,
  server: Server,
  monitor: Activity,
  smartphone: Smartphone,
  cloud: Cloud,
  zap: Zap,
  lock: Lock,
  refresh: RefreshCw,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Component = icons[name];

  return (
    <Component
      aria-hidden="true"
      className={className}
      strokeWidth={1.6}
    />
  );
}
