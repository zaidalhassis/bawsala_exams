import { GraduationCap, Languages, Globe, Calculator, BookOpen, Brain, Sparkles, FileText, Timer, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  languages: Languages,
  globe: Globe,
  calculator: Calculator,
  book: BookOpen,
  brain: Brain,
  sparkles: Sparkles,
  file: FileText,
  timer: Timer,
  trending: TrendingUp,
  graduation: GraduationCap,
};

export function examIcon(key: string): LucideIcon {
  return iconMap[key] ?? GraduationCap;
}
