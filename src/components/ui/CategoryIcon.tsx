import { Filter, Droplets, Layers, Cog, Activity, Hexagon, Cpu, Settings } from 'lucide-react';

export function getCategoryIcon(category: string, className = 'w-16 h-16 text-slate-300 group-hover:scale-110 group-hover:text-blue-500 transition-all duration-500') {
  switch (category) {
    case 'Industrial Filtration': return <Filter className={className} />;
    case 'Industrial Strainers': return <Droplets className={className} />;
    case 'Expansion Joints': return <Layers className={className} />;
    case 'Turbine Spares': return <Cog className={className} />;
    case 'Flexible Hoses & Assemblies': return <Activity className={className} />;
    case 'Industrial Rubber Products': return <Hexagon className={className} />;
    case 'Electronic Equipments': return <Cpu className={className} />;
    default: return <Settings className={className} />;
  }
}
