import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { photos } from "@/data/photos";

export function FeaturedWork() {
  const featured = photos.slice(0, 3);

  return (
    <section className="section-padding bg-background">
      <div className="container-shell">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Portfólio</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-normal sm:text-5xl">Rua, movimento e presença</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/portfolio">
              Ver galeria
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((photo) => (
            <Link key={photo.id} href="/portfolio" className="group block overflow-hidden rounded-lg border border-border bg-card">
              <div className="relative aspect-[4/5]">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge>{photo.category}</Badge>
                  <h3 className="mt-3 text-2xl font-bold text-white">{photo.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
