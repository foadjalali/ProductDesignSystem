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
