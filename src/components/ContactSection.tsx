"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { SprocketPair } from "./WorkshopMotion";

const PHONE_DISPLAY = "(11) 98239-1515";
const PHONE_RAW = "11982391515";
const EMAIL = "eduardo.mlj@hotmail.com";
const WHATSAPP_URL =
  "https://wa.me/5511982391515?text=" +
  encodeURIComponent("Olá Eduardo! Quero adquirir o PhyPass ERP para a minha oficina de motos.");
const ERP_URL = "https://phy.phyclop.com.br";

export function ContactSection() {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  function copy(kind: "phone" | "email", value: string) {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(kind);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  return (
    <section id="contato" className="border-t border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <Calendar />

        <div className="relative overflow-hidden grid gap-8 rounded-2xl border border-slate-800 bg-[#0C0E11] p-6 text-slate-100 sm:p-10 lg:grid-cols-12">
          <div className="pointer-events-none absolute -top-10 -right-8 opacity-10 text-slate-400 sm:-top-6 sm:right-8 sm:opacity-15">
            <SprocketPair size={140} />
          </div>

          <div className="relative z-10 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded border border-[#FF6B35]/40 bg-[#FF6B35]/10 px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF8559]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Entre em contato · Adquira seu ERP
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pronto para organizar sua oficina sem papel e sem planilha?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Não deixamos cadastro solto nem conta abandonada. Nós mesmos liberamos o acesso exclusivo
              da sua oficina com seu nome, logo e suporte direto na implantação.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { n: "01", t: "Chame no WhatsApp", d: "Tire dúvidas e veja uma demonstração rápida ao vivo." },
                { n: "02", t: "Ativação sob medida", d: "Configuramos sua oficina com logo, equipe e perfis." },
                { n: "03", t: "Comece no mesmo dia", d: "Acesse do PC do balcão, tablet ou celular da bancada." },
              ].map((step) => (
                <div key={step.n} className="rounded-lg border border-slate-800 bg-[#13161B] p-3.5">
                  <span className="font-mono text-xs font-bold text-[#FF6B35]">{step.n}</span>
                  <p className="mt-1 text-sm font-semibold text-white">{step.t}</p>
                  <p className="mt-1 text-xs text-slate-400">{step.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span>• Sem taxa de instalação oculta</span>
              <span>• Dados isolados por oficina</span>
              <span>• Suporte humano direto</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#13161B] p-6 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-white">Fale diretamente com o responsável</h3>
              <p className="mt-1 text-xs text-slate-400">
                Atendimento comercial e suporte de implantação — Eduardo.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF6B35] px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#FF8559]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chamar no WhatsApp · {PHONE_DISPLAY}
                </a>

                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("Quero adquirir o PhyPass ERP para minha oficina")}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0C0E11] px-4 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
                >
                  <Mail className="h-4 w-4 text-[#FF8559]" />
                  {EMAIL}
                </a>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => copy("phone", PHONE_RAW)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-800 bg-[#0C0E11] px-3 py-2 text-xs text-slate-300 transition hover:border-slate-600"
                >
                  {copied === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-400" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copiar número
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => copy("email", EMAIL)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-800 bg-[#0C0E11] px-3 py-2 text-xs text-slate-300 transition hover:border-slate-600"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-400" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copiar e-mail
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">
              <a
                href={ERP_URL}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Já tem acesso? Entrar no sistema PhyPass
                <ArrowRight className="h-3.5 w-3.5 text-[#FF6B35]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
