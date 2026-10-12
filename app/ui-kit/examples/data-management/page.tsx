import DocsShell from '@/components/design/DocsShell';
import DataManagementExample from '@/components/design/DataManagementExample';
import { uiKitNavigation } from '@/content/design-docs';

export default function DataManagementExamplePage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <DataManagementExample />
    </DocsShell>
  );
}
