import { ArrowUpRight, BookMarked, BookOpen, Boxes } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="ds-landing">
      <nav>
        <Image className="ds-brand-mark" src="/images/datamind-mark.svg" alt="DataMind" width={34} height={34} priority />
        <span>DataMind Design System</span>
      </nav>
      <section className="ds-hero">
        <p>DESIGN.DORNICATECH.IR</p>
        <h1>
          DataMind
          <br />
          Design System
        </h1>
        <h2>UI/UX &amp; Design System Documentation</h2>
        <div className="ds-company">
          <Image src="/images/dornica-logo.svg" alt="Dornica" width={145} height={50} />
          <span>Dornica Advanced Technology</span>
          <span>توسعه فناوری پیشرفته درنیکا</span>
        </div>
      </section>
      <section className="ds-entry-grid">
        <Link href="/ui-kit">
          <Boxes />
          <small>01 / SYSTEM</small>
          <h3>UI Kit</h3>
          <p>
            Foundations, components, data visualization, AI interfaces and reusable product
            patterns.
          </p>
          <ArrowUpRight className="ds-entry-arrow" />
        </Link>
        <Link href="/ui-ux-document">
          <BookOpen />
          <small>02 / EXPERIENCE</small>
          <h3>UI/UX Document</h3>
          <p>
            Personas, journeys, architecture, AI behavior, states, errors and validation principles.
          </p>
          <ArrowUpRight className="ds-entry-arrow" />
        </Link>
        <Link href="/book">
          <BookMarked />
          <small>03 / PRODUCT</small>
          <h3>Product Book</h3>
          <p>
            Product vision, capabilities, architecture, governance and the DataMind delivery
            roadmap.
          </p>
          <ArrowUpRight className="ds-entry-arrow" />
        </Link>
      </section>
    </main>
  );
}
