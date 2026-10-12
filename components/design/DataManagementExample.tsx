'use client';
import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  Database,
  Download,
  FileCode2,
  FileSpreadsheet,
  Gauge,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Table2,
  Upload,
  X,
} from 'lucide-react';
import { AppSidebar } from './ChatbotExample';
import ExampleBreadcrumb from './ExampleBreadcrumb';
import ExampleLanguageToggle from './ExampleLanguageToggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type DataTab = 'overview' | 'tables' | 'schema' | 'knowledge' | 'metrics';
const databaseOptions = {
  sales: { name: 'Sales Database', type: 'PostgreSQL', id: '1', tables: 4 },
  warehouse: { name: 'Analytics Warehouse', type: 'PostgreSQL', id: '3', tables: 42 },
  events: { name: 'Product Events', type: 'BigQuery', id: '6', tables: 19 },
} as const;
const tables = [
  { name: 'customers', description: 'Customer data', columns: 12 },
  { name: 'orders', description: 'Customer orders', columns: 18 },
  { name: 'products', description: 'Product catalog', columns: 9 },
  { name: 'payments', description: 'Payment records', columns: 14 },
];
const orderColumns = [
  ['id', 'integer', 'Unique order identifier'],
  ['customer_id', 'integer', 'Customer who placed the order'],
  ['total', 'decimal', 'Completed order value'],
  ['status', 'varchar', 'Current order status'],
  ['created_at', 'timestamp', 'Order creation time'],
];
const knowledge = [
  {
    name: 'Revenue',
    type: 'Definition',
    description: 'Total value of completed orders.',
    synonyms: 'Sales, Completed revenue',
    tables: 'orders',
    related: ['orders.total', 'orders.status'],
    rule: "Only orders where status = 'completed'",
    formula: 'SUM(orders.total)',
    notes: 'Used in executive reporting',
    status: 'Reviewed',
  },
  {
    name: 'Customer',
    type: 'Definition',
    description: 'A person who has placed at least one order.',
    synonyms: 'Buyer',
    tables: 'customers, orders',
    related: ['customers.id', 'orders.customer_id'],
    rule: 'At least one recorded order',
    formula: '—',
    notes: 'Organization-wide definition',
    status: 'Reviewed',
  },
  {
    name: 'Completed Order',
    type: 'Business Rule',
    description: 'An order with status = completed.',
    synonyms: 'Fulfilled order',
    tables: 'orders',
    related: ['orders.status'],
    rule: "orders.status = 'completed'",
    formula: '—',
    notes: 'Excludes cancelled and pending orders',
    status: 'Reviewed',
  },
];
const metrics = [
  {
    name: 'Revenue',
    description: 'Total value of completed orders',
    formula: 'SUM(orders.total)',
    filter: "orders.status = 'completed'",
    format: 'Currency',
    tables: 'orders',
    columns: 'orders.total, orders.status',
    owner: 'Finance',
    used: '3 Dashboards',
    status: 'Active',
  },
  {
    name: 'Average Order Value',
    description: 'Average value of completed orders',
    formula: 'SUM(orders.total) / COUNT(DISTINCT orders.id)',
    filter: "orders.status = 'completed'",
    format: 'Currency',
    tables: 'orders',
    columns: 'orders.total, orders.id',
    owner: 'Commerce',
    used: '2 Dashboards',
    status: 'Active',
  },
  {
    name: 'Customer Retention',
    description: 'Percentage of customers who return',
    formula: 'returning_customers / customers',
    filter: 'period = selected',
    format: 'Percentage',
    tables: 'customers, orders',
    columns: 'customers.id, orders.customer_id',
    owner: 'Growth',
    used: '1 Dashboard',
    status: 'Draft',
  },
];

