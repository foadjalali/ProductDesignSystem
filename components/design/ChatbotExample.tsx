'use client';

import { useState } from 'react';
import {
  BarChart3,
  Check,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  FileClock,
  Languages,
  LoaderCircle,
  Menu,
  MessageSquare,
  PanelLeftClose,
  Play,
  Plus,
  Send,
  Settings2,
  Sparkles,
  Table2,
  Trash2,
} from 'lucide-react';
import Link from 'next/link';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SQLPreview } from '@/components/ui/sql-preview';
import ExampleBreadcrumb from './ExampleBreadcrumb';
import ExampleLanguageToggle from './ExampleLanguageToggle';

export function DataMindLogo({
  compact = false,
  size = 'md',
  inverse = false,
}: {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  inverse?: boolean;
}) {
  return (
    <div
      className={`chat-brand ${compact ? 'compact' : ''} size-${size} ${inverse ? 'inverse' : ''}`}
      aria-label="DataMind Suite"
    >
      <span className="chat-logo-crop">
        <img src="/images/datamind-brain.png" alt="" />
      </span>
      {!compact && (
        <strong>
          DataMind <i>Suite</i>
        </strong>
      )}
    </div>
  );
}

export function MessageComposer({
  compact = false,
  persian = false,
  initialValue = '',
  dataSource,
}: {
  compact?: boolean;
  persian?: boolean;
  initialValue?: string;
  dataSource?: string;
}) {
  const [message, setMessage] = useState(initialValue);
  return (
    <form
      className={`chat-composer ${compact ? 'compact' : ''}`}
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor={`chat-message-${compact}`}>Message DataMind</label>
      <textarea
        id={`chat-message-${compact}`}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={
          persian ? 'درباره داده‌های خود سؤال بپرسید…' : 'Ask a question about your data…'
        }
        rows={2}
      />
      <footer>
        <button type="button" className="composer-context">
          <Database />
          {dataSource ?? (persian ? 'بدون منبع داده' : 'No data source')}
          <ChevronDown />
        </button>
        <span>{persian ? 'SQL فقط خواندنی' : 'Read-only SQL'}</span>
        <Button
          type="submit"
          size="icon"
          aria-label={persian ? 'ارسال پیام' : 'Send message'}
          disabled={!message.trim()}
        >
          <Send />
        </Button>
      </footer>
    </form>
  );
}

const chats = [
  'Revenue performance by region',
  'Customer retention overview',
  'Orders from the last 30 days',
];
const dashboards = [
  'Monthly sales for the last 12 months',
  'Customer retention and cohort health',
  'Regional order performance dashboard',
];

