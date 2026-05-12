"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Instagram, Mail, MessageCircle, Send } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/data/services";
import { createWhatsAppUrl, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  whatsapp: z.string().min(10, "Informe um WhatsApp válido."),
  email: z.string().email("Informe um e-mail válido."),
  serviceType: z.string().min(1, "Escolha um tipo de serviço."),
  message: z.string().min(10, "Conte um pouco sobre o projeto.")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      email: "",
      serviceType: "",
      message: ""
    }
  });

  function onSubmit(data: ContactFormValues) {
    const whatsappUrl = createWhatsAppUrl(
      `Olá, ${siteConfig.photographer}! Meu nome é ${data.name}. Tenho interesse em ${data.serviceType}. WhatsApp: ${data.whatsapp}. E-mail: ${data.email}. Mensagem: ${data.message}`
    );

    window.open(whatsappUrl, "_blank", "noreferrer");
    reset();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
      <Card className="bg-card/80">
        <CardHeader>
          <CardTitle>Solicite um orçamento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
            <Field label="Nome" error={errors.name?.message}>
              <Input placeholder="Seu nome" {...register("name")} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="WhatsApp" error={errors.whatsapp?.message}>
                <Input placeholder="(00) 00000-0000" {...register("whatsapp")} />
              </Field>
              <Field label="E-mail" error={errors.email?.message}>
                <Input type="email" placeholder="voce@email.com" {...register("email")} />
              </Field>
            </div>
            <Field label="Tipo de serviço" error={errors.serviceType?.message}>
              <select
                className={cn(
                  "h-11 w-full rounded-md border border-input bg-secondary px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
                {...register("serviceType")}
              >
                <option value="">Selecione</option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Mensagem" error={errors.message?.message}>
              <Textarea placeholder="Conte a ideia, data, local e referências do projeto." {...register("message")} />
            </Field>
            <Button type="submit" size="lg">
              <Send className="h-5 w-5" />
              Enviar pelo WhatsApp
            </Button>
            {isSubmitSuccessful ? (
              <p className="text-sm text-muted-foreground">Formulário validado. A conversa foi aberta no WhatsApp.</p>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="bg-card/80">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold">Contato direto</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Para datas, campanhas, ensaios e coberturas, envie uma mensagem com o máximo de contexto possível.
            </p>
            <div className="mt-6 grid gap-3">
              <Button asChild>
                <Link href={createWhatsAppUrl()} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Chamar no WhatsApp
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={siteConfig.contact.instagramUrl} target="_blank" rel="noreferrer">
                  <Instagram className="h-5 w-5" />
                  Instagram
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={`mailto:${siteConfig.contact.email}`}>
                  <Mail className="h-5 w-5" />
                  {siteConfig.contact.email}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {children}
      {error ? <span className="text-sm text-primary">{error}</span> : null}
    </label>
  );
}
