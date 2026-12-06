'use client';

import { Menu, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function DocsHeader({ onMenu }: { onMenu: () => void }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    localStorage.setItem('ui-kit-theme', next ? 'dark' : 'light');
  };
  return (
    <header className="ds-header">
      <button
        className="ds-icon-button ds-mobile-menu"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <Menu size={19} />
      </button>
      <Link href="/" className="ds-brand">
        <Image className="ds-brand-mark" src="/images/product-mark.svg" alt="Design System" width={34} height={34} />
        <span>
          <strong>Product UI</strong>
          <small>Design System</small>
        </span>
      </Link>
      <span className="ds-header-context">UI/UX &amp; Design System Documentation</span>
      <button className="ds-icon-button" onClick={toggle} aria-label="Toggle color theme">
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}
