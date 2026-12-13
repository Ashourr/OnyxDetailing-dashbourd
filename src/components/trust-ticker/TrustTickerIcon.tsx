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
  labelEn: string;
  Icon: LucideIcon;
}

export const TRUST_ICON_OPTIONS: readonly TrustIconOption[] = [
  { name: "faShieldHalved", label: "تأمين وحماية", labelEn: "Insurance & Protection", Icon: ShieldCheck },
  { name: "faStar", label: "تقييم ونجوم", labelEn: "Rating & Stars", Icon: Star },
  { name: "faTruckFast", label: "خدمة متنقلة", labelEn: "Mobile Service", Icon: Truck },
  { name: "faDroplet", label: "مياه وتنظيف", labelEn: "Water & Wash", Icon: Droplet },
  { name: "faThumbsUp", label: "ضمان الرضا", labelEn: "Satisfaction Guarantee", Icon: ThumbsUp },
  { name: "faCertificate", label: "شهادة واعتماد", labelEn: "Certified Quality", Icon: Award },
  { name: "faClock", label: "التزام بالوقت", labelEn: "On-Time Service", Icon: Clock },
  { name: "faSparkles", label: "لمعان وجودة", labelEn: "Shine & Quality", Icon: Sparkles },
  { name: "faCheckCircle", label: "موثوقية", labelEn: "Trusted", Icon: CheckCircle2 },
  { name: "faCar", label: "عناية بالسيارات", labelEn: "Car Care", Icon: Car },
  { name: "faBolt", label: "كهرباء وطاقة", labelEn: "Power & Energy", Icon: Zap },
  { name: "faLeaf", label: "صديق للبيئة", labelEn: "Eco-Friendly", Icon: Leaf },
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
