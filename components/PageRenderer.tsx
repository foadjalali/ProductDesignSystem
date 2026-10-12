import Image from 'next/image';
type Page = Record<string, any> & { type: string; id: string };

function FeatureIcon({ index }: { index: number }) {
  const paths = [
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M3 12h5m8 0h5M12 3v5m0 8v5" />
    </>,
    <>
      <path d="M4 17l5-5 3 3 7-8" />
      <path d="M14 7h5v5" />
    </>,
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 15v-3m4 3V9m4 6v-6" />
    </>,
    <>
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
      <path d="M9 12l2 2 4-4" />
    </>,
    <>
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="17" r="3" />
      <path d="M9.5 8.5l5 7M17 7l-10 10" />
    </>,
    <>
      <path d="M4 18h16M6 15V9m6 6V5m6 10v-3" />
    </>,
  ];
  return (
    <span className="feature-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {paths[index % paths.length]}
      </svg>
    </span>
  );
}

function VisualMotif({ type, pageId }: { type: string; pageId: string }) {
  const visual = /database|schema|knowledge|retrieval|rag/.test(pageId)
    ? 'database'
    : /security|validation|trusted|audit/.test(pageId)
      ? 'gauge'
      : /question|pipeline|correction|connector|access|integration/.test(pageId)
        ? 'process'
        : /benchmark|future|traditional/.test(pageId)
          ? 'bars'
          : /generic|clarification|model|deployment/.test(pageId)
            ? 'donut'
            : /intent|services|datamind/.test(pageId)
              ? 'network'
              : type === 'flow'
                ? 'process'
                : type === 'timeline'
                  ? 'bars'
                  : type === 'comparison'
                    ? 'donut'
                    : type === 'features-grid'
                      ? 'dashboard'
                      : 'area';
  return (
    <div className={`page-motif motif-${type}`} aria-hidden="true">
      <svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`g-${type}`} x1="0" x2="1">
            <stop stopColor="#6750ee" stopOpacity=".7" />
            <stop offset="1" stopColor="#6750ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {visual === 'area' && (
          <>
            <path
              d="M-10 190 C55 170 48 65 118 90s82 115 142 52 92-91 170-62v140H-10z"
              fill="#6750ee"
              fillOpacity=".1"
            />
            <path
              className="signal-line"
              d="M-10 190 C55 170 48 65 118 90s82 115 142 52 92-91 170-62"
              fill="none"
              stroke={`url(#g-${type})`}
              strokeWidth="2"
            />
            <circle className="signal-dot" cx="118" cy="90" r="5" fill="#6750ee" />
            <circle className="signal-dot d2" cx="260" cy="142" r="5" fill="#6750ee" />
          </>
        )}
        <path
          d="M250 0v220M310 0v220M370 0v220M0 55h420M0 110h420M0 165h420"
          stroke="#6750ee"
          strokeOpacity=".055"
        />
        {visual === 'network' && (
          <g className="ai-network" fill="none" stroke="#6750ee">
            <path
              d="M275 150l38-55 49 28 38-61M313 95l-15-50m64 78 5 58M313 95l54 86M275 150l92 31"
              strokeOpacity=".32"
            />
            <circle cx="275" cy="150" r="10" />
            <circle cx="313" cy="95" r="13" />
            <circle cx="362" cy="123" r="9" />
            <circle cx="400" cy="62" r="12" />
            <circle cx="298" cy="45" r="7" />
            <circle cx="367" cy="181" r="8" />
          </g>
        )}
        {visual === 'dashboard' && (
          <g className="bi-dashboard" transform="translate(250 62)">
            <rect
              width="148"
              height="105"
              rx="7"
              fill="#fff"
              stroke="#6750ee"
              strokeOpacity=".35"
            />
            <rect x="12" y="13" width="55" height="31" rx="3" fill="#6750ee" fillOpacity=".1" />
            <path d="M19 36l11-10 9 5 19-13" fill="none" stroke="#6750ee" />
            <rect x="78" y="13" width="57" height="31" rx="3" fill="#031226" fillOpacity=".05" />
            <circle
              cx="106"
              cy="29"
              r="10"
              fill="none"
              stroke="#6750ee"
              strokeDasharray="18 12"
              strokeWidth="5"
            />
            <path
              d="M14 89V57m20 32V70m20 19V62m20 27V51"
              stroke="#6750ee"
              strokeWidth="8"
              strokeOpacity=".35"
            />
            <path d="M90 61h43m-43 12h35m-35 12h40" stroke="#031226" strokeOpacity=".18" />
          </g>
        )}
        {visual === 'database' && (
          <g className="data-stack" transform="translate(292 80)" fill="none" stroke="#6750ee">
            <ellipse cx="48" cy="12" rx="45" ry="12" fill="#f7f5ff" />
            <path
              d="M3 12v62c0 7 20 12 45 12s45-5 45-12V12M3 42c0 7 20 12 45 12s45-5 45-12M3 69c0 7 20 12 45 12s45-5 45-12"
              strokeOpacity=".45"
            />
            <path className="db-pulse" d="M48 28v43m-8-9 8 9 8-9" />
          </g>
        )}
        {visual === 'bars' && (
          <g className="chart-bars" fill="#6750ee" fillOpacity=".18">
            <rect x="285" y="135" width="18" height="54" rx="3" />
            <rect x="312" y="105" width="18" height="84" rx="3" />
            <rect x="339" y="122" width="18" height="67" rx="3" />
            <rect x="366" y="72" width="18" height="117" rx="3" />
          </g>
        )}
        {visual === 'process' && (
          <g className="process-diagram" fill="none" stroke="#6750ee">
            <path className="signal-line" d="M8 120h62l28-42h60l28 42h62l28-42h60l28 42h68" />
            <g fill="#fff">
              <rect x="18" y="99" width="54" height="42" rx="8" />
              <rect x="116" y="57" width="54" height="42" rx="8" />
              <rect x="214" y="99" width="54" height="42" rx="8" />
              <rect x="312" y="57" width="54" height="42" rx="8" />
            </g>
            <path d="M53 112l9 8-9 8m98-58 9 8-9 8m98 26 9 8-9 8m98-58 9 8-9 8" />
          </g>
        )}
        {visual === 'donut' && (
          <g className="donut-chart" transform="translate(292 42)">
            <circle
              cx="58"
              cy="58"
              r="42"
              fill="none"
              stroke="#6750ee"
              strokeOpacity=".12"
              strokeWidth="17"
            />
            <circle
              cx="58"
              cy="58"
              r="42"
              fill="none"
              stroke="#6750ee"
              strokeWidth="17"
              strokeDasharray="168 96"
              transform="rotate(-90 58 58)"
            />
            <circle cx="58" cy="58" r="23" fill="#fff" fillOpacity=".8" />
            <path
              d="M-190 104h125m-125 18h92m-92 18h108"
              stroke="#6750ee"
              strokeOpacity=".25"
              strokeWidth="7"
            />
          </g>
        )}
        {visual === 'gauge' && (
          <g className="gauge-chart" transform="translate(255 64)">
            <path
              d="M15 105a70 70 0 01140 0"
              fill="none"
              stroke="#6750ee"
              strokeOpacity=".12"
              strokeWidth="18"
            />
            <path d="M15 105a70 70 0 0197-65" fill="none" stroke="#6750ee" strokeWidth="18" />
            <path d="M85 105l45-43" stroke="#031226" strokeWidth="3" />
            <circle cx="85" cy="105" r="8" fill="#6750ee" />
            <path
              d="M-235 105h120m-120-32h82m-82-32h104"
              stroke="#6750ee"
              strokeOpacity=".2"
              strokeWidth="8"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
export default function PageRenderer({
  page,
  book,
  onNavigate,
}: {
  page: Page;
  book: any;
  onNavigate?: (pageId: string) => void;
}) {
  const chapter = book.chapters.find((x: any) => x.id === page.chapterId);
  const title = (
    <>
      <p className="eyebrow">{page.eyebrow || chapter?.eyebrow}</p>
      {page.badge && <span className="status-badge">{page.badge}</span>}
      {page.title && <h1>{page.title}</h1>}
    </>
  );
  const intro = (
    <>
      {page.lead && <p className="lead">{page.lead}</p>}
      {page.quote && <blockquote className="inline-quote">{page.quote}</blockquote>}
    </>
  );
  if (page.type === 'cover')
    return (
      <div className="cover">
        <div className="cover-brand">
          <Image src="/images/datamind-mark.svg" alt="DataMind" width={38} height={38} priority />
          <Image src="/images/dornica-logo.svg" alt={book.meta.company} width={116} height={40} priority />
        </div>
        <div className="cover-copy">
          <h1>{page.title}</h1>
          <p>{page.subtitle}</p>
          <strong>{page.tagline}</strong>
        </div>
        <div className="cover-visual" aria-hidden="true">
          <Image
            src="/images/datamind-ai-pipeline-3d.png"
            alt=""
            width={1024}
            height={1536}
            priority
          />
        </div>
        <small>{page.version}</small>
      </div>
    );
  if (page.type === 'toc')
    return (
      <div className="toc-page">
        {title}
        <div>
          {book.chapters.map((c: any) => {
            const target = book.pages.find(
              (p: Page) => p.chapterId === c.id && p.type !== 'chapter',
            );
            return (
              <button key={c.id} onClick={() => target && onNavigate?.(target.id)}>
                <b>{c.number}</b>
                <span>{c.title}</span>
                <em>{c.eyebrow}</em>
              </button>
            );
          })}
        </div>
      </div>
    );
  if (page.type === 'chapter')
    return (
      <div className="chapter-page">
        <b>{chapter.number}</b>
        <p>{chapter.eyebrow}</p>
        <h1>{chapter.title}</h1>
        <span>DataMind Suite</span>
      </div>
    );
  if (page.type === 'opening')
    return (
      <div className="content opening-page">
        <VisualMotif type={page.type} pageId={page.id} />
        {title}
        {intro}
        {page.body?.map((x: string) => (
          <p key={x}>{x}</p>
        ))}
      </div>
    );
  if (page.type === 'text')
    return (
      <div className="content text-page">
        {title}
        <p className="lead">{page.lead}</p>
        {page.body.map((x: string) => (
          <p key={x}>{x}</p>
        ))}
      </div>
    );
  if (page.type === 'quote')
    return (
      <figure className="quote">
        <blockquote>«{page.quote}»</blockquote>
        <figcaption>- {page.attribution}</figcaption>
      </figure>
    );
  if (page.type === 'timeline')
    return (
      <div className="content timeline-page">
        <VisualMotif type={page.type} pageId={page.id} />
        {title}
        {intro}
        <ol className="timeline">
          {page.items.map((x: any, i: number) => (
            <li key={x.title}>
              <b>0{i + 1}</b>
              <div>
                <h2>{x.title}</h2>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  if (page.type === 'features-grid')
    return (
      <div className="content features-page">
        <VisualMotif type={page.type} pageId={page.id} />
        {title}
        {intro}
        <div className={`features ${page.features.length > 8 ? 'features-dense' : ''}`}>
          {page.features.map((x: any, i: number) => (
            <div key={x.name}>
              <FeatureIcon index={i} />
              <small>{String(i + 1).padStart(2, '0')}</small>
              <h2>{x.name}</h2>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  if (page.type === 'flow')
    return (
      <div className="content flow-page">
        <VisualMotif type={page.type} pageId={page.id} />
        {title}
        {intro}
        <ol className="flow">
          {page.steps.map((x: string, i: number) => (
            <li key={`${x}-${i}`}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <b>{x}</b>
            </li>
          ))}
        </ol>
        {page.branches && (
          <div className="branches">
            {page.branches.map((x: string) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        )}
        {page.notes && (
          <ul className="notes">
            {page.notes.map((x: string) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </div>
    );
  if (page.type === 'comparison')
    return (
      <div className="content comparison-page">
        <VisualMotif type={page.type} pageId={page.id} />
        {title}
        {intro}
        <div className="comparison">
          <section>
            <FeatureIcon index={3} />
            <h2>{page.leftTitle}</h2>
            <ul>
              {page.left.map((x: string) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section>
            <FeatureIcon index={1} />
            <h2>{page.rightTitle}</h2>
            <ul>
              {page.right.map((x: string) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    );
  if (page.type === 'persona')
    return (
      <div className="content">
        {title}
        <div className="personas">
          {page.people.map((x: any) => (
            <section key={x.name}>
              <h2>{x.name}</h2>
              <p>{x.text}</p>
            </section>
          ))}
        </div>
      </div>
    );
  if (page.type === 'architecture')
    return (
      <div className="content architecture">
        {title}
        {page.id === 'high-level-architecture' && (
          <figure className="architecture-visual">
            <Image
              src="/images/datamind-flow.svg"
              alt="DataMind request, retrieval, SQL validation and Metabase integration flow"
              width={900}
              height={560}
              priority
            />
            <figcaption>DataMind orchestration flow</figcaption>
          </figure>
        )}
        {page.groups ? (
          <div className="arch-groups">
            {page.groups.map((group: any) => (
              <section key={group.title}>
                <h2>{group.title}</h2>
                <p>{group.items.join(' · ')}</p>
              </section>
            ))}
          </div>
        ) : (
          <div className="arch-grid">
            {page.nodes.map((x: string, i: number) => (
              <div key={x} className={i === 0 ? 'central' : ''}>
                {x}
              </div>
            ))}
          </div>
        )}
        {page.edges?.map((x: string) => (
          <p className="arch-edge" key={x}>
            {x}
          </p>
        ))}
        <p>{page.description}</p>
      </div>
    );
  if (page.type === 'specification')
    return (
      <div className="content">
        {title}
        {intro}
        <dl className="specs">
          {page.rows.map((x: any) => (
            <div key={x.label}>
              <dt>{x.label}</dt>
              <dd>{x.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  if (page.type === 'table')
    return (
      <div className="content">
        {title}
        <table>
          <thead>
            <tr>
              {page.columns.map((x: string) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {page.rows.map((r: string[]) => (
              <tr key={r[0]}>
                {r.map((x) => (
                  <td key={x}>{x}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (page.type === 'image-text')
    return (
      <div className="content image-text">
        {title}
        <div className="visual">
          <Image
            src={page.image}
            alt={page.alt}
            width={900}
            height={560}
            sizes="(max-width: 700px) 90vw, 42vw"
          />
          <small>{page.caption}</small>
        </div>
        <p className="lead">{page.text}</p>
      </div>
    );
  if (page.type === 'closing')
    return (
      <div className="closing">
        <span>DataMind Suite</span>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
        <a href="https://book.dornicatech.ir">{page.cta}</a>
      </div>
    );
  return null;
}
