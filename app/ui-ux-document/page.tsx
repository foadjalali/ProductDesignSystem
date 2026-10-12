import DocsShell from '@/components/design/DocsShell';
import { uxNavigation } from '@/content/design-docs';
import UXDocument from '@/components/ux/UXDocument';

export default function UIUXPage() {
  return (
    <DocsShell groups={uxNavigation} section="ui-ux-document">
      <UXDocument />
    </DocsShell>
  );
}
