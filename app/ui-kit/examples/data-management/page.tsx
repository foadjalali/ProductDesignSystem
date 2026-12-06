import DocsShell from '@/components/design/DocsShell';
import GenericExample from '@/components/design/GenericExample';
import { uiKitNavigation } from '@/content/design-docs';

export default function DataManagementExamplePage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <GenericExample kind="list" />
    </DocsShell>
  );
}
