"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <Image
        src="/hero-home.jpg"
        alt="Paisagem ao entardecer com montanhas, lago e casas"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/72 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />

      <div className="container-shell relative flex min-h-[calc(100vh-4rem)] items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl py-20"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-primary">
            {siteConfig.photographer}
          </p>
          <h1 className="text-5xl font-black uppercase leading-none tracking-normal text-white sm:text-7xl lg:text-8xl">
            {siteConfig.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-zinc-200 sm:text-2xl">
            Fotografia urbana, skate e lifestyle.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/portfolio">
                Ver portfólio
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contato">
                <MessageCircle className="h-5 w-5" />
                Solicitar orçamento
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
