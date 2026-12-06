import { ArrowUpRight, Boxes } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="ds-landing">
      <nav>
        <Image className="ds-brand-mark" src="/images/product-mark.svg" alt="Design System" width={34} height={34} priority />
        <span>Product Design System</span>
      </nav>
      <section className="ds-hero">
        <p>DESIGN.DORNICATECH.IR</p>
        <h1>
          Product UI
          <br />
          Design System
        </h1>
        <h2>Design System Documentation</h2>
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
      </section>
    </main>
  );
}
