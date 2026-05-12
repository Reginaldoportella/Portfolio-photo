import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contato",
  path: "/contato",
  description: "Entre em contato para ensaios urbanos, eventos, skate, lifestyle e campanhas streetwear."
});

export default function ContatoPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Contato</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-normal sm:text-6xl">Vamos criar a próxima imagem</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Envie detalhes sobre o serviço, data, local e intenção visual. O formulário valida os dados e abre a conversa
            diretamente no WhatsApp.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
