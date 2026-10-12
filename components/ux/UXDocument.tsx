'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Code2,
  Database,
  ExternalLink,
  Eye,
  FileCheck2,
  Gauge,
  Info,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  MessageSquare,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import MermaidDiagram from '@/components/documentation/MermaidDiagram';
import { overviewDiagram } from '@/content/ui-ux-document/diagrams/overview';
import { querySequenceDiagram } from '@/content/ui-ux-document/diagrams/query-flow';
import { clarificationDiagram } from '@/content/ui-ux-document/diagrams/clarification';
import { sqlValidationDiagram } from '@/content/ui-ux-document/diagrams/sql-validation';
import { metabaseDiagram } from '@/content/ui-ux-document/diagrams/metabase';
import {
  dashboardFlowDiagram,
  dashboardStateDiagram,
} from '@/content/ui-ux-document/diagrams/dashboard';
import { directDatabaseDiagram } from '@/content/ui-ux-document/diagrams/direct-db';
import { aiStateDiagram } from '@/content/ui-ux-document/diagrams/states';
import { informationArchitectureDiagram } from '@/content/ui-ux-document/diagrams/information-architecture';
import { businessUserJourneyDiagram } from '@/content/ui-ux-document/diagrams/persona-journey';

const principles = [
  'Natural language first',
  'Explainability',
  'User control',
  'Safe by default',
  'Permission awareness',
  'Validate before execution',
  'Explicit confirmation',
  'Visible provenance',
  'Facts ≠ interpretation',
  'Persian & English first',
  'Progressive disclosure',
];
const pipeline = [
  'User',
  'Natural-language request',
  'Intent understanding',
  'RAG / context',
  'SQL generation',
  'SQL validation',
  'Metabase / Direct DB',
  'Result',
  'Insight / visualization',
  'User action',
];
const personas = [
  [
    'Business User',
    'Low–medium',
    'Ask without SQL; understand charts; save dashboards',
    'Trust, plain language, Persian/English',
  ],
  [
    'Data Analyst',
    'High',
    'Generate and debug SQL; reuse metrics',
    'Review controls and technical detail',
  ],
  [
    'BI Admin',
    'High',
    'Permissions; approvals; usage governance',
    'Auditability and explicit confirmation',
  ],
  [
    'Data Engineer',
    'High',
    'Schema, glossary, metrics and approved joins',
    'Precise definitions and change ownership',
  ],
  [
    'System Admin',
    'High',
    'Deployment, models, security and monitoring',
    'Environment visibility without secret exposure',
  ],
];
const jobs = [
  [
    'Business User',
    'I want to ask a business question and understand the answer without knowing SQL.',
  ],
  ['Data Analyst', 'I want DataMind to generate and validate a query so I can focus on analysis.'],
  ['BI Admin', 'I want generated dashboards confirmed before they become shared assets.'],
  ['Data Engineer', 'I want approved terminology and relationships to be used correctly.'],
  ['System Admin', 'I want to control where models run and how data leaves the environment.'],
];
const stakeholders = [
  [
    'Product / Engineering Team',
    'Owns product scope, delivery and technical quality.',
    'مالک محدوده محصول، تحویل و کیفیت فنی',
  ],
  [
    'Technomind AI Product Team',
    'Primary internal sponsor and delivery stakeholder.',
    'حامی داخلی و ذی‌نفع اصلی تحویل محصول',
  ],
  [
    'Client Data & BI Leadership',
    'Owns data definitions, Metabase governance and rollout.',
    'مالک تعاریف داده، حاکمیت Metabase و استقرار',
  ],
  [
    'Security & Compliance',
    'Defines PII, external inference and direct-access policy.',
    'تعریف‌کننده سیاست PII، پردازش بیرونی و دسترسی مستقیم',
  ],
  [
    'Pilot Users',
    'Validate usefulness, clarity, latency and correction behavior.',
    'اعتبارسنجی کاربردپذیری، وضوح، سرعت و اصلاح نتایج',
  ],
];
const userStories = [
  [
    'US-01',
    'P0',
    'Business User',
    'Ask in Persian and preview a validated Metabase question without writing SQL.',
    'پرسش فارسی و مشاهده پیش‌نمایش سؤال اعتبارسنجی‌شده Metabase بدون نوشتن SQL.',
    'Schema retrieved · SQL validated · preview before save',
  ],
  [
    'US-02',
    'P0',
    'Business User',
    'Use English or mixed Persian-English business terminology.',
    'استفاده از واژگان انگلیسی یا ترکیبی فارسی–انگلیسی.',
    'Approved glossary and schema mapping',
  ],
  [
    'US-03',
    'P0',
    'Data Analyst',
    'Inspect and edit SQL before saving a Metabase question.',
    'بررسی و ویرایش SQL پیش از ذخیره سؤال در Metabase.',
    'SQL · explanation · confidence · tables · assumptions · validation',
  ],
  [
    'US-04',
    'P0',
    'BI Admin',
    'Save generated content into a selected Metabase collection.',
    'ذخیره محتوای تولیدشده در collection انتخابی Metabase.',
    'Created object link returned',
  ],
  [
    'US-05',
    'P1',
    'BI Admin',
    'Create dashboards from a high-level request after confirmation.',
    'ساخت داشبورد از درخواست سطح‌بالا پس از تأیید.',
    'Propose cards · validate each · confirm · create',
  ],
  [
    'US-06',
    'P0',
    'Data Engineer',
    'Register metrics and synonyms used in provenance.',
    'ثبت معیارها و مترادف‌هایی که در منشأ نتیجه نمایش داده می‌شوند.',
    'Searchable, versioned glossary definitions',
  ],
  [
    'US-07',
    'P0',
    'System Admin',
    'Choose local CPU, local GPU or external API inference.',
    'انتخاب استنتاج CPU محلی، GPU محلی یا API بیرونی.',
    'Provider switches without business-logic changes',
  ],
  [
    'US-08',
    'P0',
    'BI Admin',
    'Audit prompts, SQL, models, latency and created objects.',
    'ممیزی prompt، SQL، مدل، latency و objectهای ساخته‌شده.',
    'Complete trace event per request',
  ],
  [
    'US-09',
    'P1',
    'Business User',
    'Receive clarification when a request is ambiguous.',
    'دریافت سؤال شفاف‌ساز هنگام ابهام درخواست.',
    'Targeted choice instead of guessing',
  ],
  [
    'US-10',
    'P1',
    'Data Analyst',
    'Review bounded correction when SQL fails.',
    'بررسی اصلاح محدود هنگام شکست SQL.',
    'Maximum 2 attempts · final diff visible',
  ],
  [
    'US-11',
    'P0',
    'BI Admin',
    'Use DataMind Suite identity beyond the Metabase connector.',
    'استفاده از هویت DataMind Suite فراتر از اتصال Metabase.',
    'Consistent product naming',
  ],
  [
    'US-12',
    'P1',
    'Business User',
    'Receive a direct insight through an approved read-only connection.',
    'دریافت بینش مستقیم از اتصال فقط‌خواندنی تأییدشده.',
    'Safe SQL · bounded table · summary · chart suggestion',
  ],
  [
    'US-13',
    'P1',
    'Data Analyst',
    'Publish a reviewed direct insight to Metabase.',
    'انتشار بینش مستقیم بازبینی‌شده در Metabase.',
    'Prompt, SQL, chart and metadata preserved',
  ],
  [
    'US-14',
    'P0',
    'Security / Admin',
    'Govern Direct DB independently from Metabase.',
    'حاکمیت مستقل Direct DB از Metabase.',
    'Enable/disable · permissions · limits · PII · audit · approval',
  ],
];
const ia: Array<[string, string[]]> = [
  ['Assistant', ['New Query', 'Conversation / Query History', 'Saved Insights']],
  ['Insights', ['Query Results', 'Visualizations', 'Direct Insights · Optional']],
  ['Dashboards', ['Generated', 'Saved', 'Pending Approval']],
  ['Knowledge', ['Schema', 'Glossary', 'Metrics', 'Approved Joins', 'Query Examples']],
  ['Governance', ['Permissions', 'Policies', 'Blocked Columns', 'Audit Logs']],
  ['Administration', ['Models', 'Deployment', 'Connectors', 'System Configuration']],
];
const states = [
  'Idle',
  'Understanding',
  'Retrieving context',
  'Generating SQL',
  'Validating SQL',
  'Executing',
  'Generating insight',
  'Waiting for confirmation',
  'Completed',
  'Needs clarification',
  'Correcting',
  'Failed',
  'Permission denied',
  'No data',
];
const chapters = [
  [
    'product-overview',
    '01',
    'Product & UX Overview',
    'DataMind is a governed data-intelligence assistant. Natural language is the entry point; validation, permissions, provenance and user control shape every outcome.',
  ],
  [
    'personas',
    '02',
    'Personas',
    'The experience adapts to analytical maturity and responsibility without fragmenting the product into separate tools.',
  ],
  [
    'user-goals',
    '03',
    'User Goals & Jobs',
    'Design around the decision a person is trying to make - not around the model or connector doing the work.',
  ],
  [
    'information-architecture',
    '04',
    'Information Architecture',
    'Separate asking, reusable outcomes, organizational knowledge, governance and administration.',
  ],
  [
    'navigation-architecture',
    '05',
    'Navigation Architecture',
    'Stable primary navigation exposes product areas; secondary and contextual navigation appear only when relevant.',
  ],
  [
    'core-flows',
    '06',
    'Core User Flows',
    'Every flow preserves intent, validates generated work and introduces confirmation before consequential creation.',
  ],
  [
    'natural-language',
    '07',
    'Natural Language Query UX',
    'Persian, English and mixed-language prompts resolve into visible intent, assumptions, query and next actions.',
  ],
  [
    'ai-interaction',
    '08',
    'AI Interaction Model',
    'Communicate progress and decision points without exposing chain of thought or infrastructure noise.',
  ],
  [
    'clarification',
    '09',
    'Clarification & Ambiguity Handling',
    'When multiple valid meanings exist, DataMind asks a targeted question instead of silently selecting one.',
  ],
  [
    'sql-generation',
    '10',
    'SQL Generation & Validation UX',
    'SQL is collapsed by default, reviewable on demand and never executable when unsafe or unvalidated.',
  ],
  [
    'metabase',
    '11',
    'Metabase Interaction UX',
    'Metabase is a connector. DataMind owns intent, validation, confirmation and the cross-source experience.',
  ],
  [
    'dashboard-creation',
    '12',
    'Dashboard Creation UX',
    'Dashboard creation moves from proposal to review to explicit confirmation before an asset is created.',
  ],
  [
    'direct-database',
    '13',
    'Direct Database Insight UX',
    'An optional, approved and policy-bound mode for bounded read-only database analysis.',
  ],
  [
    'insight-visualization',
    '14',
    'Insight & Visualization UX',
    'Computed facts and AI interpretation must remain visibly distinct.',
  ],
  [
    'provenance',
    '15',
    'Provenance & Trust UX',
    'Every important result can explain where it came from, how it was validated and when it was produced.',
  ],
  [
    'feedback',
    '16',
    'Feedback & Correction UX',
    'Feedback should describe what was wrong and offer a direct recovery path.',
  ],
  [
    'system-states',
    '17',
    'States & System Behavior',
    'Consistent state language prevents ambiguous loading, silent failure and premature success.',
  ],
  [
    'error-handling',
    '18',
    'Error Handling',
    'Errors explain the outcome, preserve useful context and present the safest next action.',
  ],
  [
    'permissions',
    '19',
    'Permissions & Security UX',
    'Security is visible enough to establish trust without overwhelming routine analysis.',
  ],
  [
    'audit',
    '20',
    'Audit & Governance UX',
    'Administrators can trace requests, retrieved context, validation, execution and resulting actions.',
  ],
  [
    'localization',
    '21',
    'Localization & RTL',
    'Persian is a first-class product language; technical content keeps the direction it requires.',
  ],
  [
    'responsive',
    '22',
    'Responsive Behavior',
    'The experience preserves intent, review and confirmation across desktop, tablet and mobile.',
  ],
  [
    'ux-principles',
    '23',
    'UX Principles',
    'A concise contract for every new workflow and component in DataMind.',
  ],
] as const;

