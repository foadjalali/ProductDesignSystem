import ChatbotExample from '@/components/design/ChatbotExample';
import DocsShell from '@/components/design/DocsShell';
import { uiKitNavigation } from '@/content/design-docs';

export default function ChatbotExamplePage() {
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <ChatbotExample />
    </DocsShell>
  );
}
