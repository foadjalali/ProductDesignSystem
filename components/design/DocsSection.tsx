'use client';

import { Check, CircleCheck, Copy } from 'lucide-react';
import { useState } from 'react';
import type { DocsItem } from '@/content/design-docs';
import UIKitPreview from './UIKitPreview';

const usage: Record<string, string> = {
  'brand-logo': `import { DataMindLogo } from "@/components/ui/datamind-logo"\n\n// Header\n<DataMindLogo size="sm" />\n\n// Sidebar\n<DataMindLogo size="md" />\n\n// Collapsed navigation\n<DataMindLogo compact size="md" />`,
  'message-composer': `import { MessageComposer } from "@/components/ui/message-composer"\n\n<MessageComposer onSubmit={sendMessage} />`,
  breadcrumb: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"\n\n<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href="/">Workspace</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>Dashboard</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>`,
  pagination: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"\n\n<Pagination>\n  <PaginationContent>\n    <PaginationItem><PaginationPrevious disabled={page === 1} /></PaginationItem>\n    <PaginationItem><PaginationLink isActive>3</PaginationLink></PaginationItem>\n    <PaginationItem><PaginationNext disabled={page === pageCount} /></PaginationItem>\n  </PaginationContent>\n</Pagination>`,
  spacing: `<div className="space-y-6 p-6">\n  <header className="space-y-2">...</header>\n  <div className="grid gap-4">...</div>\n</div>`,
  typography: `font-family: Inter, Arial, sans-serif;\n\n[lang="fa"] {\n  font-family: "Vazirmatn", Tahoma, sans-serif;\n  direction: rtl;\n}\n\n/* H1 → H6 */\n/* 36/44 · 30/38 · 24/32 · 20/28 · 16/24 · 14/20 */\n\n/* UI body */\nfont-size: 14px;\nline-height: 22px;\nfont-weight: 400;`,
  charts: `import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"\nimport { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"\n\n<ChartContainer config={chartConfig}>\n  <BarChart data={data}>\n    <CartesianGrid vertical={false} />\n    <XAxis dataKey="month" tickLine={false} axisLine={false} />\n    <ChartTooltip content={<ChartTooltipContent />} />\n    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />\n  </BarChart>\n</ChartContainer>`,
  button: `import { Button } from "@/components/ui/button"\n\n<Button variant="default">Generate</Button>\n<Button variant="outline">Cancel</Button>`,
  badge: `import { Badge } from "@/components/ui/badge"\n\n<Badge>Verified</Badge>\n<Badge variant="secondary">Draft</Badge>\n<Badge variant="destructive">Failed</Badge>`,
  input: `import { Input } from "@/components/ui/input"\n\n<Input type="text" placeholder="Dataset name" />`,
  checkbox: `import { Checkbox } from "@/components/ui/checkbox"\n\n<Checkbox id="archived" />\n<Label htmlFor="archived">Include archived data</Label>`,
  radio: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"\n\n<RadioGroup defaultValue="automatic">\n  <RadioGroupItem value="automatic" />\n  <RadioGroupItem value="manual" />\n</RadioGroup>`,
  switch: `import { Switch } from "@/components/ui/switch"\n\n<Switch aria-label="Enable query validation" />`,
  toast: `import { toast } from "sonner"\n\ntoast.success("Query completed")\ntoast.error("Query failed")`,
  spinner: `import { LoaderCircle } from "lucide-react"\n\n<LoaderCircle className="size-4 animate-spin" role="status" />`,
  'loading-button': `<Button disabled>\n  <LoaderCircle className="size-4 animate-spin" />\n  Generating\n</Button>`,
  skeleton: `import { Skeleton } from "@/components/ui/skeleton"\n\n<Skeleton className="h-4 w-[240px]" />`,
  alert: `<Alert variant="destructive">\n  <CircleAlert />\n  <AlertTitle>Query failed</AlertTitle>\n  <AlertDescription>Review the SQL and retry.</AlertDescription>\n</Alert>`,
  progress: `<Progress value={64} aria-label="Upload progress" />`,
  icons: `import { Search, Database } from "lucide-react"\n\n<Search size={20} strokeWidth={1.75} aria-hidden="true" />`,
};
function usageFor(item: DocsItem) {
  return (
    usage[item.id] ||
    `import { ${item.label.replace(/\s+/g, '')} } from "@/components/ui/${item.id}"\n\n<${item.label.replace(/\s+/g, '')} />`
  );
}

export default function DocsSection({
  item,
  index,
  kind,
}: {
  item: DocsItem;
  index: number;
  kind: 'kit' | 'ux';
}) {
  const [copied, setCopied] = useState<'code' | 'text' | null>(null);
  const copy = async (value: string, target: 'code' | 'text') => {
    await navigator.clipboard.writeText(value);
    setCopied(target);
    setTimeout(() => setCopied(null), 1400);
  };
  const code = usageFor(item);
  return (
    <section className="ds-section" id={item.id}>
      <div className="ds-section-copy">
        <span className="ds-kicker">
          {String(index + 1).padStart(2, '0')} / {kind === 'kit' ? 'SPECIFICATION' : 'UX GUIDELINE'}
        </span>
        <h2>{item.label}</h2>
        <p>{item.description}</p>
        <div className="ds-section-actions">
          <span className="ds-status">
            <CircleCheck size={14} /> Ready to use
          </span>
          <button onClick={() => copy(item.description, 'text')}>
            {copied === 'text' ? <Check /> : <Copy />}
            {copied === 'text' ? 'Copied' : 'Copy text'}
          </button>
        </div>
      </div>
      <div className={`ds-preview ds-preview-${index % 4}`}>
        <div className="ds-preview-bar">
          <span>Preview</span>
          <code>DataMind UI</code>
        </div>
        {kind === 'kit' ? (
          <UIKitPreview id={item.id} label={item.label} />
        ) : (
          <>
            <div className="ds-flow-node">User intent</div>
            <span className="ds-flow-line" />
            <div className="ds-flow-node accent">DataMind</div>
            <span className="ds-flow-line" />
            <div className="ds-flow-node">Trusted result</div>
          </>
        )}
      </div>
      {kind === 'kit' && (
        <button
          className="ds-code-block"
          onClick={() => copy(code, 'code')}
          title="Copy reference implementation"
        >
          <span>
            <code>Reference implementation</code>
            {copied === 'code' ? (
              <>
                <Check />
                Copied
              </>
            ) : (
              <>
                <Copy />
                Copy code
              </>
            )}
          </span>
          <pre>
            <code>{code}</code>
          </pre>
        </button>
      )}
    </section>
  );
}
