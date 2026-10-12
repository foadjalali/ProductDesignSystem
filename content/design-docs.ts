export type DocsItem = { id: string; label: string; description: string; href?: string };
export type DocsGroup = { number: string; title: string; items: DocsItem[] };

const item = (id: string, label: string, description: string): DocsItem => ({
  id,
  label,
  description,
});

export const uiKitNavigation: DocsGroup[] = [
  {
    number: '01',
    title: 'Foundations',
    items: [
      item('colors', 'Colors', 'Brand, semantic and data-visualization color tokens.'),
      item('typography', 'Typography', 'Type scale, hierarchy and bilingual text behavior.'),
      item('spacing', 'Spacing', 'A predictable spacing system for dense enterprise interfaces.'),
      item('radius', 'Radius', 'Consistent corner treatments across components.'),
      item('shadows', 'Shadows', 'Elevation tokens for overlays and interactive surfaces.'),
      item('icons', 'Icons', 'Lucide-based iconography and sizing rules.'),
    ],
  },
  {
    number: '02',
    title: 'Components',
    items: [
      item(
        'breadcrumb',
        'Breadcrumb',
        'shadcn hierarchy navigation with accessible current-page and separator states.',
      ),
      item(
        'pagination',
        'Pagination',
        'Navigate long data sets with clear current, previous, next and overflow states.',
      ),
      item('brand-logo', 'Brand Logo', 'The approved DataMind product mark and lockup.'),
      item('button', 'Button', 'Actions, hierarchy and loading behavior.'),
      item('input', 'Input', 'Text entry with labels, help and validation.'),
      item('select', 'Select', 'Single and multi-value selection patterns.'),
      item('checkbox', 'Checkbox', 'Independent and grouped binary selection.'),
      item('radio', 'Radio', 'One choice from a visible set.'),
      item('switch', 'Switch', 'Immediate preference and feature controls.'),
      item('modal', 'Modal', 'Focused decisions without losing page context.'),
      item('tabs', 'Tabs', 'Switching between related content views.'),
      item('badge', 'Badge', 'Status, semantic and metadata badge variants.'),
      item('tooltip', 'Tooltip', 'Short contextual guidance on demand.'),
      item('alert', 'Alert', 'Persistent contextual feedback with optional action.'),
      item('toast', 'Toast', 'Temporary success, information, warning and error feedback.'),
      item('spinner', 'Spinner', 'Compact indeterminate loading indicators.'),
      item('skeleton', 'Skeleton', 'Layout-preserving placeholders for loading content.'),
      item('progress', 'Progress', 'Determinate task completion feedback.'),
      item(
        'loading-button',
        'Loading Button',
        'Action-level loading, disabled state and progress copy.',
      ),
    ],
  },
  {
    number: '03',
    title: 'Data Components',
    items: [
      item('metric-card', 'Metric Card', 'A primary value with context and change.'),
      item('data-table', 'Data Table', 'Scannable, sortable analytical records.'),
      item('charts', 'Charts', 'Visual comparisons, trends and distributions.'),
      item('filters', 'Filters', 'Composable constraints for analytical views.'),
      item('query-result', 'Query Result', 'Structured output from a natural-language query.'),
    ],
  },
  {
    number: '04',
    title: 'AI Components',
    items: [
      item(
        'message-composer',
        'Message Composer',
        'The canonical prompt, context and send surface for every chat.',
      ),
      item('ai-prompt', 'AI Prompt', 'Natural-language analytical input.'),
      item('ai-response', 'AI Response', 'Answer, evidence and next actions.'),
      item('ai-thinking', 'AI Thinking', 'Transparent progress without exposing chain of thought.'),
      item('clarification', 'Clarification', 'Resolving ambiguity before execution.'),
      item('sql-preview', 'SQL Preview', 'Reviewable generated SQL and controls.'),
      item('confidence', 'Confidence', 'Communicating reliability and evidence coverage.'),
      item('ai-error', 'AI Error', 'Recoverable AI and data-access failures.'),
    ],
  },
  {
    number: '05',
    title: 'Patterns',
    items: [
      item('query-flow', 'Query Flow', 'Question-to-insight orchestration.'),
      item(
        'dashboard-creation',
        'Dashboard Creation',
        'Turning accepted results into reusable views.',
      ),
      item('sql-validation', 'SQL Validation', 'Review, guardrails and safe execution.'),
      item('error-handling', 'Error Handling', 'Diagnosis, recovery and escalation patterns.'),
    ],
  },
  {
    number: '06',
    title: 'Examples',
    items: [
      {
        ...item(
          'settings-redesign',
          'Settings Redesign',
          'A production page redesigned with DataMind UI Kit spacing, hierarchy and components.',
        ),
        href: '/ui-kit/examples/settings',
      },
      {
        ...item(
          'data-management-redesign',
          'Data Management',
          'A unified workspace for tables, business knowledge and governed metrics.',
        ),
        href: '/ui-kit/examples/data-management',
      },
      {
        ...item(
          'system-activity-redesign',
          'System Activity',
          'A clear operational record of user and system events.',
        ),
        href: '/ui-kit/examples/system-activity',
      },
      {
        ...item(
          'dashboard-redesign',
          'Dashboard Spacing Redesign',
          'The existing AI-generated dashboard structure refined through spacing, typography and visual-density rules.',
        ),
        href: '/ui-kit/examples/dashboard',
      },
      {
        ...item(
          'chatbot-redesign',
          'Chatbot Home Redesign',
          'A focused chatbot home with an independent sidebar and canonical composer.',
        ),
        href: '/ui-kit/examples/chatbot',
      },
    ],
  },
];

