import {
  ShieldCheck,
  Star,
  Truck,
  Droplet,
  ThumbsUp,
  Award,
  Clock,
  Sparkles,
  CheckCircle2,
  Car,
  Zap,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export interface TrustIconOption {
  name: string;
  label: string;
  Icon: LucideIcon;
}

export const TRUST_ICON_OPTIONS: readonly TrustIconOption[] = [
  { name: "faShieldHalved", label: "تأمين وحماية", Icon: ShieldCheck },
  { name: "faStar", label: "تقييم ونجوم", Icon: Star },
  { name: "faTruckFast", label: "خدمة متنقلة", Icon: Truck },
  { name: "faDroplet", label: "مياه وتنظيف", Icon: Droplet },
  { name: "faThumbsUp", label: "ضمان الرضا", Icon: ThumbsUp },
  { name: "faCertificate", label: "شهادة واعتماد", Icon: Award },
  { name: "faClock", label: "التزام بالوقت", Icon: Clock },
  { name: "faSparkles", label: "لمعان وجودة", Icon: Sparkles },
  { name: "faCheckCircle", label: "موثوقية", Icon: CheckCircle2 },
  { name: "faCar", label: "عناية بالسيارات", Icon: Car },
  { name: "faBolt", label: "كهرباء وطاقة", Icon: Zap },
  { name: "faLeaf", label: "صديق للبيئة", Icon: Leaf },
] as const;

const ICON_MAP: Record<string, LucideIcon> = Object.fromEntries(
  TRUST_ICON_OPTIONS.map((opt) => [opt.name.toLowerCase(), opt.Icon]),
);

export function TrustTickerIcon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name.trim().toLowerCase()] ?? Sparkles;
  return <Icon className={className} />;
}
