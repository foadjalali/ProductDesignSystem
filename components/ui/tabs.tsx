'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

type TabsContextValue = { value: string; onValueChange: (value: string) => void };
const TabsContext = React.createContext<TabsContextValue | null>(null);

function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const [internal, setInternal] = React.useState(defaultValue);
  const active = value ?? internal;
  const change = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  return (
    <TabsContext.Provider value={{ value: active, onValueChange: change }}>
      <div className={cn('ui-tabs-root', className)} {...props} />
    </TabsContext.Provider>
  );
}
const TabsList = React.forwardRef<HTMLDivElement, React.ComponentProps<'div'>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} role="tablist" className={cn('ui-tabs', className)} {...props} />
  ),
);
TabsList.displayName = 'TabsList';
const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<'button'> & { value: string }
>(({ value, className, ...props }, ref) => {
  const context = React.useContext(TabsContext);
  const active = context?.value === value;
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      className={cn(active && 'active', className)}
      onClick={() => context?.onValueChange(value)}
      {...props}
    />
  );
});
TabsTrigger.displayName = 'TabsTrigger';
const TabsContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { value: string }
>(({ value, className, ...props }, ref) => {
  const context = React.useContext(TabsContext);
  if (context?.value !== value) return null;
  return <div ref={ref} role="tabpanel" className={cn('ui-tabs-content', className)} {...props} />;
});
TabsContent.displayName = 'TabsContent';

export { Tabs, TabsList, TabsTrigger, TabsContent };
