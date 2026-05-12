import type { Metadata } from "next";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sobre",
  path: "/sobre",
  description:
    "Conheça Reginaldo Portella, fotógrafo por trás do Instante Eterno.",
});

export default function SobrePage() {
  return (
    <section className="section-padding">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
          <Image
            src="/sobre-fotografo.jpg"
            alt="Fotógrafo urbano segurando uma câmera"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        </div>
        <div>
          <Badge>Sobre o fotógrafo</Badge>
          <h1 className="mt-5 text-4xl font-black uppercase tracking-normal sm:text-6xl">
            Reginaldo Portella
          </h1>
          <p className="mt-6 text-xl leading-9 text-zinc-200">
            O Instante Eterno conecta fotografia, cultura urbana e presença
            visual para marcas streetwear, artistas, skatistas, eventos
            independentes e pessoas que buscam imagens com identidade.
          </p>
          <p className="mt-6 leading-8 text-muted-foreground">
            O portfólio nasce para transformar esse olhar em presença
            profissional: uma ponte entre o fotógrafo, marcas streetwear,
            skatistas, artistas, eventos independentes e pessoas que buscam
            imagens com identidade.
          </p>
        </div>
      </div>
    </section>
  );
}
