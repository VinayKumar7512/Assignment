import {
  Atom,
  FileCode2,
  Network,
  BrainCircuit,
  BookOpen,
  Code2,
  Database,
  Globe,
  Layers,
  Palette,
  Rocket,
  Shield,
  Terminal,
  Zap,
  Flame,
  Trophy,
  Moon,
  Users,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Atom,
  FileCode2,
  Network,
  BrainCircuit,
  BookOpen,
  Code2,
  Database,
  Globe,
  Layers,
  Palette,
  Rocket,
  Shield,
  Terminal,
  Zap,
  Flame,
  Trophy,
  Moon,
  Users,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] || BookOpen;
  return <IconComponent {...props} />;
}
