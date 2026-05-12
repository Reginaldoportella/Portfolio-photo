"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/categories";
import type { Photo, PhotoCategory } from "@/types/photo";
import { cn } from "@/lib/utils";

type Filter = PhotoCategory | "Todos";

export function PortfolioGallery({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filters = useMemo<Filter[]>(() => ["Todos", ...categories], []);
  const visiblePhotos = filter === "Todos" ? photos : photos.filter((photo) => photo.category === filter);
  const selectedIndex = selectedPhoto ? visiblePhotos.findIndex((photo) => photo.id === selectedPhoto.id) : -1;

  const showPreviousPhoto = useCallback(() => {
    if (selectedIndex < 0) return;
    const previousIndex = selectedIndex === 0 ? visiblePhotos.length - 1 : selectedIndex - 1;
    setSelectedPhoto(visiblePhotos[previousIndex]);
  }, [selectedIndex, visiblePhotos]);

  const showNextPhoto = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIndex = selectedIndex === visiblePhotos.length - 1 ? 0 : selectedIndex + 1;
    setSelectedPhoto(visiblePhotos[nextIndex]);
  }, [selectedIndex, visiblePhotos]);

  useEffect(() => {
    if (!selectedPhoto) {
      document.body.style.overflow = "";
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }

      if (event.key === "ArrowLeft") {
        showPreviousPhoto();
      }

      if (event.key === "ArrowRight") {
        showNextPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto, showNextPhoto, showPreviousPhoto]);

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => (
          <Button
            key={item}
            type="button"
            variant={filter === item ? "default" : "outline"}
            size="sm"
            className="shrink-0"
            onClick={() => setFilter(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visiblePhotos.map((photo) => (
            <motion.button
              layout
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="group overflow-hidden rounded-lg border border-border bg-card text-left"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge>{photo.category}</Badge>
                  <h3 className="mt-3 text-2xl font-bold text-white">{photo.title}</h3>
                  {photo.location ? (
                    <p className="mt-2 inline-flex items-center gap-1 text-sm text-zinc-300">
                      <MapPin className="h-4 w-4" />
                      {photo.location}
                    </p>
                  ) : null}
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative flex max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-lg border border-border bg-card"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar visualizacao"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex min-h-[58vh] items-center justify-center bg-black px-4 py-6 sm:px-6 lg:min-h-[78vh]">
                {visiblePhotos.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="absolute left-3 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                      onClick={showPreviousPhoto}
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>

                    <button
                      type="button"
                      className="absolute right-3 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                      onClick={showNextPhoto}
                      aria-label="Proxima foto"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                ) : null}

                <Image
                  src={selectedPhoto.image}
                  alt={selectedPhoto.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>

              <div className="border-t border-border bg-card/95 p-6">
                <div className="max-w-3xl">
                  <Badge>{selectedPhoto.category}</Badge>
                  <h2 className="mt-4 text-3xl font-black uppercase tracking-normal">{selectedPhoto.title}</h2>
                  {selectedPhoto.location ? (
                    <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {selectedPhoto.location}
                    </p>
                  ) : null}
                  {selectedPhoto.description ? (
                    <p className="mt-5 leading-7 text-muted-foreground">{selectedPhoto.description}</p>
                  ) : null}
                  <p className="mt-4 text-sm text-muted-foreground">
                    Visualizacao completa em alta area util para analisar enquadramento, foco e detalhes da foto.
                  </p>
                  {visiblePhotos.length > 1 ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      Use as setas laterais ou as teclas esquerda e direita para navegar.
                    </p>
                  ) : null}
                </div>

                <Button type="button" variant="outline" className={cn("mt-6 w-full sm:w-auto")} onClick={() => setSelectedPhoto(null)}>
                  Fechar
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
