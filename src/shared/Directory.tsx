import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { SEO } from '@/shared/ui/SEO/SEO';

export function Directory({ title, path, description, children }: {
  title: string; path: string; description: string; children: ReactNode;
}) {
  return (
    <PageLayout>
      <SEO title={title} description={description} canonical={path} />
      <section className="chapter directory">
        <div className="wrap">
          <header className="ited-title">
            <Link className="rubric" to="/">Início</Link>
            <h1>{title}</h1>
          </header>
          {children}
        </div>
      </section>
    </PageLayout>
  );
}
