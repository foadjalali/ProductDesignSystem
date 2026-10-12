'use client';

import {
  Ban,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Copy,
  Database,
  ExternalLink,
  KeyRound,
  Languages,
  LockKeyhole,
  Mail,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  TestTube2,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ExampleBreadcrumb from './ExampleBreadcrumb';
import ExampleLanguageToggle from './ExampleLanguageToggle';
import { AppSidebar } from './ChatbotExample';

const Measure = ({ children, size }: { children: React.ReactNode; size: string }) => (
  <div className="settings-measure" data-size={size}>
    {children}
  </div>
);

export default function SettingsExample() {
  const [guides, setGuides] = useState(true);
  const [tab, setTab] = useState<'overview' | 'ai' | 'integrations' | 'members' | 'security'>(
    'overview',
  );
  const [persian, setPersian] = useState(false);
  return (
    <div className={`settings-example ${guides ? 'show-guides' : ''}`}>
      <header className="example-intro">
        <div>
          <span>PAGE PATTERN / PRODUCTION REDESIGN</span>
          <h1>Settings</h1>
          <p>
            A quieter settings surface with clear hierarchy, fewer repeated descriptions and
            predictable spacing.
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
          <b>1</b>
          <span>Page description</span>
        </div>
      </div>
      <section
        className={`settings-product-shell ${persian ? 'example-fa' : ''}`}
        dir={persian ? 'rtl' : 'ltr'}
        lang={persian ? 'fa' : 'en'}
      >
        <AppSidebar persian={persian} active="settings" />
        <main className="settings-canvas">
          <ExampleBreadcrumb page={persian ? 'تنظیمات' : 'Settings'} />
          <Measure size="32">
            <div className="settings-page-head">
              <div>
                <h2>{persian ? 'تنظیمات' : 'Settings'}</h2>
                <p>
                  {persian
                    ? 'تنظیمات فضای کاری، دسترسی‌ها، اتصال‌ها و امنیت را مدیریت کنید.'
                    : 'Manage workspace preferences, access, integrations and security.'}
                </p>
              </div>
              {tab === 'overview' && (
                <Button>{persian ? 'ویرایش فضای کاری' : 'Edit workspace'}</Button>
              )}
            </div>
          </Measure>
          <nav className="settings-tabs">
            {(
              [
                ['overview', persian ? 'نمای کلی' : 'Overview'],
                ['ai', persian ? 'مدل‌های هوش مصنوعی' : 'AI Models'],
                ['integrations', persian ? 'اتصال‌ها' : 'Integrations'],
                ['members', persian ? 'اعضا' : 'Members'],
                ['security', persian ? 'امنیت' : 'Security'],
              ] as const
            ).map(([value, label]) => (
              <button
                className={tab === value ? 'active' : ''}
                onClick={() => setTab(value)}
                key={value}
              >
                {label}
              </button>
            ))}
          </nav>
          {tab === 'ai' ? (
            <AIModels persian={persian} />
          ) : tab === 'integrations' ? (
            <Integrations persian={persian} />
          ) : tab === 'members' ? (
            <Members persian={persian} />
          ) : tab === 'security' ? (
            <Security persian={persian} onNavigate={setTab} />
          ) : (
            <Overview persian={persian} />
          )}
        </main>
      </section>
      <section className="example-decisions">
        <h2>What changed-and why</h2>
        <div>
          <article>
            <b>01</b>
            <h3>Safe by default</h3>
            <p>Connected provider details are read-only until the user explicitly chooses Edit.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Clear creation mode</h3>
            <p>
              Add provider opens an empty, focused form without confusing saved values with
              placeholders.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Scan before read</h3>
            <p>Status, default state and model name remain visible in the provider list.</p>
          </article>
          <article>
            <b>04</b>
            <h3>Predictable actions</h3>
            <p>Primary and secondary actions stay together and change with the current mode.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

function Overview({ persian }: { persian: boolean }) {
  return (
    <>
      <Measure size="24">
        <section className="settings-panel workspace-panel">
          <header>
            <span>
              <Settings2 />
              <b>{persian ? 'فضای کاری' : 'Workspace'}</b>
            </span>
            <Badge className="neutral">Admin</Badge>
          </header>
          <div className="settings-definition">
            <div>
              <small>Workspace name</small>
              <strong>DataMind Analytics</strong>
            </div>
            <div>
              <small>Timezone</small>
              <strong>UTC</strong>
            </div>
            <div>
              <small>Language</small>
              <strong>English</strong>
            </div>
            <div>
              <small>Your role</small>
              <strong>Administrator</strong>
            </div>
          </div>
        </section>
      </Measure>
      <div className="settings-grid">
        <Measure size="16">
          <section className="settings-panel">
            <header>
              <span>
                <Bot />
                <b>AI &amp; data connections</b>
              </span>
              <Button variant="ghost">
                Manage <ChevronRight />
              </Button>
            </header>
            <div className="settings-list">
              <article>
                <span className="settings-item-icon">
                  <Bot />
                </span>
                <div>
                  <b>AI provider</b>
                  <small>OpenAI-compatible provider</small>
                </div>
                <Badge className="warning">Setup required</Badge>
              </article>
              <article>
                <span className="settings-item-icon">
                  <Database />
                </span>
                <div>
                  <b>Metabase</b>
                  <small>Analytics workspace</small>
                </div>
                <Badge className="success">Connected</Badge>
              </article>
              <article>
                <span className="settings-item-icon">
                  <Database />
                </span>
                <div>
                  <b>Sample database</b>
                  <small>SQLite · read-only</small>
                </div>
                <Badge className="success">Connected</Badge>
              </article>
            </div>
          </section>
        </Measure>
        <Measure size="16">
          <section className="settings-panel">
            <header>
              <span>
                <Users />
                <b>Workspace access</b>
              </span>
              <Button variant="ghost">
                Manage <ChevronRight />
              </Button>
            </header>
            <div className="settings-stats">
              <div>
                <strong>8</strong>
                <small>Active members</small>
              </div>
              <div>
                <strong>2</strong>
                <small>Administrators</small>
              </div>
            </div>
            <div className="settings-list compact">
              <article>
                <span className="settings-item-icon">
                  <Languages />
                </span>
                <div>
                  <b>Default language</b>
                  <small>English</small>
                </div>
              </article>
              <article>
                <span className="settings-item-icon">
                  <KeyRound />
                </span>
                <div>
                  <b>Invitations</b>
                  <small>Admin approval required</small>
                </div>
              </article>
            </div>
          </section>
        </Measure>
      </div>
      <Measure size="24">
        <section className="settings-panel security-panel">
          <header>
            <span>
              <LockKeyhole />
              <b>Security</b>
            </span>
            <Button variant="ghost">
              Review <ChevronRight />
            </Button>
          </header>
          <div>
            <span>
              <ShieldCheck />
              Role-based access
            </span>
            <span>
              <KeyRound />
              Encrypted provider secrets
            </span>
            <span>
              <Check />
              Read-only query enforcement
            </span>
          </div>
        </section>
      </Measure>
    </>
  );
}

function Security({
  persian,
  onNavigate,
}: {
  persian: boolean;
  onNavigate: (tab: 'ai' | 'members') => void;
}) {
  const t = persian
    ? {
        title: 'وضعیت امنیت',
        desc: 'ببینید DataMind چگونه از فضای کاری و داده‌ها محافظت می‌کند و تنظیمات مرتبط را از کجا تغییر دهید.',
        healthy: 'همه محافظت‌ها فعال‌اند',
        healthyDesc: 'در حال حاضر اقدامی از طرف شما لازم نیست.',
        automatic: 'محافظت‌های خودکار',
        automaticDesc: 'این موارد همیشه توسط سیستم اعمال می‌شوند و کلید روشن/خاموش ندارند.',
        roles: 'دسترسی مبتنی بر نقش',
        rolesDesc: 'هر عضو فقط به قابلیت‌های مجاز برای نقش خود دسترسی دارد.',
        rolesMeta: 'نقش فعلی شما: مدیر',
        secrets: 'رمزگذاری اطلاعات اتصال',
        secretsDesc: 'کلیدهای API و اطلاعات حساس ارائه‌دهندگان به‌صورت رمزگذاری‌شده ذخیره می‌شوند.',
        secretsMeta: 'در حالت ذخیره رمزگذاری می‌شود',
        queries: 'اجرای فقط‌خواندنی کوئری',
        queriesDesc:
          'فقط دستورهای SELECT و CTE اعتبارسنجی‌شده اجازه اجرا دارند و داده‌ها تغییر نمی‌کنند.',
        queriesMeta: 'برای همه اتصال‌ها اعمال می‌شود',
        related: 'تنظیمات مرتبط',
        relatedDesc: 'برای تغییر دسترسی افراد یا اطلاعات اتصال، از بخش مربوط استفاده کنید.',
        members: 'مدیریت اعضا و نقش‌ها',
        providers: 'مدیریت کلیدها و اتصال‌ها',
        active: 'فعال',
        managed: 'توسط سیستم مدیریت می‌شود',
      }
    : {
        title: 'Security status',
        desc: 'See how DataMind protects your workspace and data, and where to manage related settings.',
        healthy: 'All protections are active',
        healthyDesc: 'No action is required from you right now.',
        automatic: 'Automatic protections',
        automaticDesc:
          'These safeguards are always enforced by the system and do not have on/off controls.',
        roles: 'Role-based access',
        rolesDesc: 'Each member can only use the capabilities allowed by their assigned role.',
        rolesMeta: 'Your current role: Administrator',
        secrets: 'Encrypted connection credentials',
        secretsDesc: 'API keys and sensitive provider details are stored encrypted.',
        secretsMeta: 'Encrypted at rest',
        queries: 'Read-only query execution',
        queriesDesc:
          'Only validated SELECT and CTE statements can run, so source data cannot be changed.',
        queriesMeta: 'Enforced for every connection',
        related: 'Related settings',
        relatedDesc: 'Use the relevant section to change member access or connection credentials.',
        members: 'Manage members and roles',
        providers: 'Manage keys and connections',
        active: 'Active',
        managed: 'Managed by the system',
      };
  const protections = [
    { icon: <UserCheck />, title: t.roles, desc: t.rolesDesc, meta: t.rolesMeta },
    { icon: <KeyRound />, title: t.secrets, desc: t.secretsDesc, meta: t.secretsMeta },
    { icon: <LockKeyhole />, title: t.queries, desc: t.queriesDesc, meta: t.queriesMeta },
  ];
  return (
    <div className="security-page">
      <Measure size="24">
        <header className="ai-models-head">
          <div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
        </header>
      </Measure>
      <section className="security-protections">
        <header>
          <div>
            <h4>{t.automatic}</h4>
            <p>
              {t.automaticDesc} {t.healthyDesc}
            </p>
          </div>
          <Badge className="success">
            <Check />
            {t.healthy}
          </Badge>
        </header>
        <div>
          {protections.map((item) => (
            <article key={item.title}>
              <span className="security-protection-icon">{item.icon}</span>
              <div>
                <b>{item.title}</b>
                <p>{item.desc}</p>
                <small>
                  <Check />
                  {item.meta}
                </small>
              </div>
              <Badge className="success">
                <Check />
                {t.active}
              </Badge>
            </article>
          ))}
        </div>
      </section>
      <section className="security-related">
        <div>
          <h4>{t.related}</h4>
          <p>{t.relatedDesc}</p>
        </div>
        <span>
          <Button variant="outline" onClick={() => onNavigate('members')}>
            <Users />
            {t.members}
          </Button>
          <Button variant="outline" onClick={() => onNavigate('ai')}>
            <KeyRound />
            {t.providers}
          </Button>
        </span>
      </section>
    </div>
  );
}

function AIModels({ persian }: { persian: boolean }) {
  const [mode, setMode] = useState<'view' | 'edit' | 'new'>('view');
  const isView = mode === 'view';
  const isNew = mode === 'new';
  const copy = persian
    ? {
        title: 'ارائه‌دهندگان هوش مصنوعی',
        desc: 'مدل‌هایی را که DataMind برای پاسخ‌گویی و تحلیل استفاده می‌کند مدیریت کنید.',
        add: 'افزودن ارائه‌دهنده',
        configured: 'ارائه‌دهندگان متصل',
        active: 'فعال',
        connected: 'متصل',
        edit: 'ویرایش',
        cancel: 'لغو',
        save: 'ذخیره تغییرات',
        create: 'افزودن ارائه‌دهنده',
        currentTitle: 'OpenAI سازمان',
        newTitle: 'ارائه‌دهنده جدید',
        currentDesc: 'جزئیات اتصال ذخیره‌شده و تنظیمات مدل',
        newDesc: 'برای اتصال یک مدل جدید، اطلاعات زیر را وارد کنید.',
        test: 'تست اتصال',
      }
    : {
        title: 'AI providers',
        desc: 'Manage the models DataMind uses for answers and analysis.',
        add: 'Add provider',
        configured: 'Configured providers',
        active: 'Active',
        connected: 'Connected',
        edit: 'Edit',
        cancel: 'Cancel',
        save: 'Save changes',
        create: 'Create provider',
        currentTitle: 'OpenAI production',
        newTitle: 'New AI provider',
        currentDesc: 'Saved connection details and model settings',
        newDesc: 'Enter the details below to connect a new model.',
        test: 'Test connection',
      };
  return (
    <div className="ai-models">
      <Measure size="24">
        <header className="ai-models-head">
          <div>
            <h3>{copy.title}</h3>
            <p>{copy.desc}</p>
          </div>
          <Button onClick={() => setMode('new')}>
            <Plus />
            {copy.add}
          </Button>
        </header>
      </Measure>
      <div className="ai-provider-layout">
        <aside className="ai-provider-list">
          <header>
            <span>{copy.configured}</span>
            <Badge className="neutral">1</Badge>
          </header>
          <button className={!isNew ? 'active' : ''} onClick={() => setMode('view')}>
            <span className="settings-item-icon">
              <Bot />
            </span>
            <span>
              <b>OpenAI production</b>
              <small>gpt-4.1-mini</small>
            </span>
            <i>
              <Check />
              {copy.active}
            </i>
          </button>
          <button className={isNew ? 'active new' : 'new'} onClick={() => setMode('new')}>
            <span className="settings-item-icon">
              <Plus />
            </span>
            <span>
              <b>{copy.add}</b>
              <small>{persian ? 'اتصال یک مدل جدید' : 'Connect another model'}</small>
            </span>
          </button>
        </aside>
        <section className="ai-provider-card">
          <header>
            <div>
              <span className="settings-item-icon">
                <Bot />
              </span>
              <div>
                <h4>{isNew ? copy.newTitle : copy.currentTitle}</h4>
                <p>{isNew ? copy.newDesc : copy.currentDesc}</p>
              </div>
            </div>
            <span>
              {!isNew && (
                <Badge className="success">
                  <Check />
                  {copy.connected}
                </Badge>
              )}
              {isView && (
                <Button variant="outline" onClick={() => setMode('edit')}>
                  <Pencil />
                  {copy.edit}
                </Button>
              )}
              {!isView && (
                <Button variant="ghost" onClick={() => setMode('view')}>
                  <X />
                  {copy.cancel}
                </Button>
              )}
            </span>
          </header>
          <ProviderForm key={mode} disabled={isView} empty={isNew} persian={persian} />
          <footer>
            {!isView && (
              <>
                <Button variant="outline">
                  <TestTube2 />
                  {copy.test}
                </Button>
                <Button>{isNew ? copy.create : copy.save}</Button>
              </>
            )}
          </footer>
        </section>
      </div>
    </div>
  );
}

function ProviderForm({
  disabled,
  empty,
  persian,
}: {
  disabled: boolean;
  empty: boolean;
  persian: boolean;
}) {
  const fields = [
    ['Provider name', 'e.g. OpenAI production', 'OpenAI production'],
    ['Model', 'e.g. gpt-4.1-mini', 'gpt-4.1-mini'],
    ['Base URL', 'https://api.openai.com/v1', 'https://api.openai.com/v1'],
    ['API key', 'sk-••••••••••••', 'sk-••••••••9f2a'],
    ['Organization (optional)', 'e.g. org_...', 'org_datamind'],
    ['Temperature', 'e.g. 0.1', '0.1'],
    ['Timeout (seconds)', 'e.g. 60', '60'],
    ['Maximum output tokens', 'e.g. 4096', '4096'],
  ];
  return (
    <div className="ai-provider-form">
      {fields.map(([label, placeholder, value], index) => (
        <label className={index === 2 || index === 3 ? 'wide' : ''} key={label}>
          <span>{label}</span>
          <input
            type={label === 'API key' ? 'password' : 'text'}
            disabled={disabled}
            defaultValue={empty ? '' : value}
            placeholder={placeholder}
          />
          {index === 3 && (
            <small>
              {persian
                ? 'کلید API رمزگذاری‌شده ذخیره می‌شود.'
                : 'Your API key is stored encrypted.'}
            </small>
          )}
        </label>
      ))}
      <div className="ai-provider-options">
        <label>
          <input type="checkbox" defaultChecked={!empty} disabled={disabled} />
          {persian ? 'قابل استفاده در گفتگو' : 'Available in Chat'}
        </label>
        <label>
          <input type="checkbox" defaultChecked={!empty} disabled={disabled} />
          {persian ? 'ارائه‌دهنده پیش‌فرض' : 'Default provider'}
        </label>
      </div>
    </div>
  );
}

function Integrations({ persian }: { persian: boolean }) {
  const [mode, setMode] = useState<'view' | 'edit' | 'new'>('view');
  const [addingDatabase, setAddingDatabase] = useState(false);
  const [activeDatabase, setActiveDatabase] = useState('sales');
  const [draftDatabase, setDraftDatabase] = useState('sales');
  const isNew = mode === 'new';
  const isView = mode === 'view';
  const databases = {
    sales: { name: 'Sales Database', type: 'PostgreSQL', id: '1', schemas: '1', tables: '4' },
    warehouse: {
      name: 'Analytics Warehouse',
      type: 'PostgreSQL',
      id: '3',
      schemas: '6',
      tables: '42',
    },
    events: { name: 'Product Events', type: 'BigQuery', id: '6', schemas: '3', tables: '19' },
  } as const;
  useEffect(() => {
    const saved = localStorage.getItem('datamind-active-database');
    if (saved && saved in databases) {
      setActiveDatabase(saved);
      setDraftDatabase(saved);
    }
  }, []);
  const selectedDatabase = databases[activeDatabase as keyof typeof databases];
  const t = persian
    ? {
        title: 'اتصال‌های داده',
        desc: 'اتصال Metabase و دیتابیس فعالی را که هوش مصنوعی برای اجرای کوئری استفاده می‌کند مدیریت کنید.',
        add: 'افزودن اتصال',
        configured: 'اتصال‌های فعال',
        active: 'فعال',
        newConnection: 'اتصال جدید',
        connectAnother: 'اتصال یک Metabase دیگر',
        current: 'Metabase اصلی',
        currentDesc: 'اتصال API و دیتابیس فعال',
        newDesc: 'مشخصات Metabase جدید را وارد کنید.',
        connected: 'متصل',
        edit: 'ویرایش',
        cancel: 'لغو',
        save: 'ذخیره تغییرات',
        create: 'ایجاد اتصال',
        test: 'تست اتصال',
        databases: 'دیتابیس فعال',
        databaseDesc: 'هوش مصنوعی همه کوئری‌ها را روی این دیتابیس اجرا می‌کند.',
        manageAccess: 'تغییر دیتابیس',
        sync: 'همگام‌سازی متادیتا',
        available: 'فعال برای هوش مصنوعی',
        refresh: 'دریافت مجدد فهرست',
        accessTitle: 'انتخاب دیتابیس فعال',
        accessDesc: 'فقط یک دیتابیس قابل انتخاب است تا مقصد اجرای کوئری همیشه مشخص باشد.',
        saveAccess: 'ذخیره انتخاب',
        addInMetabase: 'افزودن در Metabase',
        emptyDb: 'ابتدا اتصال را ایجاد کنید؛ سپس یک دیتابیس فعال برای اجرای کوئری انتخاب کنید.',
        open: 'باز کردن Metabase',
      }
    : {
        title: 'Data integrations',
        desc: 'Manage the Metabase connection and the active database AI uses for queries.',
        add: 'Add integration',
        configured: 'Configured connections',
        active: 'Active',
        newConnection: 'New connection',
        connectAnother: 'Connect another Metabase',
        current: 'Metabase production',
        currentDesc: 'API connection and active database',
        newDesc: 'Enter the details for the new Metabase instance.',
        connected: 'Connected',
        edit: 'Edit',
        cancel: 'Cancel',
        save: 'Save changes',
        create: 'Create connection',
        test: 'Test connection',
        databases: 'Active database',
        databaseDesc: 'AI runs all queries against this database.',
        manageAccess: 'Change database',
        sync: 'Sync metadata',
        available: 'Active for AI',
        refresh: 'Refresh list',
        accessTitle: 'Select active database',
        accessDesc: 'Choose one database so every AI query has an explicit destination.',
        saveAccess: 'Save selection',
        addInMetabase: 'Add in Metabase',
        emptyDb: 'Create the connection first, then select one active database for AI queries.',
        open: 'Open Metabase',
      };
  return (
    <div className="ai-models integrations-page">
      <Measure size="24">
        <header className="ai-models-head">
          <div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
          <Button
            onClick={() => {
              setMode('new');
              setAddingDatabase(false);
            }}
          >
            <Plus />
            {t.add}
          </Button>
        </header>
      </Measure>
      <div className="ai-provider-layout">
        <aside className="ai-provider-list integration-list">
          <header>
            <span>{t.configured}</span>
            <Badge className="neutral">1</Badge>
          </header>
          <button className={!isNew ? 'active' : ''} onClick={() => setMode('view')}>
            <span className="settings-item-icon">
              <Database />
            </span>
            <span>
              <b>Metabase production</b>
              <small>metabase.dornicatech.ir</small>
            </span>
            <i>
              <Check />
              {t.active}
            </i>
          </button>
          <button
            className={isNew ? 'active new' : 'new'}
            onClick={() => {
              setMode('new');
              setAddingDatabase(false);
            }}
          >
            <span className="settings-item-icon">
              <Plus />
            </span>
            <span>
              <b>{t.newConnection}</b>
              <small>{t.connectAnother}</small>
            </span>
          </button>
        </aside>
        <main className="integration-main">
          <section className="ai-provider-card">
            <header>
              <div>
                <span className="settings-item-icon">
                  <Database />
                </span>
                <div>
                  <h4>{isNew ? t.newConnection : t.current}</h4>
                  <p>{isNew ? t.newDesc : t.currentDesc}</p>
                </div>
              </div>
              <span>
                {!isNew && (
                  <Badge className="success">
                    <Check />
                    {t.connected}
                  </Badge>
                )}
                {isView && (
                  <Button variant="outline" onClick={() => setMode('edit')}>
                    <Pencil />
                    {t.edit}
                  </Button>
                )}
                {!isView && (
                  <Button variant="ghost" onClick={() => setMode('view')}>
                    <X />
                    {t.cancel}
                  </Button>
                )}
              </span>
            </header>
            <IntegrationForm key={mode} disabled={isView} empty={isNew} />
            <footer>
              {isView ? (
                <Button variant="outline">
                  <ExternalLink />
                  {t.open}
                </Button>
              ) : (
                <>
                  <Button variant="outline">
                    <TestTube2 />
                    {t.test}
                  </Button>
                  <Button>{isNew ? t.create : t.save}</Button>
                </>
              )}
            </footer>
          </section>
          <section className="integration-databases">
            <header>
              <div>
                <h4>
                  {t.databases}
                  <Badge className="neutral">{isNew ? 0 : 1}</Badge>
                </h4>
                <p>{t.databaseDesc}</p>
              </div>
              {!isNew && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setDraftDatabase(activeDatabase);
                    setAddingDatabase(!addingDatabase);
                  }}
                >
                  {addingDatabase ? <X /> : <Settings2 />}
                  {addingDatabase ? t.cancel : t.manageAccess}
                </Button>
              )}
            </header>
            {isNew ? (
              <div className="integration-empty">
                <Database />
                <span>{t.emptyDb}</span>
              </div>
            ) : (
              <>
                {addingDatabase && (
                  <div className="database-access">
                    <header>
                      <div>
                        <b>{t.accessTitle}</b>
                        <small>{t.accessDesc}</small>
                      </div>
                      <span>
                        <Button variant="ghost">
                          <RefreshCw />
                          {t.refresh}
                        </Button>
                        <Button variant="outline">
                          <ExternalLink />
                          {t.addInMetabase}
                        </Button>
                      </span>
                    </header>
                    {Object.entries(databases).map(([key, database]) => (
                      <label className={draftDatabase === key ? 'selected' : ''} key={key}>
                        <input
                          type="radio"
                          name="active-database"
                          value={key}
                          checked={draftDatabase === key}
                          onChange={() => setDraftDatabase(key)}
                        />
                        <span>
                          <b>{database.name}</b>
                          <small>
                            {database.type} · Metabase database #{database.id}
                          </small>
                        </span>
                      </label>
                    ))}
                    <footer>
                      <Button
                        onClick={() => {
                          setActiveDatabase(draftDatabase);
                          localStorage.setItem('datamind-active-database', draftDatabase);
                          window.dispatchEvent(new Event('datamind-database-change'));
                          setAddingDatabase(false);
                        }}
                      >
                        {t.saveAccess}
                      </Button>
                    </footer>
                  </div>
                )}
                <article className="database-row">
                  <span className="settings-item-icon">
                    <Database />
                  </span>
                  <div>
                    <b>{selectedDatabase.name}</b>
                    <small>
                      Metabase database #{selectedDatabase.id} · {selectedDatabase.type}
                    </small>
                  </div>
                  <Badge className="success">
                    <Check />
                    {t.available}
                  </Badge>
                  <span className="database-meta">
                    <small>Schemas</small>
                    <b>{selectedDatabase.schemas}</b>
                  </span>
                  <span className="database-meta">
                    <small>Tables</small>
                    <b>{selectedDatabase.tables}</b>
                  </span>
                  <Button variant="ghost">
                    <RefreshCw />
                    {t.sync}
                  </Button>
                </article>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function IntegrationForm({ disabled, empty }: { disabled: boolean; empty: boolean }) {
  const fields = [
    ['Connection name', 'e.g. Metabase production', 'Metabase production'],
    ['Metabase URL', 'https://metabase.example.com', 'https://metabase.dornicatech.ir'],
    ['Metabase API key', 'mb_••••••••••••', 'mb_••••••••K8g'],
    ['Target collection ID (optional)', 'e.g. 4', '4'],
  ];
  return (
    <div className="ai-provider-form integration-form">
      {fields.map(([label, placeholder, value], index) => (
        <label className={index === 2 ? 'wide' : ''} key={label}>
          <span>{label}</span>
          <input
            type={index === 2 ? 'password' : 'text'}
            disabled={disabled}
            defaultValue={empty ? '' : value}
            placeholder={placeholder}
          />
          {index === 2 && <small>The API key is stored encrypted and never displayed again.</small>}
        </label>
      ))}
    </div>
  );
}

function Members({ persian }: { persian: boolean }) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('all');
  const [inviteSent, setInviteSent] = useState(false);
  const [openActions, setOpenActions] = useState<string | null>(null);
  const [inactiveMembers, setInactiveMembers] = useState<string[]>([]);
  const [removedMembers, setRemovedMembers] = useState<string[]>([]);
  const t = persian
    ? {
        title: 'اعضا و دسترسی‌ها',
        desc: 'اعضا، نقش‌ها و دعوت‌های فضای کاری را از یک‌جا مدیریت کنید.',
        invite: 'دعوت عضو',
        active: 'اعضای فعال',
        admins: 'مدیران',
        pending: 'دعوت‌های در انتظار',
        seats: 'ظرفیت باقی‌مانده',
        search: 'جست‌وجوی نام یا ایمیل…',
        allRoles: 'همه نقش‌ها',
        member: 'عضو',
        role: 'نقش',
        status: 'وضعیت',
        joined: 'عضویت',
        actions: 'عملیات',
        you: 'شما',
        activeStatus: 'فعال',
        inactiveStatus: 'غیرفعال',
        deactivate: 'غیرفعال‌کردن دسترسی',
        activate: 'فعال‌کردن دسترسی',
        remove: 'حذف از فضای کاری',
        owner: 'مالک',
        admin: 'مدیر',
        analyst: 'تحلیل‌گر',
        viewer: 'مشاهده‌گر',
        today: 'امروز',
        ago: '۳ ماه پیش',
        invitations: 'دعوت‌های در انتظار',
        invitationDesc: 'دعوت‌های استفاده‌نشده پس از هفت روز منقضی می‌شوند.',
        expires: '۳ روز دیگر منقضی می‌شود',
        resend: 'ارسال مجدد',
        revoke: 'لغو دعوت',
        inviteTitle: 'دعوت عضو جدید',
        inviteDesc:
          'دعوت‌نامه به ایمیل زیر ارسال می‌شود و فقط همان شخص می‌تواند از آن استفاده کند.',
        email: 'ایمیل کاری',
        emailPlaceholder: 'name@company.com',
        send: 'ارسال دعوت',
        cancel: 'لغو',
        sent: 'دعوت ارسال شد',
      }
    : {
        title: 'Members & access',
        desc: 'Manage workspace members, roles, and invitations in one place.',
        invite: 'Invite member',
        active: 'Active members',
        admins: 'Administrators',
        pending: 'Pending invites',
        seats: 'Seats remaining',
        search: 'Search name or email…',
        allRoles: 'All roles',
        member: 'Member',
        role: 'Role',
        status: 'Status',
        joined: 'Joined',
        actions: 'Actions',
        you: 'You',
        activeStatus: 'Active',
        inactiveStatus: 'Inactive',
        deactivate: 'Deactivate access',
        activate: 'Activate access',
        remove: 'Remove from workspace',
        owner: 'Owner',
        admin: 'Admin',
        analyst: 'Analyst',
        viewer: 'Viewer',
        today: 'Today',
        ago: '3 months ago',
        invitations: 'Pending invitations',
        invitationDesc: 'Unused invitations expire after seven days.',
        expires: 'Expires in 3 days',
        resend: 'Resend',
        revoke: 'Revoke',
        inviteTitle: 'Invite a new member',
        inviteDesc:
          'An invitation will be sent to this address and can only be used by its recipient.',
        email: 'Work email',
        emailPlaceholder: 'name@company.com',
        send: 'Send invitation',
        cancel: 'Cancel',
        sent: 'Invitation sent',
      };
  const members = [
    {
      initials: 'AD',
      name: 'Admin User',
      email: 'admin@test.com',
      role: t.owner,
      joined: t.today,
      you: true,
    },
    {
      initials: 'SR',
      name: 'Sara Rahimi',
      email: 'sara@company.com',
      role: t.analyst,
      joined: t.ago,
    },
    {
      initials: 'MK',
      name: 'Mehdi Karimi',
      email: 'mehdi@company.com',
      role: t.viewer,
      joined: t.ago,
    },
  ];
  const visibleMembers = members.filter(
    (member) =>
      !removedMembers.includes(member.email) &&
      `${member.name} ${member.email}`.toLowerCase().includes(query.toLowerCase()) &&
      (role === 'all' || member.role === role),
  );
  return (
    <div className="members-page">
      <Measure size="24">
        <header className="ai-models-head">
          <div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
          <Button
            onClick={() => {
              setInviteOpen(true);
              setInviteSent(false);
            }}
          >
            <UserPlus />
            {t.invite}
          </Button>
        </header>
      </Measure>
      <section className="member-stats">
        <article>
          <span>
            <Users />
          </span>
          <div>
            <small>{t.active}</small>
            <b>8</b>
          </div>
        </article>
        <article>
          <span>
            <ShieldCheck />
          </span>
          <div>
            <small>{t.admins}</small>
            <b>2</b>
          </div>
        </article>
        <article>
          <span>
            <Clock3 />
          </span>
          <div>
            <small>{t.pending}</small>
            <b>1</b>
          </div>
        </article>
      </section>
      {inviteOpen && (
        <section className="member-invite">
          <header>
            <div>
              <span>
                <Mail />
              </span>
              <div>
                <h4>{t.inviteTitle}</h4>
                <p>{t.inviteDesc}</p>
              </div>
            </div>
            <button onClick={() => setInviteOpen(false)} aria-label={t.cancel}>
              <X />
            </button>
          </header>
          <div className="member-invite-form">
            <div className="member-invite-fields">
              <label>
                <span>{persian ? 'نام' : 'First name'}</span>
                <input placeholder={persian ? 'مثلاً سارا' : 'e.g. Sara'} />
              </label>
              <label>
                <span>{persian ? 'نام خانوادگی' : 'Last name'}</span>
                <input placeholder={persian ? 'مثلاً رحیمی' : 'e.g. Rahimi'} />
              </label>
              <label className="member-email-field">
                <span>{t.email}</span>
                <input placeholder={t.emailPlaceholder} />
              </label>
              <label>
                <span>{t.role}</span>
                <select defaultValue={t.viewer}>
                  <option>{t.viewer}</option>
                  <option>{t.analyst}</option>
                  <option>{t.admin}</option>
                </select>
                <ChevronDown />
              </label>
            </div>
            <footer>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                {t.cancel}
              </Button>
              <Button onClick={() => setInviteSent(true)}>
                <Mail />
                {inviteSent ? t.sent : t.send}
              </Button>
            </footer>
          </div>
        </section>
      )}
      <section className="member-directory">
        <header>
          <div className="member-search">
            <Search />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.search}
            />
          </div>
          <label className="member-filter">
            <select value={role} onChange={(event) => setRole(event.target.value)}>
              <option value="all">{t.allRoles}</option>
              <option value={t.owner}>{t.owner}</option>
              <option value={t.admin}>{t.admin}</option>
              <option value={t.analyst}>{t.analyst}</option>
              <option value={t.viewer}>{t.viewer}</option>
            </select>
            <ChevronDown />
          </label>
        </header>
        <div className="member-table">
          <div className="member-table-head">
            <span>{t.member}</span>
            <span>{t.role}</span>
            <span>{t.status}</span>
            <span>{t.joined}</span>
            <span>{t.actions}</span>
          </div>
          {visibleMembers.map((member) => {
            const inactive = inactiveMembers.includes(member.email);
            return (
              <article key={member.email}>
                <span className="member-person">
                  <i>{member.initials}</i>
                  <span>
                    <b>
                      {member.name}
                      {member.you && <Badge className="neutral">{t.you}</Badge>}
                    </b>
                    <small>{member.email}</small>
                  </span>
                </span>
                <span>
                  <select defaultValue={member.role} disabled={member.you}>
                    <option>{t.owner}</option>
                    <option>{t.admin}</option>
                    <option>{t.analyst}</option>
                    <option>{t.viewer}</option>
                  </select>
                  <ChevronDown />
                </span>
                <Badge className={inactive ? 'neutral' : 'success'}>
                  {inactive ? <Ban /> : <Check />}
                  {inactive ? t.inactiveStatus : t.activeStatus}
                </Badge>
                <small>{member.joined}</small>
                <span className="member-actions">
                  <Button
                    variant="ghost"
                    disabled={member.you}
                    aria-label={t.actions}
                    aria-expanded={openActions === member.email}
                    onClick={() =>
                      setOpenActions(openActions === member.email ? null : member.email)
                    }
                  >
                    <MoreHorizontal />
                  </Button>
                  {openActions === member.email && (
                    <span className="member-action-menu">
                      <button
                        onClick={() => {
                          setInactiveMembers(
                            inactive
                              ? inactiveMembers.filter((email) => email !== member.email)
                              : [...inactiveMembers, member.email],
                          );
                          setOpenActions(null);
                        }}
                      >
                        {inactive ? <UserCheck /> : <Ban />}
                        {inactive ? t.activate : t.deactivate}
                      </button>
                      <button
                        className="destructive"
                        onClick={() => {
                          setRemovedMembers([...removedMembers, member.email]);
                          setOpenActions(null);
                        }}
                      >
                        <Trash2 />
                        {t.remove}
                      </button>
                    </span>
                  )}
                </span>
              </article>
            );
          })}
        </div>
      </section>
      <section className="pending-invites">
        <header>
          <div>
            <h4>
              {t.invitations}
              <Badge className="warning">1</Badge>
            </h4>
            <p>{t.invitationDesc}</p>
          </div>
        </header>
        <article>
          <span className="pending-icon">
            <Mail />
          </span>
          <div>
            <b>analyst@company.com</b>
            <small>
              {t.viewer} · {t.expires}
            </small>
          </div>
          <Button variant="ghost">
            <Copy />
            {t.resend}
          </Button>
          <Button variant="ghost" className="member-revoke">
            {t.revoke}
          </Button>
        </article>
      </section>
    </div>
  );
}
