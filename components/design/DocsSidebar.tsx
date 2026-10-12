'use client';

import { Boxes, BookOpen, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { DocsGroup } from '@/content/design-docs';

export default function DocsSidebar({
  groups,
  section,
  open,
  onClose,
}: {
  groups: DocsGroup[];
  section: 'ui-kit' | 'ui-ux-document';
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLElement>(null);
  const [hash, setHash] = useState('');
  useEffect(() => {
    const saved = sessionStorage.getItem('docs-sidebar-scroll');
    if (sidebarRef.current && saved) sidebarRef.current.scrollTop = Number(saved);
    const syncHash = () => setHash(window.location.hash.slice(1));
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);
  const rememberPosition = () => {
    if (sidebarRef.current)
      sessionStorage.setItem('docs-sidebar-scroll', String(sidebarRef.current.scrollTop));
    onClose();
  };
  return (
    <aside ref={sidebarRef} className={`ds-sidebar ${open ? 'is-open' : ''}`} dir="ltr">
      <div className="ds-sidebar-head">
        <span>Documentation</span>
        <button onClick={onClose} aria-label="Close navigation">
          <X size={18} />
        </button>
      </div>
      <nav aria-label="Documentation navigation">
        <div className="ds-route-switch">
          <Link
            className={section === 'ui-kit' ? 'active' : ''}
            href="/ui-kit"
            onClick={rememberPosition}
          >
            <Boxes size={16} />
            UI Kit
          </Link>
          <Link
            className={section === 'ui-ux-document' ? 'active' : ''}
            href="/ui-ux-document"
            onClick={rememberPosition}
          >
            <BookOpen size={16} />
            UI/UX Document
          </Link>
        </div>
        {groups.map((group) => (
          <section className="ds-nav-group" key={group.title}>
            <p>
              <b>{group.number}</b>
              {group.title}
            </p>
            {group.items.map((entry) => {
              const href = entry.href ?? `/${section}#${entry.id}`;
              const active = entry.href
                ? pathname === entry.href
                : pathname === `/${section}` && hash === entry.id;
              return (
                <Link
                  className={active ? 'active' : ''}
                  href={href}
                  onClick={rememberPosition}
                  aria-current={active ? 'page' : undefined}
                  key={entry.id}
                >
                  {entry.label}
                </Link>
              );
            })}
          </section>
        ))}
      </nav>
      <footer>
        <strong>Dornica</strong>
        <span>Advanced Technology</span>
      </footer>
    </aside>
  );
}