export default function DataManagementExample() {
  const [guides, setGuides] = useState(true);
  const [tab, setTab] = useState<DataTab>('overview');
  const [persian, setPersian] = useState(false);
  const [activeDatabase, setActiveDatabase] = useState<keyof typeof databaseOptions>('sales');
  useEffect(() => {
    const read = () => {
      const saved = localStorage.getItem('datamind-active-database');
      if (saved && saved in databaseOptions)
        setActiveDatabase(saved as keyof typeof databaseOptions);
    };
    read();
    window.addEventListener('datamind-database-change', read);
    window.addEventListener('storage', read);
    return () => {
      window.removeEventListener('datamind-database-change', read);
      window.removeEventListener('storage', read);
    };
  }, []);
  const changeDatabase = (value: keyof typeof databaseOptions) => {
    setActiveDatabase(value);
    localStorage.setItem('datamind-active-database', value);
    window.dispatchEvent(new Event('datamind-database-change'));
  };
  const l = persian
    ? {
        title: 'مدیریت داده',
        description: 'داده‌های در دسترس DataMind را مدیریت و درک کنید.',
        overview: 'نمای کلی',
        tables: 'جدول‌ها',
        schema: 'اسکیما',
        knowledge: 'واژه‌نامه',
        metrics: 'معیارها',
      }
    : {
        title: 'Data Management',
        description: 'Manage and understand the data available to DataMind.',
        overview: 'Overview',
        tables: 'Tables',
        schema: 'Schema',
        knowledge: 'Glossary',
        metrics: 'Metrics',
      };
  return (
    <div className={`settings-example data-management-example ${guides ? 'show-guides' : ''}`}>
      <header className="example-intro">
        <div>
          <span>PAGE PATTERN / DATA MANAGEMENT</span>
          <h1>Data Management</h1>
          <p>
            Connect in Settings, understand the available data here, and define its business meaning
            for AI.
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
          <b>Connect</b>
          <span>Settings</span>
        </div>
        <div>
          <b>Understand</b>
          <span>Tables</span>
        </div>
        <div>
          <b>Enrich</b>
          <span>Schema</span>
        </div>
        <div>
          <b>Define</b>
          <span>Glossary</span>
        </div>
        <div>
          <b>14px</b>
          <span>UI text</span>
        </div>
        <div>
          <b>4</b>
          <span>Primary tabs</span>
        </div>
      </div>
      <section
        className={`settings-product-shell ${persian ? 'example-fa' : ''}`}
        dir={persian ? 'rtl' : 'ltr'}
        lang={persian ? 'fa' : 'en'}
      >
        <AppSidebar persian={persian} active="data" />
        <main className="settings-canvas">
          <ExampleBreadcrumb page={l.title} />
          <div className="settings-page-head settings-measure" data-size="32">
            <div>
              <h2>{l.title}</h2>
              <p>{l.description}</p>
            </div>
          </div>
          <nav className="settings-tabs settings-measure" data-size="24">
            {(
              [
                ['overview', l.overview],
                ['tables', l.tables],
                ['schema', l.schema],
                ['knowledge', l.knowledge],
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
          <div className="settings-measure dm-content-measure" data-size="24">
            {tab === 'overview' ? (
              <Overview
                persian={persian}
                onNavigate={setTab}
                databaseKey={activeDatabase}
                onDatabaseChange={changeDatabase}
              />
            ) : tab === 'tables' ? (
              <Tables persian={persian} databaseKey={activeDatabase} />
            ) : tab === 'schema' ? (
              <Schema databaseKey={activeDatabase} onDatabaseChange={changeDatabase} />
            ) : (
              <Knowledge persian={persian} />
            )}
          </div>
        </main>
      </section>
    </div>
  );
}

function PageTitle({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="dm-simple-head">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {action}
    </header>
  );
}
function SearchBox({ placeholder }: { placeholder: string }) {
  return (
    <label className="dm-search">
      <Search />
      <input placeholder={placeholder} />
    </label>
  );
}

function Overview({
  persian,
  onNavigate,
  databaseKey,
  onDatabaseChange,
}: {
  persian: boolean;
  onNavigate: (tab: DataTab) => void;
  databaseKey: keyof typeof databaseOptions;
  onDatabaseChange: (key: keyof typeof databaseOptions) => void;
}) {
  const database = databaseOptions[databaseKey];
  const summary = [
    [Table2, '4', persian ? 'جدول' : 'Tables', 'tables'],
    [BookOpen, '3', persian ? 'تعریف کسب‌وکار' : 'Business Definitions', 'knowledge'],
  ] as const;
  return (
    <div className="dm-page dm-overview">
      <section className="dm-summary">
        {summary.map(([Icon, value, label, target]) => (
          <button onClick={() => onNavigate(target)} key={label}>
            <Icon />
            <span>
              <strong>{target === 'tables' ? database.tables : value}</strong>
              <small>{label}</small>
            </span>
          </button>
        ))}
      </section>
      <section className="settings-panel dm-active-source">
        <PageTitle
          title={persian ? 'منبع داده فعال' : 'Active Data Source'}
          description={
            persian
              ? 'Connection و دیتابیس فعال DataMind را اینجا ببینید یا تغییر دهید.'
              : 'See the connection and choose which database DataMind uses.'
          }
          action={
            <label className="dm-database-select">
              <span>{persian ? 'تغییر دیتابیس فعال' : 'Change active database'}</span>
              <select
                value={databaseKey}
                onChange={(event) =>
                  onDatabaseChange(event.target.value as keyof typeof databaseOptions)
                }
              >
                {Object.entries(databaseOptions).map(([key, item]) => (
                  <option value={key} key={key}>
                    {item.name}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </label>
          }
        />
        <div className="dm-active-source-grid">
          <article>
            <span className="settings-item-icon">
              <Database />
            </span>
            <div>
              <small>Metabase Connection</small>
              <b>Metabase Production</b>
              <p>The configured Metabase server</p>
            </div>
            <Badge className="success">
              <Check />
              Connected
            </Badge>
          </article>
          <article>
            <span className="settings-item-icon">
              <Table2 />
            </span>
            <div>
              <small>Active Database</small>
              <b>{database.name}</b>
              <p>
                {database.type} · Metabase Database ID: {database.id}
              </p>
            </div>
            <Badge className="info">Used by AI</Badge>
          </article>
        </div>
        <footer>
          <span>
            <Check />
            <b>Schema metadata available</b> · {database.tables} tables and their columns are
            available to DataMind.
          </span>
          <small>This describes structure, not when table rows were updated.</small>
        </footer>
      </section>
    </div>
  );
}

function Tables({
  persian,
  databaseKey,
}: {
  persian: boolean;
  databaseKey: keyof typeof databaseOptions;
}) {
  const database = databaseOptions[databaseKey];
  const [selected, setSelected] = useState<string | null>(null);
  if (selected)
    return (
      <div className="dm-page">
        <button className="dm-back" onClick={() => setSelected(null)}>
          <ArrowLeft />
          {persian ? 'بازگشت به جدول‌ها' : 'Back to tables'}
        </button>
        <PageTitle
          title={selected}
          description={
            selected === 'orders'
              ? 'Customer orders and transaction records'
              : tables.find((t) => t.name === selected)?.description || ''
          }
        />
        <section className="dm-detail">
          <div className="dm-info-grid">
            <span>
              <small>Name</small>
              <b>{selected}</b>
            </span>
            <span>
              <small>Database</small>
              <b>{database.name}</b>
            </span>
            <span>
              <small>Schema</small>
              <b>Schema information not available from the current source.</b>
            </span>
            <span>
              <small>Metadata Sync</small>
              <b>Database schema synced 5 minutes ago</b>
            </span>
          </div>
          <h4>{persian ? 'ستون‌ها' : 'Columns'}</h4>
          <div className="dm-columns headed">
            <header>
              <span>Column Name</span>
              <span>Data Type</span>
              <span>Description</span>
            </header>
            {(selected === 'orders'
              ? orderColumns
              : [
                  ['id', 'integer', 'Unique identifier'],
                  ['name', 'varchar', 'Display name'],
                  ['created_at', 'timestamp', 'Creation time'],
                ]
            ).map(([name, type, description]) => (
              <span key={name}>
                <code>{name}</code>
                <small>{type}</small>
                <small>{description}</small>
              </span>
            ))}
          </div>
        </section>
      </div>
    );
  return (
    <div className="dm-page">
      <PageTitle
        title={persian ? 'جدول‌ها' : 'Tables'}
        description={
          persian
            ? 'جدول‌ها و ستون‌هایی که DataMind از دیتابیس فعال می‌شناسد.'
            : 'Tables and columns DataMind knows about from the active database.'
        }
      />
      <DataContext database={database} />
      <div className="dm-toolbar">
        <SearchBox placeholder={persian ? 'جست‌وجوی جدول…' : 'Search tables...'} />
      </div>
      <section className="dm-table simple rich">
        <header>
          <span>Table</span>
          <span>Description</span>
          <span>Columns</span>
        </header>
        {tables.map((t) => (
          <button onClick={() => setSelected(t.name)} key={t.name}>
            <span>
              <Table2 />
              <b>{t.name}</b>
            </span>
            <span>{t.description}</span>
            <span>{t.columns}</span>
          </button>
        ))}
      </section>
      <p className="dm-readonly">
        Read-only · Table structure comes from the active database through Metabase.
      </p>
    </div>
  );
}

function DataContext({
  database,
}: {
  database: (typeof databaseOptions)[keyof typeof databaseOptions];
}) {
  return (
    <section className="dm-context">
      <span>
        <small>Connection</small>
        <b>Metabase Production</b>
      </span>
      <span>
        <small>Active Database</small>
        <b>{database.name}</b>
      </span>
      <span>
        <small>Database ID</small>
        <b>{database.id}</b>
      </span>
      <span>
        <small>Database Type</small>
        <b>{database.type}</b>
      </span>
      <span>
        <small>Last Schema Sync</small>
        <b>5 minutes ago</b>
      </span>
    </section>
  );
}

function Schema({
  databaseKey,
  onDatabaseChange,
}: {
  databaseKey: keyof typeof databaseOptions;
  onDatabaseChange: (key: keyof typeof databaseOptions) => void;
}) {
  const database = databaseOptions[databaseKey];
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const expected = database.type === 'BigQuery' ? '.json' : '.sql or .json';
  const upload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    setError('');
    setSaved(false);
    if (!selected) return;
    const extension = selected.name.split('.').pop()?.toLowerCase();
    if (!extension || !['sql', 'json'].includes(extension)) {
      setError(`Use a ${expected} schema file for this database.`);
      return;
    }
    setFile(selected);
  };
  return (
    <div className="dm-page">
      <PageTitle
        title="Schema Context"
        description="Provide a reviewed database schema to give DataMind more precise context for RAG."
      />
      <section className="dm-schema-database">
        <label>
          <span>Database</span>
          <select
            value={databaseKey}
            onChange={(event) => {
              onDatabaseChange(event.target.value as keyof typeof databaseOptions);
              setFile(null);
              setSaved(false);
            }}
          >
            {Object.entries(databaseOptions).map(([key, item]) => (
              <option value={key} key={key}>
                {item.name}
              </option>
            ))}
          </select>
          <ChevronDown />
        </label>
        <div>
          <small>Metabase Connection</small>
          <b>Metabase Production</b>
        </div>
        <div>
          <small>Database Details</small>
          <b>
            {database.type} · ID {database.id}
          </b>
        </div>
      </section>
      <section className="dm-rag-note">
        <Sparkles />
        <div>
          <b>Improve DataMind’s RAG context</b>
          <p>
            Metabase continues to provide its normal metadata. Adding a reviewed schema here gives
            DataMind a more explicit and reliable description of this database.
          </p>
        </div>
      </section>
      <section className="dm-schema-upload always">
        <FileCode2 />
        <div>
          <b>Upload schema for {database.name}</b>
          <p>
            {database.type === 'BigQuery'
              ? 'Export and upload the database schema as JSON.'
              : 'Upload a schema-only SQL DDL export, or a DataMind JSON schema file.'}
          </p>
          <small>
            Accepted: {expected} · Read-only context · Does not replace Metabase or modify the
            database.
          </small>
        </div>
        <label className="ui-button ui-button-default">
          <Upload />
          {file ? 'Replace file' : 'Choose schema file'}
          <input type="file" accept=".sql,.json,application/json,text/plain" onChange={upload} />
        </label>
        {file && (
          <span className="dm-schema-file">
            <FileCode2 />
            <b>{file.name}</b>
            <small>{Math.ceil(file.size / 1024)} KB</small>
            <Button disabled={saved} onClick={() => setSaved(true)}>
              {saved ? (
                <>
                  <Check />
                  Schema saved
                </>
              ) : (
                <>Use for RAG</>
              )}
            </Button>
          </span>
        )}
        {error && <p className="dm-upload-error">{error}</p>}
      </section>
    </div>
  );
}

function Knowledge({ persian }: { persian: boolean }) {
  const [selected, setSelected] = useState<(typeof knowledge)[number] | null>(null);
  const [mode, setMode] = useState<'list' | 'view' | 'edit' | 'new'>('list');
  const [importOpen, setImportOpen] = useState(false);
  const openItem = (item: (typeof knowledge)[number]) => {
    setSelected(item);
    setMode('view');
  };
  if (mode !== 'list')
    return (
      <div className="dm-page">
        <button
          className="dm-back"
          onClick={() => {
            setMode('list');
            setSelected(null);
          }}
        >
          <ArrowLeft />
          {persian ? 'بازگشت به واژه‌نامه' : 'Back to glossary'}
        </button>
        <PageTitle
          title={mode === 'new' ? 'Add business definition' : selected?.name || ''}
          description="This definition is provided to AI as business context."
          action={
            mode === 'view' ? (
              <Button variant="outline" onClick={() => setMode('edit')}>
                <Pencil />
                Edit
              </Button>
            ) : undefined
          }
        />
        <section className="dm-definition-form">
          <label>
            <span>
              Name <b>Required</b>
            </span>
            <input
              disabled={mode === 'view'}
              defaultValue={mode === 'new' ? '' : selected?.name}
              placeholder="e.g. Revenue"
              required
            />
          </label>
          <label>
            <span>
              Definition <b>Required</b>
            </span>
            <textarea
              disabled={mode === 'view'}
              defaultValue={mode === 'new' ? '' : selected?.description}
              placeholder="Explain what this means in your business."
              required
            />
          </label>
          <label>
            <span>
              Formula <small>Optional</small>
            </span>
            <textarea
              disabled={mode === 'view'}
              defaultValue={
                mode === 'new' ? '' : selected?.formula === '—' ? '' : selected?.formula
              }
              placeholder="e.g. SUM(orders.total)"
            />
          </label>
          {mode !== 'view' && (
            <footer>
              <Button variant="outline" onClick={() => setMode(selected ? 'view' : 'list')}>
                Cancel
              </Button>
              <Button onClick={() => setMode(selected ? 'view' : 'list')}>
                <Check />
                {selected ? 'Update' : 'Add definition'}
              </Button>
            </footer>
          )}
        </section>
      </div>
    );
  return (
    <div className="dm-page">
      <PageTitle
        title={persian ? 'واژه‌نامه' : 'Glossary'}
        description={
          persian
            ? 'نام و تعریف کسب‌وکاری را برای استفاده AI ثبت کنید؛ فرمول اختیاری است.'
            : 'Define what a business term means for AI. A formula is optional.'
        }
        action={
          <span className="dm-head-actions">
            <Button variant="outline" onClick={() => setImportOpen(true)}>
              <FileSpreadsheet />
              Import from Excel
            </Button>
            <Button onClick={() => setMode('new')}>
              <Plus />
              {persian ? 'افزودن تعریف' : 'Add Definition'}
            </Button>
          </span>
        }
      />
      {importOpen && <ExcelImport type="Glossary" onClose={() => setImportOpen(false)} />}
      <div className="dm-toolbar">
        <SearchBox placeholder={persian ? 'جست‌وجوی تعریف…' : 'Search definitions...'} />
      </div>
      <section className="dm-simple-list">
        {knowledge.map((item) => (
          <button onClick={() => openItem(item)} key={item.name}>
            <BookOpen />
            <span>
              <b>{item.name}</b>
              <small>{item.description}</small>
            </span>
          </button>
        ))}
      </section>
    </div>
  );
}

function Metrics({ persian }: { persian: boolean }) {
  const [selected, setSelected] = useState<(typeof metrics)[number] | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  if (selected)
    return (
      <div className="dm-page">
        <button className="dm-back" onClick={() => setSelected(null)}>
          <ArrowLeft />
          {persian ? 'بازگشت به معیارها' : 'Back to metrics'}
        </button>
        <PageTitle title={selected.name} description="How this business measure is calculated" />
        <section className="dm-detail dm-record-detail">
          <span>
            <small>Description</small>
            <p>{selected.description}</p>
          </span>
          <span>
            <small>Formula</small>
            <code>{selected.formula}</code>
          </span>
          <span>
            <small>Source Tables</small>
            <code>{selected.tables}</code>
          </span>
          <span>
            <small>Source Columns</small>
            <code>{selected.columns}</code>
          </span>
          <span>
            <small>Filters / Conditions</small>
            <code>{selected.filter}</code>
          </span>
          <span>
            <small>Format</small>
            <p>{selected.format}</p>
          </span>
          <span>
            <small>Owner</small>
            <p>{selected.owner}</p>
          </span>
          <span>
            <small>Status</small>
            <Badge className={selected.status === 'Active' ? 'success' : 'neutral'}>
              {selected.status}
            </Badge>
          </span>
        </section>
        <Lineage
          term={selected.name}
          table={selected.tables.split(',')[0]}
          column={selected.columns.split(',')[0]}
          formula={selected.formula}
        />
      </div>
    );
  return (
    <div className="dm-page">
      <PageTitle
        title={persian ? 'معیارها' : 'Metrics'}
        description={
          persian
            ? 'روش محاسبه شاخص‌های مورد استفاده AI و داشبوردها.'
            : 'Define how business measures are calculated for AI and dashboards.'
        }
        action={
          <span className="dm-head-actions">
            <Button variant="outline" onClick={() => setImportOpen(true)}>
              <FileSpreadsheet />
              Import from Excel
            </Button>
            <Button>
              <Plus />
              {persian ? 'افزودن معیار' : 'Add Metric'}
            </Button>
          </span>
        }
      />
      {importOpen && <ExcelImport type="Metrics" onClose={() => setImportOpen(false)} />}
      <div className="dm-toolbar">
        <SearchBox placeholder={persian ? 'جست‌وجوی معیار…' : 'Search metrics...'} />
      </div>
      <section className="dm-simple-list metrics">
        {metrics.map((item) => (
          <button onClick={() => setSelected(item)} key={item.name}>
            <Gauge />
            <span>
              <b>{item.name}</b>
              <small>{item.description}</small>
            </span>
            <Badge className={item.status === 'Active' ? 'success' : 'neutral'}>
              {item.status === 'Active' && <Check />}
              {item.status}
            </Badge>
          </button>
        ))}
      </section>
    </div>
  );
}

function Lineage({
  term,
  table,
  column,
  formula,
}: {
  term: string;
  table: string;
  column: string;
  formula: string;
}) {
  return (
    <section className="dm-lineage">
      <PageTitle
        title="Related Data"
        description="A simple view of how this definition is grounded in source data."
      />
      <div>
        <span>
          <BookOpen />
          <b>{term}</b>
          <small>Definition</small>
        </span>
        <ArrowDown />
        <span>
          <Table2 />
          <b>{table}</b>
          <small>Table</small>
        </span>
        <ArrowDown />
        <span>
          <Database />
          <b>{column}</b>
          <small>Column</small>
        </span>
        <ArrowDown />
        <span>
          <Gauge />
          <b>{formula}</b>
          <small>Metric logic</small>
        </span>
      </div>
    </section>
  );
}

function ExcelImport({ type, onClose }: { type: 'Glossary' | 'Metrics'; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const columns = 'Name · Definition · Formula (optional)';
  const chooseFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    setError('');
    if (!selected) return;
    if (selected.size > 10 * 1024 * 1024) {
      setError('File must be smaller than 10 MB.');
      return;
    }
    const signature = new Uint8Array(await selected.slice(0, 4).arrayBuffer());
    if (
      !selected.name.toLowerCase().endsWith('.xlsx') ||
      signature[0] !== 0x50 ||
      signature[1] !== 0x4b
    ) {
      setError('Choose a valid .xlsx Excel file.');
      return;
    }
    setFile(selected);
    setStep(3);
  };
  return (
    <section className="dm-import">
      <header>
        <span>
          <FileSpreadsheet />
        </span>
        <div>
          <h4>Import {type} from Excel</h4>
          <p>Download the DataMind template, complete it, then upload the same .xlsx format.</p>
        </div>
        <button onClick={onClose}>
          <X />
        </button>
      </header>
      <ol>
        {['Template', 'Upload', 'Check file', 'Review', 'Import'].map((label, index) => (
          <li className={step >= index + 1 ? 'active' : ''} key={label}>
            <i>{step > index + 1 ? <Check /> : index + 1}</i>
            <span>{label}</span>
          </li>
        ))}
      </ol>
      {step === 1 ? (
        <div className="dm-import-body">
          <Download />
          <div>
            <b>Download the {type} Excel template</b>
            <p>Columns: {columns}</p>
          </div>
          <a
            className="ui-button ui-button-outline"
            href="/templates/glossary-import-template.xlsx"
            download
            onClick={() => setStep(2)}
          >
            <Download />
            Download Template
          </a>
        </div>
      ) : step === 2 ? (
        <div className="dm-upload">
          <Upload />
          <b>Upload completed Excel file</b>
          <small>.xlsx · Maximum 10 MB</small>
          <label className="ui-button ui-button-default">
            <Upload />
            Choose Excel file
            <input
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={chooseFile}
            />
          </label>
          {error && <p className="dm-upload-error">{error}</p>}
        </div>
      ) : step === 3 ? (
        <div className="dm-validation">
          <FileSpreadsheet />
          <div>
            <b>{file?.name}</b>
            <p>Valid Excel format · {file ? `${Math.ceil(file.size / 1024)} KB` : ''}</p>
          </div>
          <Button onClick={() => setStep(4)}>Review File</Button>
        </div>
      ) : (
        <div className="dm-preview">
          <p className="dm-file-ready">
            <FileSpreadsheet />
            <span>
              <b>{file?.name}</b>
              <small>
                {step === 5 ? 'Imported into this prototype session' : 'Ready to import'}
              </small>
            </span>
          </p>
          <footer>
            <Button variant="outline" onClick={() => setStep(2)}>
              Replace file
            </Button>
            <Button disabled={step === 5} onClick={() => setStep(5)}>
              {step === 5 ? (
                <>
                  <Check />
                  Imported
                </>
              ) : (
                <>Import file</>
              )}
            </Button>
          </footer>
        </div>
      )}
    </section>
  );
}
