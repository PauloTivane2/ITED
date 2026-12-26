import React from 'react';
import { Helmet } from 'react-helmet-async';

export const StructuredData: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Church",
    "name": "ITED — Igreja Internacional Tenda do Encontro com Deus",
    "alternateName": "ITED Church",
    "description": "Igreja Cristã focada na transformação espiritual e comunhão através da palavra de Deus.",
    "url": "https://ited-three.vercel.app",
    "logo": "https://ited-three.vercel.app/ited.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Matacuane",
      "addressLocality": "Beira",
      "addressRegion": "Sofala",
      "addressCountry": "MZ"
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

