import DashboardExample from '@/components/design/DashboardExample';
import DocsShell from '@/components/design/DocsShell';
import { uiKitNavigation } from '@/content/design-docs';

export default function DashboardExamplePage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <DashboardExample />
    </DocsShell>
  );
}
