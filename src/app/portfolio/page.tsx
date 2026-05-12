import type { Metadata } from "next";

import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { photos } from "@/data/photos";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Portfólio",
  path: "/portfolio",
  description:
    "Galeria de fotografia urbana, skate, lifestyle, retratos, eventos e mobile photography.",
});

export default function PortfolioPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Portfólio
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-normal sm:text-6xl">
            Cenas reais em imagem grande
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Uma curadoria visual do Instante Eterno, reunindo ensaios, campanhas
            e coberturas com estética urbana, sensível e autoral.
          </p>
        </div>
        <PortfolioGallery photos={photos} />
      </div>
    </section>
  );
}
