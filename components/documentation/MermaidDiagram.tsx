'use client';

import { useEffect, useId, useState } from 'react';
import { LoaderCircle } from 'lucide-react';

type MermaidDiagramProps = {
  title: string;
  type: 'sequence' | 'flowchart' | 'journey' | 'state';
  code: string;
  caption?: string;
};

export default function MermaidDiagram({ title, type, code, caption }: MermaidDiagramProps) {
  const reactId = useId();
  const [svg, setSvg] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const sync = () =>
      setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let temporaryId = '';
    const render = async () => {
      setFailed(false);
      setSvg('');
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          suppressErrorRendering: true,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: 'Inter, Arial, sans-serif',
          themeVariables:
            theme === 'dark'
              ? {
                  background: '#0f1724',
                  primaryColor: '#172554',
                  primaryTextColor: '#e8eef8',
                  primaryBorderColor: '#365BE9',
                  lineColor: '#7893ff',
                  secondaryColor: '#111f33',
                  tertiaryColor: '#172033',
                  textColor: '#dbe5f2',
                  mainBkg: '#111f33',
                  actorBkg: '#172554',
                  actorBorder: '#365BE9',
                  actorTextColor: '#e8eef8',
                  signalColor: '#7893ff',
                  signalTextColor: '#dbe5f2',
                  labelBoxBkgColor: '#111f33',
                  labelBoxBorderColor: '#365BE9',
                  labelTextColor: '#e8eef8',
                  noteBkgColor: '#172033',
                  noteBorderColor: '#5268c9',
                  noteTextColor: '#dbe5f2',
                  activationBkgColor: '#263d83',
                  activationBorderColor: '#7893ff',
                  sequenceNumberColor: '#ffffff',
                  fontSize: '14px',
                }
              : {
                  background: '#ffffff',
                  primaryColor: '#edf1ff',
                  primaryTextColor: '#111827',
                  primaryBorderColor: '#365BE9',
                  lineColor: '#365BE9',
                  secondaryColor: '#f8fafc',
                  tertiaryColor: '#ffffff',
                  textColor: '#1f2937',
                  mainBkg: '#ffffff',
                  actorBkg: '#edf1ff',
                  actorBorder: '#365BE9',
                  actorTextColor: '#111827',
                  signalColor: '#365BE9',
                  signalTextColor: '#1f2937',
                  labelBoxBkgColor: '#ffffff',
                  labelBoxBorderColor: '#365BE9',
                  labelTextColor: '#111827',
                  noteBkgColor: '#f8fafc',
                  noteBorderColor: '#7893ff',
                  noteTextColor: '#1f2937',
                  activationBkgColor: '#dce4ff',
                  activationBorderColor: '#365BE9',
                  sequenceNumberColor: '#ffffff',
                  fontSize: '14px',
                },
          flowchart: { htmlLabels: true, curve: 'basis', useMaxWidth: false },
          sequence: {
            useMaxWidth: true,
            wrap: true,
            diagramMarginX: 8,
            diagramMarginY: 14,
            actorMargin: 24,
            width: 112,
            height: 44,
            boxMargin: 6,
            messageMargin: 24,
          },
          journey: { useMaxWidth: false },
          state: { useMaxWidth: false },
        });
        const id = `mermaid-${reactId.replace(/[^a-zA-Z0-9]/g, '')}-${theme}`;
        temporaryId = `d${id}`;
        const result = await mermaid.render(id, code.trim());
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (temporaryId) document.getElementById(temporaryId)?.remove();
      }
    };
    render();
    return () => {
      cancelled = true;
    };
  }, [code, reactId, theme]);

  return (
    <figure className={`mermaid-doc mermaid-${type}`}>
      <header>
        <span>{type}</span>
        <h3>{title}</h3>
      </header>
      <div className="mermaid-scroll">
        {svg ? (
          <div className="mermaid-svg" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : failed ? (
          <div className="mermaid-error">Diagram could not be rendered.</div>
        ) : (
          <div className="mermaid-loading">
            <LoaderCircle />
            Rendering diagram…
          </div>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
