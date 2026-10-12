import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
export const badgeVariants = cva('ui-badge', {
  variants: {
    variant: {
      default: '',
      secondary: 'secondary',
      outline: 'outline',
      destructive: 'destructive',
    },
  },
  defaultVariants: { variant: 'default' },
});
export function Badge({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
