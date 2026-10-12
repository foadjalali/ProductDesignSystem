import * as React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const Pagination = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav aria-label="pagination" className={cn('ui-pagination', className)} {...props} />
);

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn('ui-pagination-content', className)} {...props} />
  ),
);
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('ui-pagination-item', className)} {...props} />
  ),
);
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = React.ComponentProps<'button'> & { isActive?: boolean };
const PaginationLink = React.forwardRef<HTMLButtonElement, PaginationLinkProps>(
  ({ className, isActive, ...props }, ref) => (
    <button
      ref={ref}
      aria-current={isActive ? 'page' : undefined}
      className={cn('ui-pagination-link', isActive && 'active', className)}
      {...props}
    />
  ),
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({ className, children, ...props }: React.ComponentProps<'button'>) => (
  <PaginationLink
    aria-label="Go to previous page"
    className={cn('ui-pagination-nav', className)}
    {...props}
  >
    <ChevronLeft />
    <span>{children ?? 'Previous'}</span>
  </PaginationLink>
);

const PaginationNext = ({ className, children, ...props }: React.ComponentProps<'button'>) => (
  <PaginationLink
    aria-label="Go to next page"
    className={cn('ui-pagination-nav', className)}
    {...props}
  >
    <span>{children ?? 'Next'}</span>
    <ChevronRight />
  </PaginationLink>
);

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span aria-hidden="true" className={cn('ui-pagination-ellipsis', className)} {...props}>
    <MoreHorizontal />
    <span className="sr-only">More pages</span>
  </span>
);

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
