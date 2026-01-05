import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface StatusChipProps {
  status:
    | 'available'
    | 'reserved'
    | 'sold'
    | 'under-inspection'
    | 'new'
    | 'in-conversation'
    | 'inspection-scheduled'
    | 'closed';
  label?: string;
}

export function StatusChip({ status, label }: StatusChipProps) {
  const getStyles = () => {
    switch (status) {
      case 'available':
        return 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100';
      case 'reserved':
        return 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100';
      case 'sold':
        return 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100';
      case 'under-inspection':
        return 'border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100';
      case 'new':
        return 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100';
      case 'in-conversation':
        return 'border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100';
      case 'inspection-scheduled':
        return 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100';
      case 'closed':
        return 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100';
      default:
        return 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100';
    }
  };

  const getLabel = () => {
    if (label) return label;
    return status
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <Badge variant="outline" className={cn('rounded-full', getStyles())}>
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {getLabel()}
    </Badge>
  );
}
