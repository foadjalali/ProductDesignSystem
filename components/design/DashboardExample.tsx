'use client';

import {
  ChevronDown,
  CircleDot,
  Eye,
  MoreHorizontal,
  RefreshCw,
  Settings2,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import ExampleBreadcrumb from './ExampleBreadcrumb';
import ExampleLanguageToggle from './ExampleLanguageToggle';

const sales = [
  2, 6, 8, 8, 11, 11, 15, 13, 17, 16, 19, 19, 19, 21, 23, 25, 39, 34, 39, 37, 46, 41, 45, 45, 45,
  49, 47, 52, 47, 52, 48, 49, 47, 46, 49, 51, 45, 47, 48, 49, 53, 48, 47, 31,
];
const users = [
  25, 76, 82, 67, 70, 65, 58, 67, 79, 73, 68, 65, 72, 68, 60, 55, 73, 67, 72, 65, 69, 63, 63, 70,
  76, 67, 72, 78, 92, 62, 68, 70, 76, 68, 64, 66, 48,
];
function pathFor(values: number[], width = 640, height = 190) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map(
      (value, index) =>
        `${index ? 'L' : 'M'} ${(index / (values.length - 1)) * width} ${height - ((value - min) / (max - min)) * (height - 22) - 11}`,
    )
    .join(' ');
}
function MetabaseChart({
  title,
  description,
  label,
  values,
  updated,
}: {
  title: string;
  description: string;
  label: string;
  values: number[];
  updated: string;
}) {
  const lastY = pathFor(values).split(' ').at(-1);
  return (
    <article className="source-chart-card">
      <header>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span>Updated {updated}</span>
        <button aria-label="Card actions">
          <MoreHorizontal />
        </button>
      </header>
      <div className="source-chart-body">
        <span className="source-chart-legend">
          <i />
          {label}
        </span>
        <svg viewBox="0 0 640 220" role="img" aria-label={`${label} chart supplied by Metabase`}>
          <defs>
            <linearGradient
              id={`source-fill-${label.replaceAll(' ', '-')}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop stopColor="#3887ff" stopOpacity=".18" />
              <stop offset="1" stopColor="#3887ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[32, 74, 116, 158, 200].map((y) => (
            <line x1="0" x2="640" y1={y} y2={y} key={y} />
          ))}
          <path
            d={`${pathFor(values)} L 640 210 L 0 210 Z`}
            fill={`url(#source-fill-${label.replaceAll(' ', '-')})`}
          />
          <path className="source-chart-line" d={pathFor(values)} />
          <circle cx="640" cy={lastY} r="4" />
        </svg>
        <div className="source-chart-axis">
          <span>2025-04</span>
          <span>2025-12</span>
          <span>2026-08</span>
          <span>2027-04</span>
          <span>2028-04</span>
        </div>
      </div>
    </article>
  );
}

export default function DashboardExample() {
  const [guides, setGuides] = useState(true);
  const [persian, setPersian] = useState(false);
  return (
    <div
      className={`settings-example dashboard-example source-dashboard-example ${guides ? 'show-guides' : ''}`}
    >
      <header className="example-intro">
        <div>
          <span>PAGE PATTERN / SPACING REDESIGN</span>
          <h1>AI-generated dashboard</h1>
          <p>
            The original product structure is preserved. Only spacing, typography, density and
            alignment are refined.
          </p>
        </div>
        <div className="example-intro-actions">
          <ExampleLanguageToggle persian={persian} onChange={setPersian} />
          <Button variant="outline" onClick={() => setGuides(!guides)}>
            {guides ? 'Hide spacing' : 'Show spacing'}
          </Button>
        </div>
      </header>
      <div className="example-rules">
        <div>
          <b>8px</b>
          <span>Inline gap</span>
        </div>
        <div>
          <b>12px</b>
          <span>Compact control</span>
        </div>
        <div>
          <b>16px</b>
          <span>Card gap</span>
        </div>
        <div>
          <b>24px</b>
          <span>Page padding</span>
        </div>
        <div>
          <b>14px</b>
          <span>Body text</span>
        </div>
        <div>
          <b>20px</b>
          <span>Page title</span>
        </div>
      </div>
      <section
        className={`source-dashboard-canvas ${persian ? 'example-fa' : ''}`}
        dir={persian ? 'rtl' : 'ltr'}
        lang={persian ? 'fa' : 'en'}
      >
        <ExampleBreadcrumb page={persian ? 'داشبورد' : 'Dashboard'} />
        <main className="source-dashboard-main">
          <header className="source-page-header settings-measure" data-size="24">
            <div className="source-title">
              <strong>Monthly Sales · Last 12 Months</strong>
            </div>
            <div className="source-page-actions">
              <Button variant="outline">
                <Share2 />
                Open in Metabase
              </Button>
              <Button variant="ghost">
                <RefreshCw />
                Refresh
              </Button>
              <Button variant="outline">
                <Settings2 />
                Edit
              </Button>
              <Button variant="destructive">
                <Trash2 />
                Delete
              </Button>
            </div>
          </header>
          <div className="source-dashboard-content">
            <section className="source-description settings-measure" data-size="16">
              <p dir="rtl">
                برای هر ماه در دوره ۱۲ ماه گذشته محاسبه می‌کند و به صورت گراف خطی نمایش می‌دهد. این
                بررسی مجموع فروش (TOTAL) را نشان می‌دهد.
              </p>
              <div>
                <span>
                  <Eye />
                  Visibility <b>Private</b>
                  <ChevronDown />
                </span>
                <span>
                  <RefreshCw />
                  Schedule <b>Manual</b>
                  <ChevronDown />
                </span>
                <i>
                  <CircleDot />
                  Private
                </i>
              </div>
            </section>
            <section className="source-insights settings-measure" data-size="16">
              <div>
                <Sparkles />
                <strong>Dashboard insights · 3 cards</strong>
              </div>
              <span>
                <ChevronDown />
                <Button variant="outline">
                  <Sparkles />
                  Analyze
                </Button>
              </span>
            </section>
            <div className="source-chart-stack settings-measure" data-size="16">
              <MetabaseChart
                title="Monthly Sales for the Last 12 Months"
                description="این نمودار مجموع فروش را در هر ماه نشان می‌دهد."
                label="total sales"
                values={sales}
                updated="01:28 PM"
              />
              <MetabaseChart
                title="آمار کاربران جدید"
                description="این نمودار تعداد کاربران جدید ثبت‌شده در هر ماه را نشان می‌دهد."
                label="new users"
                values={users}
                updated="01:29 PM"
              />
            </div>
          </div>
        </main>
      </section>
      <section className="example-decisions">
        <h2>Spacing and type corrections</h2>
        <div>
          <article>
            <b>01</b>
            <h3>Page-only review</h3>
            <p>
              The dashboard example documents its content canvas; global product navigation is
              intentionally excluded.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Consistent rhythm</h3>
            <p>
              The page uses 24px outer padding, 16px section gaps and 8px inline gaps throughout.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Clear type scale</h3>
            <p>
              Titles, metadata and controls use a restrained 20/14/12px hierarchy instead of
              competing sizes.
            </p>
          </article>
          <article>
            <b>04</b>
            <h3>Quieter controls</h3>
            <p>
              Actions retain their original roles while consistent height, padding and grouping
              reduce visual noise.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
