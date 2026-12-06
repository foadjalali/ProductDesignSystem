'use client';

import {
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Code2,
  Database,
  Info,
  LoaderCircle,
  PanelLeftClose,
  Search,
  Sparkles,
  TriangleAlert,
  X,
  XCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SQLPreview } from '@/components/ui/sql-preview';
import { useState } from 'react';
import colors from 'tailwindcss/colors';
import { ProductLogo, MessageComposer } from './ChatbotExample';
import ChartsPreview from './ChartsPreview';

const tokens = [
  { label: 'Light primary', color: '#7C3AED' },
  { label: 'Light accent', color: '#059669' },
  { label: 'Light soft', color: '#F3E8FF' },
  { label: 'Dark primary', color: '#A78BFA' },
  { label: 'Dark accent', color: '#34D399' },
  { label: 'Dark soft', color: '#2E1A47' },
];
const paletteNames = [
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const;
const palettes = paletteNames.map((name) => [name, colors[name]] as const);

export default function UIKitPreview({ id, label }: { id: string; label: string }) {
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState('automatic');
  const [enabled, setEnabled] = useState(true);
  const [tab, setTab] = useState('Preview');
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('فروش ماهانه تهران در ۱۲ ماه گذشته را نشان بده');
  const [clarification, setClarification] = useState('revenue');
  const [page, setPage] = useState(3);
  if (id === 'brand-logo')
    return (
      <div className="ui-logo-spec">
        <section className="ui-logo-sizes">
          <header>
            <b>Approved sizes</b>
            <small>Use the closest fixed size; never scale freely.</small>
          </header>
          <div>
            <span>
              <ProductLogo compact size="sm" />
              <small>Mark · 24px</small>
            </span>
            <span>
              <ProductLogo compact size="md" />
              <small>Mark · 32px</small>
            </span>
            <span>
              <ProductLogo compact size="lg" />
              <small>Mark · 40px</small>
            </span>
            <span>
              <ProductLogo size="sm" />
              <small>Lockup · compact</small>
            </span>
            <span>
              <ProductLogo size="md" />
              <small>Lockup · default</small>
            </span>
          </div>
        </section>
        <section className="ui-logo-contexts">
          <header>
            <b>Product placement</b>
            <small>Keep the mark left-aligned and vertically centered.</small>
          </header>
          <div className="ui-logo-header">
            <ProductLogo size="sm" />
            <span>Workspace</span>
            <button>Help</button>
          </div>
          <div className="ui-logo-sidebar">
            <ProductLogo size="md" />
            <button>
              <PanelLeftClose />
            </button>
          </div>
        </section>
        <footer>
          <span>
            <i />
            Clear space: at least ½ mark width
          </span>
          <span>Header: 24px mark</span>
          <span>Sidebar: 32px mark</span>
        </footer>
      </div>
    );
  if (id === 'message-composer') return <MessageComposer compact />;
  if (id === 'colors')
    return (
      <div className="ui-colors">
        <div className="ui-swatches">
          {tokens.map(({ color, label }) => (
            <button
              key={color}
              onClick={() => navigator.clipboard.writeText(color)}
              title={`Copy ${color}`}
            >
              <i style={{ background: color }} />
              <b>{label}</b>
              <code>{color}</code>
            </button>
          ))}
        </div>
        <div className="ui-palettes">
          {palettes.map(([name, shades]) => (
            <div key={name}>
              <b>{name[0].toUpperCase() + name.slice(1)}</b>
              <span>
                {Object.entries(shades).map(([shade, color]) => (
                  <button
                    key={shade}
                    onClick={() => navigator.clipboard.writeText(String(color))}
                    title={`${name}-${shade} · Click to copy ${color}`}
                    style={{ background: String(color) }}
                  >
                    <small>{shade}</small>
                  </button>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  if (id === 'typography')
    return (
      <div className="ui-typography-spec">
        <header>
          <div>
            <span>Latin product UI</span>
            <b>Inter, Arial, sans-serif</b>
            <p>Data that leads to better decisions.</p>
          </div>
          <div dir="rtl">
            <span>رابط کاربری فارسی</span>
            <b>Vazirmatn, Tahoma, sans-serif</b>
            <p>داده‌هایی برای تصمیم‌های بهتر</p>
          </div>
        </header>
        <section className="ui-role-spec">
          <h3>Product roles · based on the Settings example</h3>
          <div>
            {[
              ['Page title', '30 / 38 · 700', 'Dashboard', 'داشبورد'],
              ['Section title', '20 / 28 · 600', 'Workspace', 'فضای کاری'],
              ['Card title', '16 / 24 · 600', 'Monthly sales', 'فروش ماهانه'],
              ['UI body', '14 / 22 · 400', 'Explore your data', 'داده‌ها را بررسی کنید'],
              ['Label', '13 / 20 · 500', 'Data source', 'منبع داده'],
              ['Caption', '12 / 18 · 400', 'Updated 2 min ago', '۲ دقیقه پیش به‌روزرسانی شد'],
            ].map(([role, meta, en, fa], index) => (
              <article className={`role-${index}`} key={role}>
                <header>
                  <b>{role}</b>
                  <code>{meta}</code>
                </header>
                <p>{en}</p>
                <p dir="rtl">{fa}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="ui-heading-spec">
          <h3>Semantic heading scale · rendered 1:1</h3>
          {[
            ['H1', '36 / 44', '700', 'Ask your data', 'از داده‌های خود بپرسید'],
            ['H2', '30 / 38', '700', 'Dashboard overview', 'نمای کلی داشبورد'],
            ['H3', '24 / 32', '600', 'Revenue performance', 'عملکرد درآمد'],
            ['H4', '20 / 28', '600', 'Monthly sales', 'فروش ماهانه'],
            ['H5', '16 / 24', '600', 'Query status', 'وضعیت پرس‌وجو'],
            ['H6', '14 / 20', '600', 'Data source', 'منبع داده'],
          ].map(([heading, size, weight, en, fa], index) => (
            <article className={`heading-${index + 1}`} key={heading}>
              <header>
                <b>{heading}</b>
                <code>
                  {size} · {weight}
                </code>
              </header>
              <p>{en}</p>
              <p dir="rtl">{fa}</p>
            </article>
          ))}
        </section>
        <footer>
          <span>
            <b>400</b> Body & descriptions
          </span>
          <span>
            <b>500</b> Labels & controls
          </span>
          <span>
            <b>600</b> Component titles
          </span>
          <span>
            <b>700</b> Page emphasis
          </span>
        </footer>
      </div>
    );
  if (id === 'spacing')
    return (
      <div className="ui-spacing-guide">
        <header>
          <div>
            <b>shadcn / Tailwind spacing</b>
            <small>4px base unit · Prefer gap for sibling layout</small>
          </div>
          <code>1 unit = 0.25rem</code>
        </header>
        <section>
          <b>Padding</b>
          <div>
            {[
              ['p-2', '8px', 'Icon buttons'],
              ['p-3', '12px', 'Compact controls'],
              ['p-4', '16px', 'Inputs & small cards'],
              ['p-6', '24px', 'Cards & dialogs'],
            ].map(([token, value, use]) => (
              <article key={token}>
                <code>{token}</code>
                <i style={{ padding: `${Number(value.slice(0, -2)) / 4}px` }}>
                  <u />
                </i>
                <span>
                  <strong>{value}</strong>
                  <small>{use}</small>
                </span>
              </article>
            ))}
          </div>
        </section>
        <section>
          <b>Gap</b>
          <div>
            {[
              ['gap-2', '8px', 'Inline content'],
              ['gap-3', '12px', 'Control groups'],
              ['gap-4', '16px', 'Card grids'],
              ['gap-6', '24px', 'Major groups'],
            ].map(([token, value, use]) => (
              <article key={token}>
                <code>{token}</code>
                <i className="gap-sample" style={{ gap: `${Number(value.slice(0, -2)) / 3}px` }}>
                  <u />
                  <u />
                </i>
                <span>
                  <strong>{value}</strong>
                  <small>{use}</small>
                </span>
              </article>
            ))}
          </div>
        </section>
        <section>
          <b>Margin</b>
          <div>
            {[
              ['mt-2', '8px', 'Label → help text'],
              ['mt-4', '16px', 'Local separation'],
              ['mt-6', '24px', 'Card sections'],
              ['my-8', '32px', 'Page sections'],
            ].map(([token, value, use]) => (
              <article key={token}>
                <code>{token}</code>
                <i className="margin-sample">
                  <u style={{ marginTop: `${Number(value.slice(0, -2)) / 4}px` }} />
                </i>
                <span>
                  <strong>{value}</strong>
                  <small>{use}</small>
                </span>
              </article>
            ))}
          </div>
        </section>
        <footer>
          <b>Rule</b>
          <span>
            Use <code>gap-*</code> or <code>space-y-*</code> between siblings. Reserve margin for
            separation from an external section boundary.
          </span>
        </footer>
      </div>
    );
  if (id === 'breadcrumb')
    return (
      <div className="ui-breadcrumb-demo">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Dashboards</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Monthly revenue</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <small>
          Use for hierarchy-not browser history. Collapse middle items on narrow screens.
        </small>
      </div>
    );
  if (id === 'pagination')
    return (
      <div className="ui-pagination-demo">
        <small>
          Showing {(page - 1) * 10 + 1}–{Math.min(page * 10, 86)} of 86 results
        </small>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                disabled={page === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              />
            </PaginationItem>
            {[1, 2, 3, 4, 5].map((value) => (
              <PaginationItem key={value}>
                <PaginationLink
                  isActive={page === value}
                  aria-label={`Go to page ${value}`}
                  onClick={() => setPage(value)}
                >
                  {value}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink
                isActive={page === 9}
                aria-label="Go to page 9"
                onClick={() => setPage(9)}
              >
                9
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                disabled={page === 9}
                onClick={() => setPage((value) => Math.min(9, value + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    );
  if (id === 'radius')
    return (
      <div className="ui-radius">
        {[0, 6, 10, 16].map((n) => (
          <span key={n} style={{ borderRadius: n }}>
            {n}px
          </span>
        ))}
      </div>
    );
  if (id === 'shadows')
    return (
      <div className="ui-shadows">
        <span>sm</span>
        <span>md</span>
        <span>lg</span>
      </div>
    );
  if (id === 'icons')
    return (
      <div className="ui-icon-doc">
        <div className="ui-icons">
          <Search />
          <Database />
          <BarChart3 />
          <Sparkles />
          <Code2 />
          <CircleAlert />
        </div>
        <pre>
          <code>{`import { Search, Database } from "lucide-react"\n\n<Search size={20} strokeWidth={1.75} aria-hidden="true" />`}</code>
        </pre>
      </div>
    );
  if (id === 'button')
    return (
      <div className="ui-row">
        <Button onClick={() => setLoading(!loading)}>
          {loading && <LoaderCircle className="ui-spin" />}
          {loading ? 'Generating' : 'Generate'}
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
        <Button disabled>Disabled</Button>
      </div>
    );
  if (id === 'input')
    return (
      <label className="ui-field">
        <span>Dataset name</span>
        <Input placeholder="e.g. Monthly sales" />
        <small>Use a clear, recognizable name.</small>
      </label>
    );
  if (id === 'select')
    return (
      <label className="ui-field">
        <span>Date range</span>
        <span className="ui-select-wrap">
          <select defaultValue="12m">
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="12m">Last 12 months</option>
          </select>
          <ChevronDown size={15} />
        </span>
      </label>
    );
  if (id === 'checkbox')
    return (
      <label className="ui-native-control">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        Include archived data
      </label>
    );
  if (id === 'radio')
    return (
      <div className="ui-row" role="radiogroup">
        {['automatic', 'manual'].map((value) => (
          <label key={value} className="ui-native-control">
            <input
              type="radio"
              name="mode"
              value={value}
              checked={radio === value}
              onChange={() => setRadio(value)}
            />
            {value === 'automatic' ? 'Automatic' : 'Manual'}
          </label>
        ))}
      </div>
    );
  if (id === 'switch')
    return (
      <button
        className="ui-check"
        role="switch"
        aria-checked={enabled}
        onClick={() => setEnabled(!enabled)}
      >
        <span className={`ui-switch ${enabled ? 'active' : ''}`}>
          <i />
        </span>
        Enable query validation
      </button>
    );
  if (id === 'tabs')
    return (
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          {['Preview', 'SQL', 'History'].map((value) => (
            <TabsTrigger value={value} key={value}>
              {value}
            </TabsTrigger>
          ))}
        </TabsList>
        {['Preview', 'SQL', 'History'].map((value) => (
          <TabsContent value={value} key={value}>
            <p className="ui-tab-panel">{value} content</p>
          </TabsContent>
        ))}
      </Tabs>
    );
  if (id === 'badge')
    return (
      <div className="ui-badge-grid">
        <Badge>Default</Badge>
        <Badge className="secondary">Secondary</Badge>
        <Badge className="outline">Outline</Badge>
        <Badge className="success">
          <Check size={12} />
          Success
        </Badge>
        <Badge className="warning">
          <TriangleAlert size={12} />
          Warning
        </Badge>
        <Badge className="info">
          <Info size={12} />
          Info
        </Badge>
        <Badge className="destructive">
          <X size={12} />
          Destructive
        </Badge>
        <Badge className="neutral">
          <i />
          Draft
        </Badge>
        <Badge>
          <LoaderCircle className="ui-spin" />
          Syncing
        </Badge>
      </div>
    );
  if (id === 'modal')
    return (
      <div>
        {!modal && <Button onClick={() => setModal(true)}>Open dialog</Button>}
        {modal && (
          <div className="ui-modal" role="dialog" aria-modal="true">
            <b>Run generated query?</b>
            <p>This action will access the selected data source.</p>
            <div>
              <Button variant="outline" onClick={() => setModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModal(false)}>Continue</Button>
            </div>
          </div>
        )}
      </div>
    );
  if (id === 'tooltip')
    return (
      <div className="ui-tooltip">
        <Button variant="outline">
          <Sparkles />
          Explain
        </Button>
        <span>Explain this result with AI</span>
      </div>
    );
  if (id === 'alert')
    return (
      <div className="ui-alerts">
        <div className="ui-alert">
          <Info />
          <span>
            <b>New feature available</b>
            <small>Dashboard sharing is now available.</small>
          </span>
        </div>
        <div className="ui-alert destructive">
          <XCircle />
          <span>
            <b>Query failed</b>
            <small>Review the SQL or choose another data source.</small>
          </span>
          <Button variant="outline">Retry</Button>
        </div>
      </div>
    );
  if (id === 'toast') return <ToastPlayground />;
  if (id === 'spinner')
    return (
      <div className="ui-loading-row">
        <LoaderCircle className="ui-spin size-sm" />
        <LoaderCircle className="ui-spin size-md" />
        <LoaderCircle className="ui-spin size-lg" />
        <Badge>
          <LoaderCircle className="ui-spin" />
          Syncing
        </Badge>
      </div>
    );
  if (id === 'skeleton')
    return (
      <div className="ui-skeleton-card">
        <i className="avatar" />
        <div>
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  if (id === 'progress')
    return (
      <div className="ui-progress-demo">
        <span>
          <b>Uploading dataset</b>
          <strong>64%</strong>
        </span>
        <div>
          <i />
        </div>
        <small>6.4 MB of 10 MB</small>
      </div>
    );
  if (id === 'loading-button')
    return (
      <div className="ui-row">
        <Button>
          <LoaderCircle className="ui-spin" />
          Generating
        </Button>
        <Button variant="secondary">
          <LoaderCircle className="ui-spin" />
          Please wait
        </Button>
        <Button variant="outline" disabled>
          <LoaderCircle className="ui-spin" />
          Processing
        </Button>
      </div>
    );
  if (id === 'metric-card')
    return (
      <div className="ui-metric">
        <small>Total revenue</small>
        <strong>$842,490</strong>
        <Badge>+12.4%</Badge>
        <svg viewBox="0 0 180 45">
          <path d="M0 39C25 34 31 9 57 19s32 19 56 2 40-9 67-18" />
        </svg>
      </div>
    );
  if (id === 'data-table' || id === 'query-result')
    return (
      <div className="ui-table">
        <div>
          <b>Region</b>
          <b>Revenue</b>
          <b>Growth</b>
        </div>
        {[
          ['North', '$248K', '+12%'],
          ['Central', '$191K', '+8%'],
          ['South', '$164K', '+4%'],
        ].map((r) => (
          <div key={r[0]}>
            {r.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        ))}
      </div>
    );
  if (id === 'charts') return <ChartsPreview />;
  if (id === 'filters')
    return (
      <div className="ui-row">
        <Badge>Region: All</Badge>
        <Badge>Period: 12M</Badge>
        <Button variant="ghost">Clear filters</Button>
      </div>
    );
  if (id === 'ai-prompt')
    return (
      <div className="ui-ai-prompt" dir="rtl">
        <header>
          <Sparkles />
          <b>پرسش از دستیار</b>
        </header>
        <label>از داده‌های فروش چه چیزی می‌خواهید بدانید؟</label>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} />
        <Button onClick={() => setLoading(true)}>
          {loading && <LoaderCircle className="ui-spin" />}
          {loading ? 'در حال تحلیل...' : 'Generate'}
        </Button>
      </div>
    );
  if (id === 'ai-response')
    return (
      <div className="ui-ai-response">
        <Badge>AI Insight</Badge>
        <small>Monthly Sales - Tehran</small>
        <strong>12.4B</strong>
        <p>
          Revenue increased by <b>18.2%</b> compared with the previous period.
        </p>
        <div>
          <span>
            <i />
            Jan
          </span>
          <span>
            <i />
            Apr
          </span>
          <span>
            <i />
            Jul
          </span>
          <span>
            <i />
            Oct
          </span>
          <span>
            <i />
            Dec
          </span>
        </div>
      </div>
    );
  if (id === 'ai-thinking')
    return (
      <div className="ui-ai-thinking">
        <div className="active">
          <Check />
          <span>
            <b>Understanding request</b>
            <small>Intent and entities detected</small>
          </span>
        </div>
        <i />
        <div className="active">
          <LoaderCircle className="ui-spin" />
          <span>
            <b>Retrieving context</b>
            <small>Checking metrics and schema</small>
          </span>
        </div>
        <i />
        <div>
          <span className="dot" />
          <span>
            <b>Validating result</b>
            <small>Waiting for generated query</small>
          </span>
        </div>
      </div>
    );
  if (id === 'clarification')
    return (
      <div className="ui-clarification" dir="rtl">
        <header>
          <CircleAlert />
          <span>
            <b>یک مورد نیاز به شفاف‌سازی دارد</b>
            <small>منظور شما از «فروش» کدام معیار است؟</small>
          </span>
        </header>
        {[
          ['revenue', 'مبلغ فروش'],
          ['orders', 'تعداد سفارش‌ها'],
          ['units', 'تعداد محصولات'],
        ].map(([value, text]) => (
          <label className={clarification === value ? 'active' : ''} key={value}>
            <input
              type="radio"
              name="clarification"
              checked={clarification === value}
              onChange={() => setClarification(value)}
            />
            {text}
          </label>
        ))}
      </div>
    );
  if (id === 'sql-preview')
    return (
      <SQLPreview
        sql={`SELECT month, SUM(revenue) AS sales\nFROM fact_sales\nWHERE city = 'Tehran'\nGROUP BY month\nORDER BY month;`}
      />
    );
  if (id === 'confidence')
    return (
      <div className="ui-confidence">
        <div className="score">
          <strong>94</strong>
          <small>Confidence score</small>
        </div>
        <div className="breakdown">
          {[
            ['Intent match', 98],
            ['Schema coverage', 92],
            ['Metric certainty', 91],
          ].map(([name, value]) => (
            <div key={name}>
              <span>
                <b>{name}</b>
                <em>{value}%</em>
              </span>
              <i>
                <u style={{ width: `${value}%` }} />
              </i>
            </div>
          ))}
        </div>
      </div>
    );
  if (id === 'ai-error')
    return (
      <div className="ui-error-state">
        <XCircle />
        <div>
          <b>The request could not be completed</b>
          <p>The generated query failed validation. No data was executed.</p>
          <span>
            <Button>Try again</Button>
            <Button variant="outline">View details</Button>
          </span>
        </div>
      </div>
    );
  if (id === 'error-handling')
    return (
      <div className="ui-error-flow">
        <div>
          <CircleAlert />
          <b>Detect</b>
          <small>Preserve user input</small>
        </div>
        <i />
        <div>
          <Code2 />
          <b>Explain</b>
          <small>Use actionable language</small>
        </div>
        <i />
        <div>
          <CheckCircle2 />
          <b>Recover</b>
          <small>Retry or change input</small>
        </div>
      </div>
    );
  if (id.startsWith('ai-') || ['clarification', 'sql-preview', 'confidence'].includes(id))
    return (
      <div className="ui-ai">
        <span>
          <Sparkles size={17} />
        </span>
        <div>
          <b>{label}</b>
          <p>The request is being checked against trusted context.</p>
          <code>confidence: 94%</code>
        </div>
      </div>
    );
  return (
    <div className="ui-process">
      <span>Question</span>
      <i />
      <span>Validate</span>
      <i />
      <span>Result</span>
    </div>
  );
}

function ToastPlayground() {
  const [toast, setToast] = useState<'success' | 'info' | 'warning' | 'error'>('success');
  const icon = {
    success: <CheckCircle2 />,
    info: <Info />,
    warning: <TriangleAlert />,
    error: <XCircle />,
  }[toast];
  return (
    <div className="ui-toast-playground">
      <div className="ui-row">
        {(['success', 'info', 'warning', 'error'] as const).map((type) => (
          <Button variant="outline" onClick={() => setToast(type)} key={type}>
            {type}
          </Button>
        ))}
      </div>
      <div className={`ui-toast ${toast}`}>
        {icon}
        <span>
          <b>
            {toast === 'success'
              ? 'Query completed'
              : toast === 'error'
                ? 'Query failed'
                : toast === 'warning'
                  ? 'Validation required'
                  : 'Data source updated'}
          </b>
          <small>This is a temporary {toast} message.</small>
        </span>
        <button aria-label="Dismiss toast">
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
