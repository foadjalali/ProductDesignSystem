import { Check, Code2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function SQLPreview({
  sql,
  title = 'Generated SQL',
  status = 'Validated',
  copyLabel = 'Copy SQL',
  runLabel = 'Run query',
  helper,
  className,
  onRun,
}: {
  sql: string;
  title?: string;
  status?: string;
  copyLabel?: string;
  runLabel?: string;
  helper?: string;
  className?: string;
  onRun?: () => void;
}) {
  return (
    <section className={cn('ui-sql-preview', className)}>
      <header>
        <span>
          <Code2 />
          {title}
        </span>
        <Badge>
          <Check />
          {status}
        </Badge>
      </header>
      <pre>
        <code>{sql}</code>
      </pre>
      {helper && <p className="ui-sql-helper">{helper}</p>}
      <footer>
        <Button variant="outline">{copyLabel}</Button>
        <Button onClick={onRun}>{runLabel}</Button>
      </footer>
    </section>
  );
}
