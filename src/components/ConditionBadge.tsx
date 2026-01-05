import { cn } from '@/lib/utils';

interface ConditionBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ConditionBadge({ score, showLabel = true, size = 'md' }: ConditionBadgeProps) {
  const getColor = () => {
    if (score >= 8) return { bg: 'bg-emerald-500', text: 'text-emerald-700', label: 'Excellent' };
    if (score >= 6) return { bg: 'bg-green-500', text: 'text-green-700', label: 'Good' };
    if (score >= 4) return { bg: 'bg-amber-500', text: 'text-amber-700', label: 'Fair' };
    return { bg: 'bg-red-500', text: 'text-red-700', label: 'Poor' };
  };

  const sizeClasses = {
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-10 w-10 text-base',
  };

  const color = getColor();

  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'flex items-center justify-center rounded-full font-bold text-white',
          color.bg,
          sizeClasses[size]
        )}
      >
        {score}
      </div>
      {showLabel && (
        <span className={cn('text-sm font-medium', color.text)}>{color.label}</span>
      )}
    </div>
  );
}
