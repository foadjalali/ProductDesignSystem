'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { DocsGroup } from '@/content/design-docs';
import DocsHeader from './DocsHeader';
import DocsSidebar from './DocsSidebar';

export default function DocsShell({
  groups,
  section,
  children,
}: {
  groups: DocsGroup[];
  section: 'ui-kit' | 'ui-ux-document';
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('datamind-theme');
    document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';
  }, []);
  return (
    <div className={`ds-app ds-app-${section}`} dir="ltr">
      <DocsHeader onMenu={() => setOpen(true)} />
      <DocsSidebar groups={groups} section={section} open={open} onClose={() => setOpen(false)} />
      {open && (
        <button
          className="ds-backdrop"
          onClick={() => setOpen(false)}
          aria-label="Close navigation"
        />
      )}
      <main className="ds-main">{children}</main>
    </div>
  );
}
