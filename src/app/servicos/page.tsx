import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Serviços",
  path: "/servicos",
  description: "Ensaios urbanos, fotografia de skate, campanhas streetwear, eventos alternativos e social media."
});

export default function ServicosPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Serviços</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-normal sm:text-6xl">Fotografia para rua, marca e cena</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Pacotes flexíveis para ensaios, campanhas, coberturas e conteúdo recorrente.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="bg-card/80">
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 text-sm text-muted-foreground">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-border bg-secondary/40 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Precisa de um formato específico?</h2>
            <p className="mt-2 text-muted-foreground">Monte um briefing e peça um orçamento personalizado.</p>
          </div>
          <Button asChild className="mt-5 sm:mt-0">
            <Link href="/contato">
              Solicitar orçamento
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
