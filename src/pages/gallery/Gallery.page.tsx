import { PageLayout } from '../../layouts/PageLayout';
import { SEO } from '@/shared/ui/SEO/SEO';
import { GallerySection } from '../../widgets/GallerySection';

export function GalleryPage() {
  return (
    <PageLayout>
      <SEO title="Galeria" description="Fotografias e vídeos dos cultos e encontros da ITED na Beira." canonical="/galeria" />
      <GallerySection full />
    </PageLayout>
  );
}

export default GalleryPage;
