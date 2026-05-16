import {
  Hand,
  Scissors,
  ChefHat,
  Wine,
  Package,
  Utensils,
  Car,
  Navigation,
  Flag,
  Anchor,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  hand: Hand,
  scissors: Scissors,
  'chef-hat': ChefHat,
  wine: Wine,
  package: Package,
  utensils: Utensils,
  car: Car,
  navigation: Navigation,
  flag: Flag,
  anchor: Anchor,
  sparkles: Sparkles,
}

export function getServiceIcon(name: string): LucideIcon {
  return SERVICE_ICONS[name] ?? Sparkles
}
