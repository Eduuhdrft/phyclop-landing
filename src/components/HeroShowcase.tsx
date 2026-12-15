"use client";

import { useState } from "react";
import { ArrowRight, Bike, Car, CheckCircle2, MessageCircle, Truck } from "lucide-react";

const ERP_URL = "https://phy.phyclop.com.br";

type SegmentKey = "moto" | "carro" | "caminhao";

interface SegmentSample {
  key: SegmentKey;
  label: string;
  badge: string;
  plate: string;
  osNumber: string;
  vehicle: string;
  status: string;
  items: Array<{ name: string; price: string }>;
  total: string;
  icon: typeof Bike;
}

const SAMPLES: SegmentSample[] = [
  {
    key: "moto",
    label: "Motos",
    badge: "Duas Rodas & Motopeças",
    plate: "BRA2E19",
    osNumber: "OS #1042",
    vehicle: "Honda CB 500F",
    status: "Aguardando aprovação",
    items: [
      { name: "Revisão completa + regulagem de válvulas", price: "R$ 480,00" },
      { name: "Óleo Motul 5100 + Filtro original", price: "R$ 265,00" },
      { name: "Pastilha dianteira sinterizada", price: "R$ 195,00" },
    ],
    total: "R$ 940,00",
    icon: Bike,
  },
  {
    key: "carro",
    label: "Carros",
    badge: "Auto Center & Mecânica Leve",
    plate: "FGH4J56",
    osNumber: "OS #2084",
    vehicle: "Toyota Corolla 2.0",
    status: "Em execução · Box 02",
    items: [
      { name: "Troca kit correia dentada + tensor", price: "R$ 890,00" },
      { name: "Revisão suspensão + alinhamento 3D", price: "R$ 540,00" },
      { name: "Óleo sintético 0W20 + jogo de filtros", price: "R$ 460,00" },
    ],
    total: "R$ 1.890,00",
    icon: Car,
  },
  {
    key: "caminhao",
    label: "Caminhões",
    badge: "Linha Pesada & Frotas",
    plate: "KLM7N89",
    osNumber: "OS #3115",
    vehicle: "Volvo FH 540",
    status: "Aprovada · Valeta 01",
    items: [
      { name: "Revisão sistema de freio a ar + cuíca", price: "R$ 1.980,00" },
      { name: "Jogo filtros diesel Racor + óleo 15W40", price: "R$ 1.490,00" },
      { name: "Diagnóstico eletrônico scanner módulo", price: "R$ 1.180,00" },
    ],
    total: "R$ 4.650,00",
    icon: Truck,
  },
];

export function HeroShowcase() {
  const [segment, setSegment] = useState<SegmentKey>("carro");
  const sample = SAMPLES.find((s) => s.key === segment) ?? SAMPLES[0];

  const whatsappUrl =
    "https://wa.me/5511982391515?text=" +
    encodeURIComponent(
      `Olá Eduardo! Quero adquirir o PhyPass ERP para a minha oficina (${sample.label}).`,
    );

  return (
    <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded border border-[#FF6B35]/40 bg-[#FF6B35]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF8559]">
            Motos · Carros · Caminhões
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-400">
            FIPE oficial integrada aos 3 modais
          </span>
        </div>

        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
          Controle a oficina inteira pela{" "}
          <span className="text-[#FF6B35]">placa do veículo</span> — do balcão ao pátio.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          ERP completo para oficinas de motos, carros, auto centers e linha pesada: Ordens de
          Serviço em Kanban, tabela FIPE oficial, aprovação no WhatsApp sem senha, leitor de
          peças, PDV e financeiro no verde.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#tour"
            className="animate-cta-pulse inline-flex items-center justify-center gap-2.5 rounded-md bg-[#FF6B35] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#FF8559]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-950 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-slate-950" />
            </span>
            Ver telas reais do sistema
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-[#13161B]/90 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#FF6B35]"
          >
            <MessageCircle className="h-4 w-4 text-[#FF6B35]" />
            Falar no WhatsApp · (11) 98239-1515
          </a>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-teal-400" />
            Atende Motos, Carros e Caminhões
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-teal-400" />
            Perfis para Dono, Chefe, Atendente e Mecânico
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-teal-400" />
            PC, Tablet e Celular (PWA)
          </span>
        </div>
      </div>

      {/* Cartão-amostra interativo por segmento */}
      <div className="lg:col-span-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Simule o segmento da oficina:
          </span>
          <div
            className="inline-flex rounded-lg border border-slate-800 bg-[#13161B] p-1"
            role="tablist"
            aria-label="Segmento de veículo no cartão de exemplo"
          >
            {SAMPLES.map((s) => {
              const Icon = s.icon;
              const active = s.key === segment;
              return (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSegment(s.key)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[#FF6B35] text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={sample.key}
          className="animate-tab-in rounded-xl border border-slate-800 bg-[#13161B]/95 p-5 shadow-2xl backdrop-blur"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex flex-col overflow-hidden rounded border border-slate-700 bg-white leading-none">
                <span className="flex h-[6px] items-center justify-center bg-blue-700 text-[4.5px] font-bold tracking-widest text-white">
                  BRASIL
                </span>
                <span className="px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-slate-950">
                  {sample.plate}
                </span>
              </span>
              <div>
                <p className="font-mono text-xs font-bold text-[#FF6B35]">{sample.osNumber}</p>
                <p className="text-sm font-bold text-white">{sample.vehicle}</p>
              </div>
            </div>
            <span className="rounded bg-amber-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
              {sample.status}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>{sample.badge}</span>
            <a href={ERP_URL} className="font-mono text-[#FF8559] hover:underline">
              FIPE · {sample.label}
            </a>
          </div>

          <div className="mt-3.5 space-y-2.5 text-sm text-slate-300">
            {sample.items.map((item) => (
              <div key={item.name} className="flex justify-between gap-3">
                <span>{item.name}</span>
                <span className="shrink-0 font-mono font-semibold text-white">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3.5">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                Total da OS
              </span>
              <span className="font-mono text-lg font-bold text-white">{sample.total}</span>
            </div>
            <a
              href="#tour"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white ring-2 ring-emerald-400/50 shadow-[0_0_20px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Ver telas reais →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
