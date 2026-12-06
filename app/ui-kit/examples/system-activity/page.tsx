import DocsShell from '@/components/design/DocsShell';
import GenericExample from '@/components/design/GenericExample';
import { uiKitNavigation } from '@/content/design-docs';

export default function SystemActivityPage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <GenericExample kind="single" />
    </DocsShell>
  );
}
