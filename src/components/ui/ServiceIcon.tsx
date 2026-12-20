import {
  Activity,
  Cloud,
  Globe,
  Headphones,
  Layers,
  Monitor,
  Search,
  Smartphone,
  TrendingUp,
} from "lucide-react";

export type IconName =
  | "monitor"
  | "trending-up"
  | "layers"
  | "cloud"
  | "globe"
  | "smartphone"
  | "search"
  | "headphones"
  | "activity";

interface ServiceIconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function ServiceIcon({ name, size = 22, className }: ServiceIconProps) {
  const props = { size, strokeWidth: 2, className, "aria-hidden": true as const };

  switch (name) {
    case "monitor":
      return <Monitor {...props} />;
    case "trending-up":
      return <TrendingUp {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "cloud":
      return <Cloud {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "smartphone":
      return <Smartphone {...props} />;
    case "search":
      return <Search {...props} />;
    case "headphones":
      return <Headphones {...props} />;
    case "activity":
      return <Activity {...props} />;
  }
}
