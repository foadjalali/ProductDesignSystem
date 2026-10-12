import DocsShell from '@/components/design/DocsShell';
import SettingsExample from '@/components/design/SettingsExample';
import { uiKitNavigation } from '@/content/design-docs';

export default function SettingsExamplePage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <SettingsExample />
    </DocsShell>
  );
}
