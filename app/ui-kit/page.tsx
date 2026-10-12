import DocsSection from '@/components/design/DocsSection';
import DocsShell from '@/components/design/DocsShell';
import { uiKitNavigation } from '@/content/design-docs';

export default function UIKitPage() {
  const allItems = uiKitNavigation.flatMap((group) => group.items);
  const items = allItems.filter((item) => !item.href);
  return (
    <DocsShell groups={uiKitNavigation} section="ui-kit">
      <header className="ds-doc-intro">
        <span>DATAMIND DESIGN SYSTEM / 01</span>
        <h1>UI Kit</h1>
        <p>
          A shared visual language for building consistent, trustworthy and scalable DataMind
          experiences.
        </p>
        <aside className="ds-reference-note">
          <strong>Reference only - do not import from this documentation project.</strong>
          <p>
            The examples are implementation guides for the product frontend. Paths such as{' '}
            <code>@/components/ui/...</code> refer to components created inside the consuming
            product project, not files provided by this documentation.
          </p>
        </aside>
        <div>
          <b>{uiKitNavigation.length}</b> categories <b>{items.length}</b> specifications
        </div>
      </header>
      {items.map((item, index) => (
        <DocsSection item={item} index={index} kind="kit" key={item.id} />
      ))}
    </DocsShell>
  );
}
