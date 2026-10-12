import DocsShell from '@/components/design/DocsShell';
import SystemActivityExample from '@/components/design/SystemActivityExample';
import { uiKitNavigation } from '@/content/design-docs';

export default function SystemActivityPage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <SystemActivityExample />
    </DocsShell>
  );
}
