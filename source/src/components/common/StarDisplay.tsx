
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarDisplayProps {
  value: number;
  size?: number;
  className?: string;
}

// Component hiển thị số sao đánh giá
export default function StarDisplay({ value, size = 14, className }: StarDisplayProps) {
  return (
    <div className={cn('flex gap-0.5', className)} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={size}
          className={star <= value ? 'text-yellow-400' : 'text-zinc-200'}
          fill={star <= value ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  );
}