export function AppSidebar({
  onClose,
  persian = false,
  active = 'chat',
}: {
  onClose?: () => void;
  persian?: boolean;
  active?: 'chat' | 'settings' | 'data' | 'activity';
}) {
  const [chatHistory, setChatHistory] = useState(chats);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const deleteChat = () => {
    if (!pendingDelete) return;
    setChatHistory((history) => history.filter((chat) => chat !== pendingDelete));
    setPendingDelete(null);
  };
  return (
    <aside
      className="chat-app-sidebar settings-measure"
      data-size="16"
      aria-label={persian ? 'ناوبری محصول' : 'Product navigation'}
    >
      <header>
        <DataMindLogo />
        <button onClick={onClose} aria-label="Close sidebar">
          <PanelLeftClose />
        </button>
      </header>
      <Button className="chat-new">
        <Plus />
        {persian ? 'گفت‌وگوی جدید' : 'New conversation'}
      </Button>
      <nav>
        <section>
          <button className={`nav-section ${active === 'chat' ? 'active' : ''}`}>
            <MessageSquare />
            {persian ? 'گفت‌وگو' : 'Chat'}
            <ChevronDown />
          </button>
          <div className="chat-history">
            {chatHistory.map((chat, index) => (
              <div
                className={`chat-history-item ${active === 'chat' && index === 0 ? 'selected' : ''}`}
                key={chat}
              >
                <button className="chat-history-link" title={chat}>
                  <MessageSquare />
                  <span>{chat}</span>
                </button>
                <button
                  className="chat-delete-trigger"
                  onClick={() => setPendingDelete(chat)}
                  aria-label={persian ? `حذف گفت‌وگوی ${chat}` : `Delete ${chat}`}
                  title={persian ? 'حذف گفت‌وگو' : 'Delete conversation'}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <button className="nav-section">
            <BarChart3 />
            {persian ? 'داشبوردها' : 'BI Dashboards'}
            <ChevronDown />
          </button>
          <div className="chat-history">
            {dashboards.map((dashboard) => (
              <button key={dashboard} title={dashboard}>
                <BarChart3 />
                <span>{dashboard}</span>
              </button>
            ))}
          </div>
        </section>
        <Link
          href="/ui-kit/examples/data-management"
          className={`nav-section ${active === 'data' ? 'active' : ''}`}
        >
          <Database />
          {persian ? 'مدیریت داده' : 'Data Management'}
        </Link>
        <Link
          href="/ui-kit/examples/settings"
          className={`nav-section ${active === 'settings' ? 'active' : ''}`}
        >
          <Settings2 />
          {persian ? 'تنظیمات' : 'Settings'}
        </Link>
        <Link
          href="/ui-kit/examples/system-activity"
          className={`nav-section ${active === 'activity' ? 'active' : ''}`}
        >
          <FileClock />
          {persian ? 'فعالیت‌های سیستم' : 'System Activity'}
        </Link>
      </nav>
      <footer>
        <button className="chat-account">
          <b>AD</b>
          <span>
            <strong>Admin</strong>
            <small>admin@test.com</small>
          </span>
          <ChevronDown />
        </button>
        <button className="chat-language">
          <Languages />
          English
          <ChevronDown />
        </button>
      </footer>
      {pendingDelete && (
        <div
          className="chat-delete-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPendingDelete(null);
          }}
        >
          <div
            className="ui-modal chat-delete-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-chat-title"
            aria-describedby="delete-chat-description"
          >
            <b id="delete-chat-title">
              {persian ? 'این گفت‌وگو حذف شود؟' : 'Delete this conversation?'}
            </b>
            <p id="delete-chat-description">
              {persian
                ? `«${pendingDelete}» برای همیشه حذف می‌شود. این عملیات قابل بازگشت نیست.`
                : `“${pendingDelete}” will be permanently deleted. This action cannot be undone.`}
            </p>
            <div>
              <Button variant="outline" onClick={() => setPendingDelete(null)}>
                {persian ? 'لغو' : 'Cancel'}
              </Button>
              <Button variant="destructive" onClick={deleteChat}>
                <Trash2 />
                {persian ? 'حذف' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

const suggestions = [
  ['Explore the schema', 'What tables and relationships are available?'],
  ['Track a metric', 'Show monthly revenue for the last 12 months'],
  ['Build a dashboard', 'Create an executive sales performance dashboard'],
];

export default function ChatbotExample() {
  const [sidebar, setSidebar] = useState(false);
  const [guides, setGuides] = useState(true);
  const [persian, setPersian] = useState(false);
  return (
    <div className="chatbot-example">
      <header className="example-intro">
        <div>
          <span>PAGE PATTERN / CHATBOT HOME</span>
          <h1>A quieter start for better questions</h1>
          <p>
            Navigation, conversation context and composing are separate responsibilities. The header
            identifies the conversation; it does not compete with it.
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
          <span>Control padding</span>
        </div>
        <div>
          <b>16px</b>
          <span>Component gap</span>
        </div>
        <div>
          <b>24px</b>
          <span>Content padding</span>
        </div>
        <div>
          <b>64px</b>
          <span>Header height</span>
        </div>
        <div>
          <b>256px</b>
          <span>Sidebar width</span>
        </div>
      </div>
      <section
        className={`chat-shell ${guides ? 'show-guides' : ''} ${persian ? 'example-fa' : ''}`}
        dir={persian ? 'rtl' : 'ltr'}
        lang={persian ? 'fa' : 'en'}
      >
        <div className={`chat-sidebar-mobile ${sidebar ? 'open' : ''}`}>
          <AppSidebar persian={persian} onClose={() => setSidebar(false)} />
        </div>
        {sidebar && (
          <button
            className="chat-mobile-backdrop"
            onClick={() => setSidebar(false)}
            aria-label="Close navigation"
          />
        )}
        <AppSidebar persian={persian} />
        <main className="chat-main">
          <ExampleBreadcrumb page={persian ? 'خانه گفت‌وگو' : 'Chatbot home'} />
          <header className="chat-topbar settings-measure" data-size="24">
            <button
              className="chat-menu"
              onClick={() => setSidebar(true)}
              aria-label="Open navigation"
            >
              <Menu />
            </button>
            <div>
              <strong>{persian ? 'گفت‌وگوی جدید' : 'New conversation'}</strong>
              <span>
                <i />
                {persian ? 'بدون منبع داده' : 'No data source'}
              </span>
            </div>
            <Button variant="outline">
              <Plus />
              {persian ? 'گفت‌وگوی جدید' : 'New chat'}
            </Button>
          </header>
          <div className="chat-empty settings-measure" data-size="24">
            <div className="chat-hero-mark">
              <Sparkles />
            </div>
            <h2>{persian ? 'چه چیزی می‌خواهید بدانید؟' : 'What would you like to know?'}</h2>
            <p>
              {persian
                ? 'سؤال بپرسید، ساختار داده را بررسی کنید یا یک بینش را به داشبورد تبدیل کنید.'
                : 'Ask a question, explore your schema, or turn an insight into a dashboard.'}
            </p>
            <div className="chat-suggestions">
              {suggestions.map(([title, prompt]) => (
                <button key={title}>
                  <span>
                    <MessageSquare />
                  </span>
                  <b>{persian ? 'پرسش پیشنهادی' : title}</b>
                  <small>
                    {persian ? 'داده‌های سازمان را تحلیل و نتیجه را نمایش بده' : prompt}
                  </small>
                </button>
              ))}
            </div>
          </div>
          <div className="chat-compose-dock settings-measure" data-size="12">
            <MessageComposer persian={persian} />
            <small>
              {persian
                ? 'DataMind ممکن است اشتباه کند؛ نتایج مهم را بررسی کنید.'
                : 'DataMind can make mistakes. Validate important results.'}
            </small>
          </div>
        </main>
      </section>
      <ChatbotStateGallery persian={persian} guides={guides} />
      <section className="chat-decisions">
        <article>
          <b>01</b>
          <h3>Independent sidebar</h3>
          <p>
            A stable 256px navigation region, with history scroll and account actions pinned to the
            bottom.
          </p>
        </article>
        <article>
          <b>02</b>
          <h3>One-line header</h3>
          <p>
            Conversation title and source state are enough. Secondary controls belong in the
            composer or contextual menus.
          </p>
        </article>
        <article>
          <b>03</b>
          <h3>Reusable composer</h3>
          <p>
            The same component carries prompt, source, safety state and send action across empty and
            active chats.
          </p>
        </article>
      </section>
    </div>
  );
}

const resultData = [{ metric: 'Total users', value: 2480 }];
type ConversationState = 'ready' | 'thinking' | 'sql' | 'result';

function ChatbotStateGallery({ persian, guides }: { persian: boolean; guides: boolean }) {
  const states: { state: ConversationState; number: string; title: string; description: string }[] =
    [
      {
        state: 'ready',
        number: '01',
        title: 'Prompt ready',
        description:
          'A composed question is ready to send without replacing the empty-state guidance too early.',
      },
      {
        state: 'thinking',
        number: '02',
        title: 'Thinking',
        description:
          'The question is preserved while DataMind communicates progress in plain language.',
      },
      {
        state: 'sql',
        number: '03',
        title: 'SQL review',
        description:
          'Generated SQL is reviewable and remains explicitly read-only before execution.',
      },
      {
        state: 'result',
        number: '04',
        title: 'Successful result',
        description: 'Answer, visualization, data and SQL stay together with clear next actions.',
      },
    ];
  return (
    <section className="chat-state-gallery">
      <header>
        <span>CONVERSATION STATES</span>
        <h2>From question to trusted result</h2>
        <p>
          Four production states built from the same UI Kit components, spacing rules, and type
          hierarchy.
        </p>
      </header>
      {states.map((item) => (
        <article className="chat-state-example" key={item.state}>
          <div className="chat-state-heading">
            <span>{item.number}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
          <ConversationScreen state={item.state} persian={persian} guides={guides} />
        </article>
      ))}
    </section>
  );
}

function ConversationScreen({
  state,
  persian,
  guides,
}: {
  state: ConversationState;
  persian: boolean;
  guides: boolean;
}) {
  const [tab, setTab] = useState<'chart' | 'data' | 'sql'>(state === 'sql' ? 'sql' : 'chart');
  const question = persian ? 'تعداد کاربران را نشان بده' : 'Give me the number of users';
  const title = state === 'ready' ? (persian ? 'گفت‌وگوی جدید' : 'New conversation') : question;
  return (
    <section
      className={`chat-shell chat-state-shell ${guides ? 'show-guides' : ''} ${persian ? 'example-fa' : ''}`}
      dir={persian ? 'rtl' : 'ltr'}
      lang={persian ? 'fa' : 'en'}
    >
      <AppSidebar persian={persian} />
      <main className="chat-main">
        <header className="chat-topbar">
          <div>
            <strong>{title}</strong>
            <span>
              <Database />
              {persian ? 'پایگاه داده نمونه' : 'Sample database'}
            </span>
          </div>
          <Button variant="outline">
            <Plus />
            {persian ? 'گفت‌وگوی جدید' : 'New chat'}
          </Button>
        </header>
        <div className={`conversation-stage state-${state}`}>
          {state === 'ready' ? (
            <ReadyPrompt persian={persian} />
          ) : (
            <>
              <section className="conversation-question">
                <small>{persian ? 'شما' : 'You'}</small>
                <p>{question}</p>
              </section>
              <section className="conversation-answer">
                <header>
                  <i>D</i>
                  <b>DataMind</b>
                </header>
                {state === 'thinking' ? (
                  <div className="conversation-thinking">
                    <LoaderCircle className="ui-spin" />
                    <span>
                      <b>{persian ? 'در حال تحلیل درخواست' : 'Analyzing your request'}</b>
                      <small>
                        {persian
                          ? 'در حال بررسی ساختار داده و ساخت کوئری امن…'
                          : 'Checking the schema and preparing a safe query…'}
                      </small>
                    </span>
                  </div>
                ) : (
                  <>
                    <p>
                      {persian
                        ? 'همه رکوردهای جدول PEOPLE را به‌عنوان کاربر شمارش می‌کند.'
                        : 'Counts all records in the PEOPLE table, treating each record as a user.'}
                    </p>
                    <ResultCard
                      tab={tab}
                      onTab={setTab}
                      proposed={state === 'sql'}
                      persian={persian}
                    />
                  </>
                )}
              </section>
            </>
          )}
        </div>
        <div className="chat-compose-dock">
          <MessageComposer
            persian={persian}
            dataSource={persian ? 'پایگاه داده نمونه' : 'Sample database'}
            initialValue={
              state === 'ready'
                ? persian
                  ? 'تعداد سفارش‌ها را نشان بده'
                  : 'Give me the number of orders'
                : ''
            }
          />
          <small>
            {persian
              ? 'SQL تولیدشده را پیش از اجرا یا ذخیره بررسی کنید.'
              : 'Review generated SQL before running or saving.'}
          </small>
        </div>
      </main>
    </section>
  );
}

function ReadyPrompt({ persian }: { persian: boolean }) {
  return (
    <div className="ready-prompt chat-empty">
      <div className="chat-hero-mark">
        <Sparkles />
      </div>
      <h2>{persian ? 'چه چیزی می‌خواهید بدانید؟' : 'What would you like to know?'}</h2>
      <p>
        {persian
          ? 'سؤال بپرسید، ساختار داده را بررسی کنید یا یک بینش را به داشبورد تبدیل کنید.'
          : 'Ask a question, explore your schema, or turn an insight into a dashboard.'}
      </p>
      <div className="chat-suggestions">
        {suggestions.map(([title, prompt]) => (
          <button key={title}>
            <span>
              <MessageSquare />
            </span>
            <b>{persian ? 'پرسش پیشنهادی' : title}</b>
            <small>{persian ? 'داده‌های سازمان را تحلیل و نتیجه را نمایش بده' : prompt}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({
  tab,
  onTab,
  proposed,
  persian,
}: {
  tab: 'chart' | 'data' | 'sql';
  onTab: (tab: 'chart' | 'data' | 'sql') => void;
  proposed: boolean;
  persian: boolean;
}) {
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const sql = `SELECT COUNT(*) AS total_users\nFROM people\nLIMIT 5000;`;
  return (
    <section className="conversation-result-card">
      <header>
        <div>
          <b>{persian ? 'تعداد کاربران' : 'Number of users'}</b>
          <small>
            {persian ? 'شمارش رکوردهای جدول PEOPLE' : 'Count of records in the PEOPLE table'}
          </small>
        </div>
        <Badge className={proposed ? 'neutral' : 'success'}>
          {proposed ? 'PROPOSED' : 'SUCCESS'}
        </Badge>
      </header>
      <Tabs
        value={tab}
        onValueChange={(value) => onTab(value as 'chart' | 'data' | 'sql')}
        className="conversation-result-tabs"
      >
        <div className="result-tab-row">
          <TabsList>
            <TabsTrigger value="chart">
              <BarChart3 />
              Chart
            </TabsTrigger>
            <TabsTrigger value="data">
              <Table2 />
              Data
            </TabsTrigger>
            <TabsTrigger value="sql">
              <Code2 />
              SQL
            </TabsTrigger>
          </TabsList>
          <Button variant="ghost">
            <ExternalLink />
            Open results
          </Button>
        </div>
        <TabsContent value="chart" className="result-panel">
          <ChartContainer
            config={{ value: { label: 'Total users', color: '#4f7df3' } }}
            className="conversation-chart"
          >
            <BarChart data={resultData} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#213750" />
              <XAxis dataKey="metric" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" fill="var(--color-value)" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </TabsContent>
        <TabsContent value="data" className="result-panel">
          <div className="result-data-table">
            <span>Metric</span>
            <span>Value</span>
            <b>Total users</b>
            <strong>2,480</strong>
          </div>
        </TabsContent>
        <TabsContent value="sql" className="result-sql-panel">
          <SQLPreview
            sql={sql}
            helper={
              proposed
                ? persian
                  ? 'پیش از اجرا، کوئری تولیدشده را بررسی کنید.'
                  : 'Review the generated query before execution.'
                : undefined
            }
            runLabel={persian ? 'اجرای کوئری' : 'Run query'}
          />
        </TabsContent>
      </Tabs>
      {tab !== 'sql' && (
        <footer>
          <small>
            {proposed
              ? persian
                ? 'کوئری فقط‌خواندنی اعتبارسنجی شد.'
                : 'Validated read-only query'
              : '1 row · 49 ms'}
          </small>
          {proposed ? (
            <Button>
              <Play />
              {persian ? 'اجرای کوئری' : 'Run query'}
            </Button>
          ) : (
            <span>
              <Button variant="outline">New dashboard</Button>
              <Button>
                <Plus />
                Add
              </Button>
            </span>
          )}
        </footer>
      )}
      {!proposed && tab !== 'sql' && (
        <>
          <div className={`result-insights ${analysisOpen ? 'open' : ''}`}>
            <Sparkles />
            <b>{persian ? 'تحلیل نمودار' : 'Chart insights'}</b>
            <Button variant="outline" onClick={() => setAnalysisOpen((value) => !value)}>
              {analysisOpen
                ? persian
                  ? 'بستن تحلیل'
                  : 'Hide analysis'
                : persian
                  ? 'تحلیل'
                  : 'Analyze'}
            </Button>
          </div>
          {analysisOpen && <ResultAnalysis persian={persian} />}
        </>
      )}
    </section>
  );
}

function ResultAnalysis({ persian }: { persian: boolean }) {
  return (
    <section className="result-analysis">
      <header>
        <span>
          <Sparkles />
        </span>
        <div>
          <b>{persian ? 'خلاصه تحلیل' : 'Analysis summary'}</b>
          <small>
            {persian
              ? 'بر اساس نتیجه اجراشده و ساختار کوئری'
              : 'Based on the executed result and query structure'}
          </small>
        </div>
      </header>
      <p>
        {persian
          ? 'جدول PEOPLE شامل ۲٬۴۸۰ رکورد است. چون کوئری همه ردیف‌ها را بدون فیلتر شمارش کرده، این عدد تعداد رکوردهای ذخیره‌شده را نشان می‌دهد و لزوماً معادل کاربران فعال یا یکتای کسب‌وکار نیست.'
          : 'The PEOPLE table contains 2,480 records. Because the query counts every row without filters, this represents stored records—not necessarily unique or currently active users.'}
      </p>
      <div>
        <span>
          <b>{persian ? 'آنچه می‌دانیم' : 'What we know'}</b>
          <small>
            {persian
              ? '۲٬۴۸۰ رکورد در منبع فعلی شمارش شده است.'
              : '2,480 records were counted in the current source.'}
          </small>
        </span>
        <span>
          <b>{persian ? 'محدودیت تفسیر' : 'Interpretation limit'}</b>
          <small>
            {persian
              ? 'تعریف کاربر فعال یا وضعیت حساب اعمال نشده است.'
              : 'No active-user definition or account-status filter was applied.'}
          </small>
        </span>
        <span>
          <b>{persian ? 'گام بعدی' : 'Suggested next step'}</b>
          <small>
            {persian
              ? 'نتیجه را بر اساس وضعیت فعال یا شناسه یکتا تفکیک کنید.'
              : 'Break the count down by active status or distinct user ID.'}
          </small>
        </span>
      </div>
    </section>
  );
}
