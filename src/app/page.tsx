import Link from "next/link";
import { ArrowRight, Camera, MapPin, Zap } from "lucide-react";

import { FeaturedWork } from "@/components/home/featured-work";
import { HeroSection } from "@/components/home/hero-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    title: "Olhar de rua",
    description: "Composições criadas a partir de luz real, arquitetura urbana e movimento espontâneo.",
    icon: MapPin
  },
  {
    title: "Ação e presença",
    description: "Registro de skate, lifestyle e retratos com energia, textura e narrativa visual.",
    icon: Zap
  },
  {
    title: "Entrega profissional",
    description: "Arquivos editados, formatos para redes e direção visual alinhada ao projeto.",
    icon: Camera
  }
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="section-padding border-y border-border bg-secondary/40">
        <div className="container-shell grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="bg-card/70">
                <CardContent className="p-6">
                  <Icon className="h-7 w-7 text-primary" />
                  <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                  <p className="mt-3 leading-7 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      <FeaturedWork />
      <section className="section-padding bg-secondary/30">
        <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Projetos e orçamentos</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black uppercase tracking-normal sm:text-5xl">
              Ensaio, campanha ou cobertura com linguagem urbana.
            </h2>
          </div>
          <Button asChild size="lg">
            <Link href="/contato">
              Falar com Reginaldo
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
