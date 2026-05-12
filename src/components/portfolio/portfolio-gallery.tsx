"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Photo, PhotoCategory } from "@/types/photo";

type Filter = PhotoCategory | "Todos";

export function PortfolioGallery({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filters = useMemo<Filter[]>(() => {
    const uniqueCategories = Array.from(new Set(photos.map((photo) => photo.category)));
    return ["Todos", ...uniqueCategories];
  }, [photos]);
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

  useEffect(() => {
    if (selectedPhoto && !visiblePhotos.some((photo) => photo.id === selectedPhoto.id)) {
      setSelectedPhoto(null);
    }
  }, [selectedPhoto, visiblePhotos]);

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => (
          <Button
            key={item}
            type="button"
            variant={filter === item ? "default" : "outline"}
            size="sm"
            className="shrink-0 whitespace-nowrap"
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/5 to-transparent opacity-90" />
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
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="wait">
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
              className="relative flex h-[92vh] w-full max-w-7xl items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-black/95 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75 sm:right-5 sm:top-5"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar visualizacao"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-full w-full bg-black px-4 py-14 sm:px-8 sm:py-8 lg:px-14">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_58%)]" />

                {visiblePhotos.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="absolute left-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75 sm:left-5 sm:h-12 sm:w-12"
                      onClick={showPreviousPhoto}
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>

                    <button
                      type="button"
                      className="absolute right-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75 sm:right-5 sm:h-12 sm:w-12"
                      onClick={showNextPhoto}
                      aria-label="Proxima foto"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                ) : null}

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedPhoto.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={selectedPhoto.image}
                      alt={selectedPhoto.alt}
                      fill
                      className="select-none object-contain"
                      sizes="(min-width: 1280px) 1180px, 100vw"
                      priority
                      draggable={false}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
