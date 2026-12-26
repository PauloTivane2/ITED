import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';
import { PageLayout } from '../../layouts/PageLayout';
import { SEO } from '@/shared/ui/SEO/SEO';

export function ErrorPage() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  const title = missing ? 'Página não encontrada' : 'Não foi possível abrir a página';
  return (
    <PageLayout>
      <SEO title={title} description={title} />
      <section className="chapter">
        <div className="wrap">
          <div className="ited-title">
            <span className="rubric">{missing ? 'Erro 404' : 'ITED'}</span>
            <h1>{title}</h1>
          </div>
          <div className="actions">
            <Link to="/">Voltar ao início</Link>
            {!missing && <a href={window.location.href}>Tentar novamente</a>}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default ErrorPage;
