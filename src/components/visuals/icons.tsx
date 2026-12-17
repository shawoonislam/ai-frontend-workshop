import {
  Award, BarChart3, BookOpen, Calendar, Clock, Code2, Coffee, Dumbbell, Globe, Heart, Home, Leaf, Map, Megaphone,
  Palette, Pizza, Rocket, Search, Shield, ShoppingCart, Smartphone, Sparkles, Star, Target, Truck, Users, Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../../data/websiteTemplates';

export const ICONS: Record<IconKey, LucideIcon> = {
  zap: Zap, shield: Shield, chart: BarChart3, users: Users, star: Star, heart: Heart, globe: Globe, rocket: Rocket,
  palette: Palette, code: Code2, coffee: Coffee, pizza: Pizza, truck: Truck, book: BookOpen, award: Award,
  dumbbell: Dumbbell, clock: Clock, megaphone: Megaphone, target: Target, home: Home, map: Map, cart: ShoppingCart,
  smartphone: Smartphone, search: Search, calendar: Calendar, sparkles: Sparkles, leaf: Leaf,
};
