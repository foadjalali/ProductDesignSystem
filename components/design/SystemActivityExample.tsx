'use client';
import { useMemo, useState } from 'react';
import {
  Activity,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  Database,
  Download,
  Filter,
  LayoutDashboard,
  Search,
  User,
  X,
} from 'lucide-react';
import { AppSidebar } from './ChatbotExample';
import ExampleBreadcrumb from './ExampleBreadcrumb';
import ExampleLanguageToggle from './ExampleLanguageToggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const events = [
  {
    id: 'evt_8f21',
    time: 'Today · 10:22 AM',
    type: 'Dashboard',
    title: 'Dashboard created',
    description: 'Untitled dashboard was created from an accepted AI result.',
    actor: 'Admin User',
    source: 'DataMind',
    target: 'Untitled dashboard',
    status: 'Successful',
  },
  {
    id: 'evt_8f20',
    time: 'Today · 10:21 AM',
    type: 'Publish',
    title: 'Dashboard published',
    description: 'Monthly Sales dashboard was published to Metabase.',
    actor: 'Admin User',
    source: 'Metabase Production',
    target: 'Monthly Sales',
    status: 'Successful',
  },
  {
    id: 'evt_8f19',
    time: 'Today · 9:46 AM',
    type: 'Query',
    title: 'AI query executed',
    description: 'A validated read-only query completed against Sales Database.',
    actor: 'Sara Rahimi',
    source: 'Sales Database',
    target: 'orders',
    status: 'Successful',
  },
  {
    id: 'evt_8f18',
    time: 'Yesterday · 4:28 PM',
    type: 'Chat',
    title: 'Conversation started',
    description: 'A new conversation was created without a selected dashboard.',
    actor: 'Mehdi Karimi',
    source: 'AI assistant',
    target: 'Revenue analysis',
    status: 'Successful',
  },
  {
    id: 'evt_8f17',
    time: 'Yesterday · 2:14 PM',
    type: 'Data',
    title: 'Active database changed',
    description: 'The active AI query database changed to Sales Database.',
    actor: 'Admin User',
    source: 'Metabase Production',
    target: 'Sales Database',
    status: 'Successful',
  },
  {
    id: 'evt_8e90',
    time: 'Aug 5, 2026 · 11:08 AM',
    type: 'Query',
    title: 'Query validation failed',
    description: 'A generated query referenced a column that was not available.',
    actor: 'AI assistant',
    source: 'Sales Database',
    target: 'orders.revenue',
    status: 'Failed',
  },
  {
    id: 'evt_8d72',
    time: 'Jul 16, 2026 · 3:40 PM',
    type: 'Data',
    title: 'Schema context uploaded',
    description: 'A reviewed SQL schema was added to RAG context.',
    actor: 'Admin User',
    source: 'DataMind',
    target: 'Sales Database',
    status: 'Successful',
  },
  {
    id: 'evt_8c14',
    time: 'Jun 3, 2026 · 9:15 AM',
    type: 'Publish',
    title: 'Dashboard published',
    description: 'Customer Retention was published to Metabase.',
    actor: 'Sara Rahimi',
    source: 'Metabase Production',
    target: 'Customer Retention',
    status: 'Successful',
  },
  {
    id: 'evt_7b31',
    time: 'Dec 18, 2025 · 1:22 PM',
    type: 'Dashboard',
    title: 'Dashboard deleted',
    description: 'An unused draft dashboard was removed.',
    actor: 'Admin User',
    source: 'DataMind',
    target: 'Sales draft',
    status: 'Successful',
  },
  {
    id: 'evt_6a20',
    time: 'Aug 9, 2025 · 10:04 AM',
    type: 'Chat',
    title: 'Conversation archived',
    description: 'A completed analysis conversation was archived.',
    actor: 'Mehdi Karimi',
    source: 'AI assistant',
    target: 'Product analysis',
    status: 'Successful',
  },
  {
    id: 'evt_5120',
    time: 'Mar 21, 2025 · 5:51 PM',
    type: 'Data',
    title: 'Metabase connection added',
    description: 'The production Metabase connection became available.',
    actor: 'Admin User',
    source: 'Settings',
    target: 'Metabase Production',
    status: 'Successful',
  },
  {
    id: 'evt_4011',
    time: 'Nov 2, 2024 · 8:30 AM',
    type: 'Dashboard',
    title: 'First dashboard created',
    description: 'The first workspace dashboard was created.',
    actor: 'Admin User',
    source: 'DataMind',
    target: 'Executive Overview',
    status: 'Successful',
  },
];
const iconFor = (type: string) =>
  type === 'Chat'
    ? Bot
    : type === 'Query' || type === 'Data'
      ? Database
      : type === 'Dashboard' || type === 'Publish'
        ? LayoutDashboard
        : Activity;
