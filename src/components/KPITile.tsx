import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPITileProps {
  title: string;
  value: string | number;
  trend?: 'up' | 'down' | 'flat';
  icon: LucideIcon;
  subtitle?: string;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
}

export function KPITile({
  title,
  value,
  trend,
  icon: Icon,
  subtitle,
  variant = 'default',
}: KPITileProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          card: 'border-emerald-200/50 bg-gradient-to-br from-white to-emerald-50/30',
          icon: 'bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20',
          value: 'text-emerald-600',
        };
      case 'warning':
        return {
          card: 'border-amber-200/50 bg-gradient-to-br from-white to-amber-50/30',
          icon: 'bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20',
          value: 'text-amber-600',
        };
      case 'destructive':
        return {
          card: 'border-red-200/50 bg-gradient-to-br from-white to-red-50/30',
          icon: 'bg-red-500/10 text-red-500 ring-1 ring-red-500/20',
          value: 'text-red-600',
        };
      default:
        return {
          card: 'border-slate-200/60 bg-white',
          icon: 'bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20',
          value: 'text-slate-900',
        };
    }
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    const trendClasses = {
      up: 'text-emerald-500',
      down: 'text-red-500',
      flat: 'text-slate-400',
    };

    const IconComponent = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

    return <IconComponent className={cn('h-3.5 w-3.5', trendClasses[trend])} />;
  };

  const styles = getVariantStyles();

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border p-5 shadow-sm transition-all hover:shadow-md',
        styles.card
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</p>
          <p className={cn('font-mono text-2xl font-bold tracking-tight', styles.value)}>
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {subtitle && (
            <div className="flex items-center gap-1.5 pt-1">
              {getTrendIcon()}
              <p className="text-xs text-slate-500">{subtitle}</p>
            </div>
          )}
        </div>
        <div
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105',
            styles.icon
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
