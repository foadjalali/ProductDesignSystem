'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import PageRenderer from './PageRenderer';

type Book = {
  meta: {
    company: string;
    companyShort: string;
    product: string;
    title: string;
    subtitle: string;
    version: string;
  };
  chapters: { id: string; number: string; title: string; eyebrow: string }[];
  pages: Page[];
};
type Page = Record<string, any> & { id: string; type: string; chapterId?: string };

export default function BookReader({ book: sourceBook }: { book: Book & { translations?: any } }) {
  const [language, setLanguage] = useState<'fa' | 'en'>('fa');
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [toc, setToc] = useState(false);
  const [search, setSearch] = useState('');
  const [printMode, setPrintMode] = useState(false);
  const book = useMemo(() => {
    const t = language === 'fa' ? sourceBook.translations?.fa : undefined;
    if (!t) return sourceBook;
    return {
      ...sourceBook,
      meta: { ...sourceBook.meta, ...t.meta },
      chapters: sourceBook.chapters.map((c) => ({ ...c, ...(t.chapters?.[c.id] ?? {}) })),
      pages: sourceBook.pages.map((p) => ({ ...p, ...(t.pages?.[p.id] ?? {}) })),
    };
  }, [language, sourceBook]);
  const go = useCallback(
    (value: number) => setIndex(Math.max(0, Math.min(book.pages.length - 1, value))),
    [book.pages.length],
  );
  useEffect(() => {
    setPrintMode(new URLSearchParams(location.search).get('print') === '1');
    const slug = location.pathname.split('/').pop();
    const found = book.pages.findIndex((p) => p.id === slug);
    if (found >= 0) setIndex(found);
  }, [book.pages]);
  useEffect(() => {
    history.replaceState(null, '', `/book/${book.pages[index].id}`);
  }, [index, book.pages]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(index + 1);
      if (e.key === 'ArrowRight') go(index - 1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [go, index]);
  const visible = useMemo(
    () => (printMode ? book.pages : [book.pages[index], book.pages[index + 1]].filter(Boolean)),
    [book.pages, index, printMode],
  );
  let touchX = 0;
  return (
    <main
      className="reader"
      dir={language === 'en' ? 'ltr' : 'rtl'}
      onTouchStart={(e) => (touchX = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - touchX;
        if (Math.abs(d) > 45) go(index + (d < 0 ? 1 : -1));
      }}
    >
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="toolbar" aria-label="کنترل‌های کتاب">
        <Link className="reader-home" href="/">
          {language === 'fa' ? 'خانه' : 'Home'}
        </Link>
        <button onClick={() => setToc(!toc)} aria-expanded={toc}>
          {language === 'fa' ? 'فهرست' : 'Contents'}
        </button>
        <span>
          {index + 1} / {book.pages.length}
        </span>
        <div className="toolbar-actions">
          <button onClick={() => go(index - 1)} disabled={!index}>
            {language === 'fa' ? '→ قبل' : '← Prev'}
          </button>
          <button onClick={() => go(index + 1)} disabled={index === book.pages.length - 1}>
            {language === 'fa' ? 'بعد ←' : 'Next →'}
          </button>
          {sourceBook.translations?.fa && (
            <button
              className="language-toggle"
              onClick={() => setLanguage(language === 'fa' ? 'en' : 'fa')}
            >
              {language === 'fa' ? 'EN' : 'فا'}
            </button>
          )}
          <label className="search">
            <span className="sr-only">Search</span>
            <input
              value={search}
              onChange={(e) => {
                const value = e.target.value;
                setSearch(value);
                const term = value.trim();
                if (term) {
                  const found = book.pages.findIndex((p) =>
                    JSON.stringify(p).toLocaleLowerCase().includes(term.toLocaleLowerCase()),
                  );
                  if (found >= 0) go(found);
                }
              }}
              placeholder={language === 'fa' ? 'جست‌وجو' : 'Search'}
            />
          </label>
          <button onClick={() => setZoom(zoom === 1 ? 1.12 : 1)} aria-label="Zoom">
            ⌕
          </button>
          <button
            onClick={() => document.documentElement.requestFullscreen?.()}
            aria-label="Fullscreen"
          >
            ⛶
          </button>
        </div>
      </header>
      {toc && (
        <nav className="toc-panel" aria-label="Table of contents">
          <strong>{language === 'fa' ? 'فهرست مطالب' : 'Contents'}</strong>
          {book.chapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => {
                const p = book.pages.findIndex(
                  (x) => x.chapterId === ch.id && x.type !== 'chapter',
                );
                go(p);
                setToc(false);
              }}
            >
              <small>{ch.number}</small>
              {ch.title}
            </button>
          ))}
        </nav>
      )}
      <section
        className="book-stage"
        style={{ '--zoom': zoom } as React.CSSProperties}
        aria-live="polite"
      >
        {visible.map((page, n) => (
          <article
            className={`paper paper-${page.type} tone-${(index + n) % 6} ${n === 1 ? 'second' : ''}`}
            data-page={page.id}
            key={page.id}
          >
            <PageRenderer
              page={page}
              book={book}
              onNavigate={(pageId: string) =>
                go(book.pages.findIndex((item) => item.id === pageId))
              }
            />
            <footer>
              <span>{book.meta.companyShort}</span>
              <span>{index + n + 1}</span>
            </footer>
          </article>
        ))}
      </section>
      <button
        className="side-nav side-next"
        onClick={() => go(index + 1)}
        disabled={index === book.pages.length - 1}
        aria-label="Next page"
      >
        <span>{language === 'fa' ? 'صفحه بعد' : 'Next page'}</span>
        <b>{language === 'fa' ? '←' : '→'}</b>
      </button>
      <button
        className="side-nav side-prev"
        onClick={() => go(index - 1)}
        disabled={!index}
        aria-label="Previous page"
      >
        <b>{language === 'fa' ? '→' : '←'}</b>
        <span>{language === 'fa' ? 'صفحه قبل' : 'Previous page'}</span>
      </button>
    </main>
  );
}