export const uxNavigation: DocsGroup[] = [
  {
    number: '01',
    title: 'Foundation',
    items: [
      item(
        'product-overview',
        '01 Product & UX Overview',
        'A governed data-intelligence assistant - not a generic chatbot.',
      ),
      item(
        'personas',
        '02 Personas',
        'Five roles with distinct technical levels, goals and controls.',
      ),
      item(
        'user-goals',
        '03 User Goals & Jobs',
        'Jobs-to-be-done across business, data and administration roles.',
      ),
      item(
        'information-architecture',
        '04 Information Architecture',
        'Product areas, ownership and optional capability boundaries.',
      ),
      item(
        'navigation-architecture',
        '05 Navigation Architecture',
        'Primary, secondary, contextual and role-aware navigation.',
      ),
    ],
  },
  {
    number: '02',
    title: 'Core Interaction',
    items: [
      item(
        'core-flows',
        '06 Core User Flows',
        'Query, clarification, correction, Metabase, dashboard and Direct DB flows.',
      ),
      item(
        'natural-language',
        '07 Natural Language Query UX',
        'Persian, English and mixed-language analytical requests.',
      ),
      item(
        'ai-interaction',
        '08 AI Interaction Model',
        'User-facing AI states with progressive disclosure.',
      ),
      item(
        'clarification',
        '09 Clarification & Ambiguity',
        'Ask targeted questions instead of silently guessing.',
      ),
      item(
        'sql-generation',
        '10 SQL Generation & Validation',
        'Reviewable, read-only and validated SQL behavior.',
      ),
    ],
  },
  {
    number: '03',
    title: 'Data Outcomes',
    items: [
      item(
        'metabase',
        '11 Metabase Interaction UX',
        'Connector actions, confirmation, permissions and result links.',
      ),
      item(
        'dashboard-creation',
        '12 Dashboard Creation UX',
        'Proposal, review, approval and creation states.',
      ),
      item(
        'direct-database',
        '13 Direct Database Insight UX',
        'Optional, policy-bound direct read-only analysis.',
      ),
      item(
        'insight-visualization',
        '14 Insight & Visualization UX',
        'Separate computed facts from AI interpretation.',
      ),
      item(
        'provenance',
        '15 Provenance & Trust UX',
        'Sources, definitions, SQL, validation and timestamps.',
      ),
      item(
        'feedback',
        '16 Feedback & Correction UX',
        'Actionable correction without exposing internal learning mechanics.',
      ),
    ],
  },
  {
    number: '04',
    title: 'Safety & System',
    items: [
      item(
        'system-states',
        '17 States & System Behavior',
        'Assistant, query, dashboard and Direct DB state models.',
      ),
      item('error-handling', '18 Error Handling', 'Human-readable failures with recovery actions.'),
      item(
        'permissions',
        '19 Permissions & Security UX',
        'Read-only access, PII, policies and approval visibility.',
      ),
      item(
        'audit',
        '20 Audit & Governance UX',
        'Traceable prompts, SQL, validation, execution and user actions.',
      ),
    ],
  },
  {
    number: '05',
    title: 'Experience Quality',
    items: [
      item(
        'localization',
        '21 Localization & RTL',
        'Persian-first layouts with safe mixed technical content.',
      ),
      item('responsive', '22 Responsive Behavior', 'Desktop, tablet and mobile adaptation rules.'),
      item(
        'ux-principles',
        '23 UX Principles',
        'Twelve durable principles for trusted analytical assistance.',
      ),
    ],
  },
];