const pageSize = 10;
const last30DayIds = new Set([
  'evt_8f21',
  'evt_8f20',
  'evt_8f19',
  'evt_8f18',
  'evt_8f17',
  'evt_8e90',
]);
const last12MonthIds = new Set(events.slice(0, 10).map((event) => event.id));

export default function SystemActivityExample() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [period, setPeriod] = useState('All time');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<(typeof events)[number] | null>(null);
  const [persian, setPersian] = useState(false);
  const [guides, setGuides] = useState(true);
  const t = persian
    ? {
        title: 'فعالیت‌های سیستم',
        desc: 'رویدادهای مهم کاربران و سیستم را مشاهده کنید. این صفحه فقط خواندنی است.',
        export: 'خروجی CSV',
        events: 'رویدادهای نتایج فعلی',
        success: 'موفق',
        failed: 'ناموفق',
        source: 'محاسبه‌شده از رویدادهای بارگذاری‌شده و فیلترهای فعال.',
        search: 'جست‌وجو',
        placeholder: 'رویداد، کاربر یا مقصد…',
        eventType: 'نوع رویداد',
        allTypes: 'همه انواع رویداد',
        dateRange: 'بازه زمانی',
        allTime: 'همه زمان‌ها',
        last30: '۳۰ روز گذشته',
        last12: '۱۲ ماه گذشته',
        event: 'رویداد',
        actor: 'انجام‌دهنده',
        target: 'منبع / مقصد',
        time: 'زمان',
        showing: 'نمایش',
        of: 'از',
        page: 'صفحه',
        previous: 'قبلی',
        next: 'بعدی',
        noResults: 'رویدادی پیدا نشد',
        tryAgain: 'عبارت یا فیلتر دیگری را امتحان کنید.',
        showSpacing: 'نمایش فاصله‌ها',
        hideSpacing: 'پنهان‌کردن فاصله‌ها',
      }
    : {
        title: 'System Activity',
        desc: 'Review important user and system events. This page is read-only.',
        export: 'Export CSV',
        events: 'Events in current results',
        success: 'Successful',
        failed: 'Failed',
        source: 'Calculated from the currently loaded events and active filters.',
        search: 'Search',
        placeholder: 'Events, people, or targets...',
        eventType: 'Event type',
        allTypes: 'All event types',
        dateRange: 'Date range',
        allTime: 'All time',
        last30: 'Last 30 days',
        last12: 'Last 12 months',
        event: 'Event',
        actor: 'Actor',
        target: 'Source / Target',
        time: 'Time',
        showing: 'Showing',
        of: 'of',
        page: 'Page',
        previous: 'Previous',
        next: 'Next',
        noResults: 'No matching events',
        tryAgain: 'Try a different search or event type.',
        showSpacing: 'Show spacing',
        hideSpacing: 'Hide spacing',
      };
  const filtered = useMemo(
    () =>
      events.filter((event) => {
        const matchesPeriod =
          period === 'All time' ||
          (period === 'Last 30 days' && last30DayIds.has(event.id)) ||
          (period === 'Last 12 months' && last12MonthIds.has(event.id));
        return (
          matchesPeriod &&
          (type === 'All' || event.type === type) &&
          `${event.title} ${event.actor} ${event.source} ${event.target}`
            .toLowerCase()
            .includes(query.trim().toLowerCase())
        );
      }),
    [period, query, type],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const successful = filtered.filter((event) => event.status === 'Successful').length;
  const attention = filtered.length - successful;
  const resetPage = () => setPage(1);
  return (
    <div className={`settings-example activity-example ${guides ? 'show-guides' : ''}`}>
      <header className="example-intro">
        <div>
          <span>PAGE PATTERN / SYSTEM ACTIVITY</span>
          <h1>System Activity</h1>
          <p>
            A readable operational record of important actions across DataMind, AI queries, data
            access, and publishing.
          </p>
        </div>
        <div className="example-intro-actions">
          <ExampleLanguageToggle persian={persian} onChange={setPersian} />
          <Button variant="outline" onClick={() => setGuides(!guides)}>
            {guides ? t.hideSpacing : t.showSpacing}
          </Button>
        </div>
      </header>
      <div className="example-rules">
        <div>
          <b>8px</b>
          <span>Base unit</span>
        </div>
        <div>
          <b>16px</b>
          <span>Control gap</span>
        </div>
        <div>
          <b>24px</b>
          <span>Card padding</span>
        </div>
        <div>
          <b>32px</b>
          <span>Section rhythm</span>
        </div>
        <div>
          <b>14px</b>
          <span>UI text</span>
        </div>
        <div>
          <b>10</b>
          <span>Rows per page</span>
        </div>
      </div>
      <section
        className={`settings-product-shell ${persian ? 'example-fa' : ''}`}
        dir={persian ? 'rtl' : 'ltr'}
        lang={persian ? 'fa' : 'en'}
      >
        <AppSidebar persian={persian} active="activity" />
        <main className="settings-canvas">
          <ExampleBreadcrumb page={t.title} />
          <div className="settings-measure" data-size="32">
            <div className="settings-page-head">
              <div>
                <h2>{t.title}</h2>
                <p>{t.desc}</p>
              </div>
              <Button variant="outline">
                <Download />
                {t.export}
              </Button>
            </div>
          </div>
          <section className="activity-stats">
            <article>
              <span>
                <Activity />
              </span>
              <div>
                <small>{t.events}</small>
                <b>{filtered.length}</b>
              </div>
            </article>
            <article>
              <span>
                <Check />
              </span>
              <div>
                <small>{t.success}</small>
                <b>{successful}</b>
              </div>
            </article>
            <article>
              <span>
                <Clock3 />
              </span>
              <div>
                <small>{t.failed}</small>
                <b>{attention}</b>
              </div>
            </article>
          </section>
          <p className="activity-stats-source">{t.source}</p>
          <section className="activity-card">
            <header className="activity-toolbar">
              <label className="activity-field activity-search">
                <span>{t.search}</span>
                <div>
                  <Search />
                  <input
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      resetPage();
                    }}
                    placeholder={t.placeholder}
                  />
                </div>
              </label>
              <label className="activity-field activity-filter">
                <span>{t.eventType}</span>
                <div>
                  <Filter />
                  <select
                    value={type}
                    onChange={(event) => {
                      setType(event.target.value);
                      resetPage();
                    }}
                  >
                    {['All', 'Dashboard', 'Publish', 'Query', 'Chat', 'Data'].map((item) => (
                      <option value={item} key={item}>
                        {item === 'All' ? t.allTypes : item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown />
                </div>
              </label>
              <label className="activity-field activity-filter">
                <span>{t.dateRange}</span>
                <div>
                  <Clock3 />
                  <select
                    value={period}
                    onChange={(event) => {
                      setPeriod(event.target.value);
                      resetPage();
                    }}
                  >
                    <option value="All time">{t.allTime}</option>
                    <option value="Last 30 days">{t.last30}</option>
                    <option value="Last 12 months">{t.last12}</option>
                  </select>
                  <ChevronDown />
                </div>
              </label>
            </header>
            <div className="activity-table">
              <div className="activity-table-head">
                <span>{t.event}</span>
                <span>{t.actor}</span>
                <span>{t.target}</span>
                <span>{t.time}</span>
              </div>
              {visible.map((event) => {
                const Icon = iconFor(event.type);
                return (
                  <button onClick={() => setSelected(event)} key={event.id}>
                    <span className="activity-event">
                      <i>
                        <Icon />
                      </i>
                      <span>
                        <b>{event.title}</b>
                        <small>{event.description}</small>
                      </span>
                    </span>
                    <span className="activity-actor">
                      <User />
                      {event.actor}
                    </span>
                    <span>
                      <b>{event.source}</b>
                      <small>{event.target}</small>
                    </span>
                    <span>{event.time}</span>
                  </button>
                );
              })}
            </div>
            {filtered.length === 0 ? (
              <div className="activity-empty">
                <Search />
                <b>{t.noResults}</b>
                <small>{t.tryAgain}</small>
              </div>
            ) : (
              <footer className="activity-pagination">
                <small>
                  {t.showing} {(page - 1) * pageSize + 1}–
                  {Math.min(page * pageSize, filtered.length)} {t.of} {filtered.length}
                </small>
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious disabled={page === 1} onClick={() => setPage(page - 1)}>
                        {t.previous}
                      </PaginationPrevious>
                    </PaginationItem>
                    {Array.from({ length: pages }, (_, index) => index + 1).map((value) => (
                      <PaginationItem key={value}>
                        <PaginationLink
                          isActive={page === value}
                          aria-label={`${t.page} ${value}`}
                          onClick={() => setPage(value)}
                        >
                          {value}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext disabled={page === pages} onClick={() => setPage(page + 1)}>
                        {t.next}
                      </PaginationNext>
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </footer>
            )}
          </section>
          {selected && (
            <div className="activity-backdrop" onClick={() => setSelected(null)}>
              <aside className="activity-detail" onClick={(event) => event.stopPropagation()}>
                <header>
                  <div>
                    <Badge className="neutral">{selected.type}</Badge>
                    <h3>{selected.title}</h3>
                  </div>
                  <button onClick={() => setSelected(null)}>
                    <X />
                  </button>
                </header>
                <p>{selected.description}</p>
                <dl>
                  <div>
                    <dt>Event ID</dt>
                    <dd>
                      <code>{selected.id}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.actor}</dt>
                    <dd>{selected.actor}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{selected.source}</dd>
                  </div>
                  <div>
                    <dt>Target</dt>
                    <dd>{selected.target}</dd>
                  </div>
                  <div>
                    <dt>{t.time}</dt>
                    <dd>{selected.time}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      <Badge className={selected.status === 'Successful' ? 'success' : 'warning'}>
                        {selected.status}
                      </Badge>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          )}
        </main>
      </section>
    </div>
  );
}
