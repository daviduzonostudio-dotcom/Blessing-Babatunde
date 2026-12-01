import { Building2, Clapperboard, Compass, Cpu, Gem, Handshake, Lamp, Layers, MonitorSmartphone, Palette, PenTool, type LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  building2: Building2,
  clapperboard: Clapperboard,
  compass: Compass,
  cpu: Cpu,
  gem: Gem,
  handshake: Handshake,
  lamp: Lamp,
  layers: Layers,
  'monitor-smartphone': MonitorSmartphone,
  palette: Palette,
  'pen-tool': PenTool,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}