function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="ux-flow">
      {steps.map((step, index) => (
        <div key={step}>
          <span>{index + 1}</span>
          <b>{step}</b>
          {index < steps.length - 1 && <ArrowRight />}
        </div>
      ))}
    </div>
  );
}
function SectionHead({ number, title, copy }: { number: string; title: string; copy: string }) {
  return (
    <header className="ux-chapter-head">
      <span>{number} / UX SPECIFICATION</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </header>
  );
}

export default function UXDocument() {
  const [province, setProvince] = useState('billing');
  const [details, setDetails] = useState(false);
  const [language, setLanguage] = useState<'en' | 'fa'>('en');
  return (
    <article className="ux-book">
      <header className="ux-cover">
        <span>DATAMIND SUITE / EXPERIENCE SPECIFICATION</span>
        <h1>
          Governed intelligence,
          <br />
          designed for decisions.
        </h1>
        <p>
          A product UX framework for natural-language analytics, safe query execution, explainable
          insight and accountable action.
        </p>
        <div>
          <b>23</b>
          <span>chapters</span>
          <b>2</b>
          <span>first-class languages</span>
          <b>1</b>
          <span>governed experience</span>
        </div>
      </header>
      {chapters.map(([id, number, title, copy]) => (
        <section className="ux-chapter" id={id} key={id}>
          <SectionHead number={number} title={title} copy={copy} />
          <ChapterBody
            id={id}
            province={province}
            setProvince={setProvince}
            details={details}
            setDetails={setDetails}
            language={language}
            setLanguage={setLanguage}
          />
        </section>
      ))}
    </article>
  );
}

