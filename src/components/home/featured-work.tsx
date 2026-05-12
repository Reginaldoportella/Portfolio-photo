import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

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
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 p-4 sm:p-5">
                  <span className="inline-flex w-fit items-center text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/92">
                    {photo.category}
                  </span>
                  {photo.location ? (
                    <p className="flex items-center gap-1.5 text-xs leading-5 text-zinc-200/92 sm:text-sm">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="line-clamp-2">{photo.location}</span>
                    </p>
                  ) : null}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