function ChapterBody({
  id,
  province,
  setProvince,
  details,
  setDetails,
  language,
  setLanguage,
}: {
  id: string;
  province: string;
  setProvince: (v: string) => void;
  details: boolean;
  setDetails: (v: boolean) => void;
  language: 'en' | 'fa';
  setLanguage: (v: 'en' | 'fa') => void;
}) {
  if (id === 'product-overview')
    return (
      <>
        <div className="ux-principle-grid">
          {principles.map((p, i) => (
            <div key={p}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <b>{p}</b>
            </div>
          ))}
        </div>
        <MermaidDiagram
          title="Governed intelligence pipeline"
          type="flowchart"
          code={overviewDiagram}
          caption="The model proposes; validation and controlled execution remain explicit product boundaries."
        />
      </>
    );
  if (id === 'personas')
    return (
      <>
        <div className="ux-personas">
          {personas.map(([role, level, goals, needs]) => (
            <article key={role}>
              <header>
                <Users />
                <div>
                  <h3>{role}</h3>
                  <Badge>{level}</Badge>
                </div>
              </header>
              <dl>
                <dt>Primary goals</dt>
                <dd>{goals}</dd>
                <dt>Important UX needs</dt>
                <dd>{needs}</dd>
              </dl>
            </article>
          ))}
        </div>
        <div className="ux-subsection-head">
          <span>STAKEHOLDERS / ذی‌نفعان</span>
          <h3>Accountability beyond end users</h3>
        </div>
        <div className="ux-stakeholders">
          {stakeholders.map(([name, en, fa]) => (
            <article key={name}>
              <b>{name}</b>
              <p>{en}</p>
              <p dir="rtl" lang="fa">
                {fa}
              </p>
            </article>
          ))}
        </div>
        <MermaidDiagram
          title="Business user - Ask and understand"
          type="journey"
          code={businessUserJourneyDiagram}
          caption="The clarification moment is intentionally lower-confidence; the UX must restore clarity before execution."
        />
      </>
    );
  if (id === 'user-goals')
    return (
      <>
        <div className="ux-jobs">
          {jobs.map(([role, job]) => (
            <blockquote key={role}>
              <span>{role}</span>
              <p>“{job}”</p>
            </blockquote>
          ))}
        </div>
        <div className="ux-subsection-head">
          <span>PRD v0.2 / US-01-US-14</span>
          <h3>Bilingual user-story catalogue</h3>
        </div>
        <div className="ux-story-list">
          {userStories.map(([story, priority, role, en, fa, criteria]) => (
            <article key={story}>
              <header>
                <Badge>{story}</Badge>
                <Badge className={priority === 'P0' ? 'destructive' : 'warning'}>{priority}</Badge>
                <b>{role}</b>
              </header>
              <div>
                <p>{en}</p>
                <p dir="rtl" lang="fa">
                  {fa}
                </p>
              </div>
              <footer>
                <CheckCircle2 />
                <span>
                  <b>Acceptance</b>
                  {criteria}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </>
    );
  if (id === 'information-architecture')
    return (
      <MermaidDiagram
        title="Information Architecture"
        type="flowchart"
        code={informationArchitectureDiagram}
        caption="This is the product content hierarchy, not the backend system architecture."
      />
    );
  if (id === 'navigation-architecture')
    return (
      <div className="ux-nav-spec">
        <aside>
          <b>Primary</b>
          <span className="active">
            <Sparkles />
            Assistant
          </span>
          <span>
            <Gauge />
            Insights
          </span>
          <span>
            <LayoutDashboard />
            Dashboards
          </span>
          <span>
            <Database />
            Knowledge
          </span>
          <span>
            <ShieldCheck />
            Governance
          </span>
        </aside>
        <div>
          <header>
            <b>New analytical request</b>
            <span>Contextual actions appear here</span>
          </header>
          <main>
            <div>
              <b>Role-aware visibility</b>
              <p>
                Business users see analytical work. Admin and governance areas appear only with
                permission.
              </p>
            </div>
            <div>
              <b>Account area</b>
              <p>Language, workspace, identity and sign-out remain globally reachable.</p>
            </div>
          </main>
        </div>
      </div>
    );
  if (id === 'core-flows')
    return (
      <>
        <MermaidDiagram
          title="Core natural-language query"
          type="sequence"
          code={querySequenceDiagram}
          caption="Invalid SQL returns to bounded correction; only validated read-only SQL reaches execution."
        />
        <MermaidDiagram
          title="Dashboard creation flow"
          type="flowchart"
          code={dashboardFlowDiagram}
          caption="Confirmation is an explicit gate before creating a consequential Metabase asset."
        />
      </>
    );
  if (id === 'natural-language')
    return (
      <div className="ux-query-demo">
        <div className="ux-user-prompt">
          <UserCheck />
          <p>نمودار فروش ماهانه استان تهران در ۱۲ ماه گذشته را بساز</p>
        </div>
        <div className="ux-answer">
          <header>
            <Sparkles />
            <b>Monthly sales · Tehran</b>
            <Badge>Validated</Badge>
          </header>
          <div className="ux-answer-grid">
            <span>
              <small>Intent</small>
              <b>Trend analysis</b>
            </span>
            <span>
              <small>Confidence</small>
              <b>94%</b>
            </span>
            <span>
              <small>Visualization</small>
              <b>Line chart</b>
            </span>
            <span>
              <small>Confirmation</small>
              <b>Not required</b>
            </span>
          </div>
          <div className="ux-mini-chart">
            {[20, 32, 28, 47, 42, 61, 58, 73, 66, 82, 79, 92].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <footer>
            <Button variant="outline">View SQL</Button>
            <Button>Save insight</Button>
          </footer>
        </div>
      </div>
    );
  if (id === 'ai-interaction')
    return (
      <>
        <MermaidDiagram
          title="AI interaction state machine"
          type="state"
          code={aiStateDiagram}
          caption="Clarification, correction, permission denial and unsafe blocking are first-class states - not generic errors."
        />
        <div className="ux-state-rail">
          {states.map((state, index) => (
            <div className={index < 5 ? 'done' : index === 5 ? 'current' : ''} key={state}>
              {index < 5 ? <Check /> : index === 5 ? <Sparkles /> : <i />}
              <span>
                <b>{state}</b>
                <small>{index === 5 ? 'Running approved query' : 'Clear user-facing status'}</small>
              </span>
            </div>
          ))}
        </div>
      </>
    );
  if (id === 'clarification')
    return (
      <>
        <MermaidDiagram
          title="Clarification flow"
          type="flowchart"
          code={clarificationDiagram}
          caption="The request فروش استان تهران is not executed until the ambiguous province dimension is resolved."
        />
        <div className="ux-clarify" dir="rtl">
          <header>
            <CircleAlert />
            <div>
              <b>منظور شما از «استان» کدام است؟</b>
              <p>دو تعریف معتبر در مدل داده پیدا شد. برای ادامه یکی را انتخاب کنید.</p>
            </div>
          </header>
          {[
            ['billing', 'استان صورتحساب', 'orders.billing_province'],
            ['shipping', 'استان ارسال', 'orders.shipping_province'],
          ].map(([value, label, field]) => (
            <button
              className={province === value ? 'active' : ''}
              onClick={() => setProvince(value)}
              key={value}
            >
              <i />
              <span>
                <b>{label}</b>
                <small dir="ltr">{field}</small>
              </span>
              {province === value && <Check />}
            </button>
          ))}
          <footer>
            <Button variant="outline">لغو</Button>
            <Button>ادامه با این تعریف</Button>
          </footer>
        </div>
      </>
    );
  if (id === 'sql-generation')
    return (
      <>
        <MermaidDiagram
          title="SQL generation and validation"
          type="sequence"
          code={sqlValidationDiagram}
          caption="Only validated, safe, read-only SQL can execute. Invalid SQL gets at most two correction attempts; unsafe SQL is blocked."
        />
        <div className="ux-sql">
          <header>
            <div>
              <Code2 />
              <span>
                <b>Query generated and validated</b>
                <small>Read-only · 2 tables · 1 approved metric</small>
              </span>
            </div>
            <Badge className="success">
              <Check />
              Validated
            </Badge>
            <button onClick={() => setDetails(!details)}>
              {details ? 'Hide details' : 'View details'}
              <ChevronDown />
            </button>
          </header>
          {details && (
            <>
              <pre dir="ltr">
                <code>{`SELECT month, SUM(net_revenue) AS revenue\nFROM fact_sales\nWHERE billing_province = 'Tehran'\nGROUP BY month ORDER BY month;`}</code>
              </pre>
              <div className="ux-sql-meta">
                <span>
                  <b>Tables</b>fact_sales
                </span>
                <span>
                  <b>Metric</b>Net revenue · Approved
                </span>
                <span>
                  <b>Assumption</b>Province = billing
                </span>
              </div>
            </>
          )}
          <footer>
            <LockKeyhole />
            Blocked: INSERT · UPDATE · DELETE · DROP · ALTER · TRUNCATE · CREATE
          </footer>
        </div>
      </>
    );
  if (id === 'metabase')
    return (
      <>
        <MermaidDiagram
          title="Metabase interaction"
          type="sequence"
          code={metabaseDiagram}
          caption="Dashboard and question creation require preview and confirmation before the connector creates an object."
        />
        <div className="ux-connector">
          <header>
            <Database />
            <div>
              <b>DataMind for Metabase</b>
              <span>Approved connector · Available</span>
            </div>
            <Badge>Connector</Badge>
          </header>
          <div>
            {[
              ['Question / Card', 'Preview → confirm → create'],
              ['Dashboard', 'Proposal → admin/user confirmation'],
              ['Existing object', 'Open with permission-aware result link'],
              ['Failure', 'Explain permission or availability; offer retry'],
            ].map(([a, b]) => (
              <span key={a}>
                <b>{a}</b>
                <small>{b}</small>
              </span>
            ))}
          </div>
          <footer>
            <Info />
            Metabase is a connector - not the boundary of the DataMind experience.
          </footer>
        </div>
      </>
    );
  if (id === 'dashboard-creation')
    return (
      <>
        <MermaidDiagram
          title="Dashboard lifecycle"
          type="state"
          code={dashboardStateDiagram}
          caption="There is deliberately no Proposed → Created transition. Confirmation is mandatory."
        />
        <div className="ux-dashboard-proposal">
          <header>
            <div>
              <span>PROPOSED DASHBOARD</span>
              <h3>Executive sales overview</h3>
              <p>4 cards · Metabase · Private until confirmed</p>
            </div>
            <Badge className="warning">Awaiting review</Badge>
          </header>
          <ol>
            {['Monthly Revenue', 'Revenue by Province', 'Top Products', 'Monthly Growth'].map(
              (x, i) => (
                <li key={x}>
                  <span>{i + 1}</span>
                  <BarChart3 />
                  <b>{x}</b>
                  <Badge>Validated</Badge>
                </li>
              ),
            )}
          </ol>
          <footer>
            <Button variant="outline">Edit proposal</Button>
            <Button>Review dashboard</Button>
            <small>Creation occurs only after explicit confirmation.</small>
          </footer>
        </div>
      </>
    );
  if (id === 'direct-database')
    return (
      <>
        <MermaidDiagram
          title="Direct Database Insight · Optional"
          type="sequence"
          code={directDatabaseDiagram}
          caption="Optional capability. The model never receives credentials and never executes SQL directly; the Data Access Gateway is the execution boundary."
        />
        <div className="ux-direct">
          <header>
            <div>
              <Database />
              <span>
                <Badge>Optional capability</Badge>
                <h3>Direct Database Insight</h3>
              </span>
            </div>
            <span className="ux-safe">
              <ShieldCheck />
              Approved · Read-only · Policy enforced
            </span>
          </header>
          <div className="ux-direct-grid">
            <article>
              <small>Data source</small>
              <b>Finance replica</b>
              <span>Bounded result · 500 rows max</span>
            </article>
            <article>
              <small>Validation</small>
              <b>Passed</b>
              <span>Permission-aware gateway</span>
            </article>
            <article>
              <small>Recommendation</small>
              <b>Bar chart</b>
              <span>Compare provinces</span>
            </article>
          </div>
          <div className="ux-insight">
            <Sparkles />
            <p>
              <b>3 grounded insights</b> Net revenue grew in 7 of 9 provinces. Tehran contributes
              the largest absolute increase.
            </p>
          </div>
          <footer>
            <Button variant="outline">View SQL</Button>
            <Button>Save to Metabase</Button>
          </footer>
        </div>
      </>
    );
  if (id === 'insight-visualization')
    return (
      <div className="ux-fact-grid">
        <article>
          <header>
            <Database />
            <b>FACT FROM DATA</b>
          </header>
          <strong>+18.2%</strong>
          <p>Revenue increased compared with the previous period.</p>
          <small>Computed from executed result</small>
        </article>
        <article>
          <header>
            <Sparkles />
            <b>AI INTERPRETATION</b>
          </header>
          <strong>Tehran-led</strong>
          <p>The increase appears concentrated in Tehran.</p>
          <small>Interpretation · Review source details</small>
        </article>
        <footer>
          <b>Recommended visualization</b>
          {['Line', 'Bar', 'Area', 'Table', 'KPI'].map((x) => (
            <Badge key={x}>{x}</Badge>
          ))}
        </footer>
      </div>
    );
  if (id === 'provenance')
    return (
      <div className="ux-provenance">
        <header>
          <Search />
          <div>
            <b>Why this result?</b>
            <p>Evidence and execution details for the current answer.</p>
          </div>
          <Button variant="outline">View details</Button>
        </header>
        <div>
          {[
            ['Data source', 'Metabase · Sales Warehouse'],
            ['Tables', 'fact_sales, dim_region'],
            ['Fields', 'net_revenue, billing_province'],
            ['Metric', 'Net Revenue · v2 · Approved'],
            ['Validation', 'Passed · Read-only'],
            ['Produced', '2026-08-23 · 14:32'],
          ].map(([k, v]) => (
            <span key={k}>
              <small>{k}</small>
              <b>{v}</b>
            </span>
          ))}
        </div>
      </div>
    );
  if (id === 'feedback')
    return (
      <div className="ux-feedback">
        <header>
          <b>Was this result useful?</b>
          <span>
            <button>
              <ThumbsUp />
              Helpful
            </button>
            <button>
              <ThumbsDown />
              Not helpful
            </button>
          </span>
        </header>
        <div>
          {['Wrong metric', 'Wrong data source', 'Wrong visualization', 'Result is incorrect'].map(
            (x) => (
              <button key={x}>{x}</button>
            ),
          )}
        </div>
        <footer>
          <Button variant="outline">Edit request</Button>
          <Button variant="outline">Correct SQL</Button>
          <Button>Retry</Button>
        </footer>
      </div>
    );
  if (id === 'system-states')
    return (
      <>
        <MermaidDiagram title="Assistant state machine" type="state" code={aiStateDiagram} />
        <MermaidDiagram title="Dashboard lifecycle" type="state" code={dashboardStateDiagram} />
        <StateMatrix />
      </>
    );
  if (id === 'error-handling')
    return (
      <div className="ux-errors">
        {[
          [
            XCircle,
            'SQL validation failed',
            'The generated query did not pass validation. No query was executed.',
            'Review SQL',
          ],
          [
            LockKeyhole,
            'Permission denied',
            'This data is unavailable under your current permissions.',
            'View access',
          ],
          [
            Info,
            'No matching data',
            'The query completed successfully but returned no records.',
            'Edit filters',
          ],
          [
            AlertTriangle,
            'Connector unavailable',
            'Metabase is temporarily unavailable. Your request is preserved.',
            'Retry',
          ],
        ].map(([Icon, title, body, action]: any) => (
          <article key={title}>
            <Icon />
            <div>
              <b>{title}</b>
              <p>{body}</p>
            </div>
            <Button variant="outline">{action}</Button>
          </article>
        ))}
      </div>
    );
  if (id === 'permissions')
    return (
      <div className="ux-security">
        <div className="ux-security-core">
          <ShieldCheck />
          <h3>Safe by default</h3>
          <p>Normal analysis is read-only, permission-aware and bounded before execution.</p>
        </div>
        <div>
          {[
            'Read-only SQL',
            'Allowed tables',
            'Blocked columns / PII',
            'Row limits',
            'Query timeout',
            'Direct DB enable / disable',
            'User confirmation',
            'Dashboard approval',
            'Audit trail',
          ].map((x) => (
            <span key={x}>
              <CheckCircle2 />
              {x}
            </span>
          ))}
        </div>
      </div>
    );
  if (id === 'audit')
    return (
      <div className="ux-audit">
        <header>
          <div>
            <h3>Audit log</h3>
            <p>Governed trace of analytical activity</p>
          </div>
          <Button variant="outline">Export</Button>
        </header>
        <div className="ux-audit-table">
          <div>
            <b>Time</b>
            <b>User</b>
            <b>Action</b>
            <b>Validation</b>
            <b>Object</b>
          </div>
          {[
            ['14:32', 'sara@company', 'Executed query', 'Passed', '-'],
            ['14:28', 'admin@company', 'Created dashboard', 'Confirmed', '#1842'],
            ['14:04', 'ali@company', 'Blocked SQL', 'Rejected', '-'],
          ].map((row) => (
            <div key={row[0]}>
              {row.map((v, i) => (
                <span key={v}>
                  {i === 3 ? (
                    <Badge
                      className={
                        v === 'Passed' ? 'success' : v === 'Rejected' ? 'destructive' : 'neutral'
                      }
                    >
                      {v}
                    </Badge>
                  ) : (
                    v
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
        <footer>
          Prompt · Model · Retrieved context · SQL · Execution metadata are available in row
          details.
        </footer>
      </div>
    );
  if (id === 'localization')
    return (
      <div className="ux-localize">
        <header>
          <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>
            English
          </button>
          <button className={language === 'fa' ? 'active' : ''} onClick={() => setLanguage('fa')}>
            فارسی
          </button>
        </header>
        <div dir={language === 'fa' ? 'rtl' : 'ltr'} lang={language}>
          <h3>{language === 'fa' ? 'درآمد خالص استان تهران' : 'Net revenue in Tehran province'}</h3>
          <p>
            {language === 'fa'
              ? 'درآمد خالص را بر اساس معیار تأییدشده بررسی کنید.'
              : 'Review net revenue using the approved metric definition.'}
          </p>
          <code dir="ltr">SELECT net_revenue FROM fact_sales;</code>
        </div>
        <footer>
          {[
            'RTL layout',
            'Vazirmatn typography',
            'LTR SQL/code',
            'Mixed terminology',
            'Localized dates',
            'Stable chart axes',
          ].map((x) => (
            <span key={x}>
              <Check />
              {x}
            </span>
          ))}
        </footer>
      </div>
    );
  if (id === 'responsive')
    return (
      <div className="ux-responsive">
        {[
          [
            'Desktop',
            'Persistent navigation',
            'Side-by-side review',
            'Full tables and chart context',
          ],
          ['Tablet', 'Collapsible navigation', 'Stacked detail panels', 'Scrollable data tables'],
          [
            'Mobile',
            'Drawer navigation',
            'Bottom-safe composer',
            'Progressive SQL and chart detail',
          ],
        ].map(([device, ...rules], i) => (
          <article key={device}>
            <div className={`device device-${i}`}>
              <i />
            </div>
            <h3>{device}</h3>
            {rules.map((x) => (
              <span key={x}>
                <Check />
                {x}
              </span>
            ))}
          </article>
        ))}
      </div>
    );
  if (id === 'ux-principles')
    return (
      <ol className="ux-final-principles">
        {[
          'Ask, don’t guess.',
          'Validate before execution.',
          'Explain important decisions.',
          'Keep the user in control.',
          'Make data provenance visible.',
          'Separate facts from interpretation.',
          'Be safe by default.',
          'Respect permissions.',
          'Progressively disclose technical detail.',
          'Treat Persian and English as first-class.',
          'Confirm before consequential actions.',
          'Make failures actionable.',
        ].map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
    );
  return null;
}

function StateMatrix() {
  const rows = [
    [
      'Assistant',
      'Idle · Loading · Streaming · Clarification · Generating · Validating · Executing · Completed · No Data · Permission Denied · Error · Retrying · Waiting for Confirmation',
    ],
    ['Query', 'Draft · Generated · Validated · Rejected · Correcting · Executed · Saved'],
    ['Dashboard', 'Proposed · Reviewing · Awaiting Confirmation · Creating · Created · Failed'],
    ['Direct DB', 'Disabled · Available · Running · Validated · Executed · Blocked · Published'],
  ];
  return (
    <div className="ux-state-matrix">
      <div>
        <b>Object</b>
        <b>Allowed states</b>
      </div>
      {rows.map(([a, b]) => (
        <div key={a}>
          <strong>{a}</strong>
          <span>
            {b.split(' · ').map((x) => (
              <Badge key={x}>{x}</Badge>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
