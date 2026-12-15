"use client";

import { useEffect, useState } from "react";
import {
  Barcode,
  Car,
  CheckCircle2,
  Expand,
  Gauge,
  Kanban,
  MessageSquareCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

type ModuleId = "painel" | "kanban" | "clientes" | "orcamento" | "estoque" | "financeiro" | "veiculos";

interface ModuleTab {
  id: ModuleId;
  badge: string;
  label: string;
  routeLabel: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
  icon: typeof Gauge;
}

const MODULES: ModuleTab[] = [
  {
    id: "painel",
    badge: "01 · Visão ao vivo",
    label: "Painel do Pátio",
    routeLabel: "phy.phyclop.com.br/painel",
    title: "Saiba quantos veículos estão no pátio agora e quanto já entrou no mês",
    summary:
      "Layout Bento com menu recolhível IconBar à esquerda, conta-giros de faturamento do mês, anel de conclusão e as 8 etapas do pátio em barras LED clicáveis.",
    points: [
      "Mostrador de faturamento mensal visível só para dono/gerente",
      "Menu lateral em pílulas IconBar que expandem ao passar o mouse",
      "Barras LED clicáveis, cards com fotos dos veículos e alertas de estoque",
    ],
    image: "/screens/painel.webp",
    imageAlt: "Tela real do Painel inicial atualizado do PhyPass ERP",
    icon: Gauge,
  },
  {
    id: "kanban",
    badge: "02 · Fluxo do pátio",
    label: "Quadro Kanban",
    routeLabel: "phy.phyclop.com.br/ordens",
    title: "Arraste cada OS com foto pelas etapas sem perder o controle no balcão",
    summary:
      "Alterne entre Lista e Quadro Kanban com 1 clique. Cada cartão traz a foto real do veículo, número da OS, placa no padrão Mercosul, mecânico responsável e valor total.",
    points: [
      "Miniatura do veículo direto no cartão para identificação visual rápida no box",
      "Destaque automático das etapas permitidas ao arrastar o cartão",
      "Atualização em tempo real: moveu no balcão, atualiza na TV da oficina",
    ],
    image: "/screens/kanban.webp",
    imageAlt: "Tela real do Quadro Kanban de Ordens de Serviço no PhyPass ERP",
    icon: Kanban,
  },
  {
    id: "clientes",
    badge: "03 · Clientes & Garagem",
    label: "Clientes & Veículos",
    routeLabel: "phy.phyclop.com.br/clientes",
    title: "Veja na hora quais veículos pertencem a cada cliente com placa e foto",
    summary:
      "Na lista de clientes e na ficha individual, cada proprietário exibe os chips de todos os seus veículos (motos, carros ou frota) com miniatura, modelo e placa Mercosul clicável.",
    points: [
      "Coluna direta com foto e placa de todos os veículos do cliente na listagem",
      "Busca inteligente por nome, CPF/CNPJ, telefone, placa ou modelo",
      "Cadastro rápido de novo veículo já vinculado ao cliente na ficha",
    ],
    image: "/screens/clientes.webp",
    imageAlt: "Tela real da listagem de Clientes com os veículos de cada proprietário no PhyPass ERP",
    icon: Users,
  },
  {
    id: "orcamento",
    badge: "04 · Aprovação rápida",
    label: "OS e Orçamento",
    routeLabel: "phy.phyclop.com.br/ordens/detalhe",
    title: "Monte a OS, baixe peças na hora e envie o orçamento para aprovação no WhatsApp",
    summary:
      "Registre problema, diagnóstico, peças e serviços. Com 1 clique você gera o link exclusivo para o cliente aprovar no celular sem senha e sem aplicativo.",
    points: [
      "Link único no WhatsApp sem exigir login ou app instalado para o cliente",
      "Baixa automática de estoque ao adicionar peça na OS",
      "Trava de alterações após aprovação + linha do tempo completa",
    ],
    image: "/screens/orcamento.webp",
    imageAlt: "Tela real de detalhes da Ordem de Serviço e orçamento no PhyPass ERP",
    icon: MessageSquareCheck,
  },
  {
    id: "estoque",
    badge: "05 · Peças & Balcão",
    label: "Estoque, Scanner e PDV",
    routeLabel: "phy.phyclop.com.br/pecas",
    title: "Bipe o código de barras no balcão, controle margem e faça venda rápida sem abrir OS",
    summary:
      "Use leitor USB ou a própria câmera do celular para dar entrada em lote, consultar preço ou fazer venda de balcão (PDV) — com busca por compatibilidade de veículo.",
    points: [
      "Leitura contínua para entrada de caixa fechada de peças",
      "Cálculo automático de margem de lucro sobre custo e preço de venda",
      "Lista pronta de reposição para cotar peças abaixo do mínimo",
    ],
    image: "/screens/estoque.webp",
    imageAlt: "Tela real de Estoque, Leitor USB e Venda de Balcão do PhyPass ERP",
    icon: Barcode,
  },
  {
    id: "financeiro",
    badge: "06 · Caixa real",
    label: "Financeiro e Despesas",
    routeLabel: "phy.phyclop.com.br/financeiro",
    title: "Faturamento bruto, despesas e lucro líquido mês a mês sem planilha paralela",
    summary:
      "Todo serviço entregue e toda venda no balcão somam no bruto automaticamente. Lance custos fixos, variáveis e compras por categoria para enxergar a margem real da oficina.",
    points: [
      "Comparação automática com o mês anterior e gráfico de 6 meses",
      "Relatório pronto para impressão mensal ou anual",
      "Controle de acesso: mecânicos não enxergam o faturamento",
    ],
    image: "/screens/financeiro.webp",
    imageAlt: "Tela real do painel Financeiro do PhyPass ERP",
    icon: TrendingUp,
  },
  {
    id: "veiculos",
    badge: "07 · Prontuário + FIPE",
    label: "Veículos & Histórico",
    routeLabel: "phy.phyclop.com.br/veiculos",
    title: "Tabela FIPE oficial para Motos, Carros e Caminhões + histórico completo por placa",
    summary:
      "Cadastre motos, carros ou caminhões direto pela tabela FIPE oficial sem erro de modelo, anexe fotos da entrada e consulte todas as revisões em segundos.",
    points: [
      "Miniatura do veículo ao lado da placa Mercosul na listagem",
      "Linha do tempo com OS internas e manutenções externas lançadas",
      "Impressão limpa de OS e orçamento com a logo da sua oficina",
    ],
    image: "/screens/motos.webp",
    imageAlt: "Tela real do cadastro de Veículos com foto, FIPE e placa Mercosul no PhyPass ERP",
    icon: Car,
  },
];

export function SystemShowcase() {
  const [active, setActive] = useState<ModuleId>("painel");
  const [zoomed, setZoomed] = useState(false);
  const current = MODULES.find((m) => m.id === active) ?? MODULES[0];

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  return (
    <section
      id="tour"
      className="relative overflow-hidden border-y-2 border-[#FF6B35]/60 bg-[#090B0E] py-20 text-slate-100"
    >
      {/* Grade técnica sutil + duplo brilho focal laranja */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(255,107,53,0.32),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-2/3 bg-[radial-gradient(ellipse_at_bottom_right,rgba(216,59,14,0.22),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B35]/70 bg-[#FF6B35]/20 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#FF9B75] shadow-[0_0_24px_rgba(255,107,53,0.3)]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B35]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF6B35]" />
              </span>
              Ao vivo · Telas reais do sistema em funcionamento
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Veja como o <span className="text-[#FF6B35]">PhyPass ERP</span> é por dentro
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Alterne os módulos abaixo para inspecionar cada tela real da oficina — clique na imagem para ampliar em tela cheia.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-lg border border-[#FF6B35]/40 bg-[#13161B]/90 px-3.5 py-2 text-xs font-medium text-slate-200">
            <span className="font-mono font-bold text-[#FF6B35]">7 MÓDULOS REAIS</span>
            <span className="text-slate-500">·</span>
            <span>Clique para navegar</span>
          </div>
        </div>

        {/* Abas dos módulos */}
        <div
          className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-3 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Módulos do sistema PhyPass"
        >
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const selected = mod.id === active;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(mod.id)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border px-3.5 py-2 text-sm font-semibold transition duration-150 cursor-pointer ${
                  selected
                    ? "animate-cta-pulse border-[#FF6B35] bg-[#FF6B35] text-slate-950 shadow-[0_0_24px_rgba(255,107,53,0.48)]"
                    : "border-slate-700 bg-[#13161B] text-slate-300 hover:border-[#FF6B35]/70 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {mod.label}
              </button>
            );
          })}
        </div>

        {/* Conteúdo didático + Print real do sistema com destaque pulsante forte */}
        <div
          key={active}
          className="animate-tab-in mt-6 grid items-stretch gap-6 rounded-2xl border border-[#FF6B35]/35 bg-[#12151B]/95 p-5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF8559]">
                {current.badge}
              </span>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {current.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400">
              Funciona no computador do balcão, tablet ou celular (PWA instalável) com tema claro e escuro.
            </div>
          </div>

          {/* Janela em destaque pulsante intenso com o print real do ERP */}
          <div className="animate-showcase-pulse relative flex flex-col overflow-hidden rounded-xl border-2 border-[#FF6B35] bg-[#090B0E] lg:col-span-8">
            <div className="relative flex items-center justify-between gap-2 overflow-hidden border-b border-[#FF6B35]/30 bg-[#10141A] px-3.5 py-2.5 text-slate-200">
              <div
                aria-hidden="true"
                className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent"
              />
              <div className="relative z-10 flex min-w-0 items-center gap-2">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B35]" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF6B35]" />
                </span>
                <span className="truncate font-mono text-xs font-semibold text-white">{current.routeLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#FF6B35] px-3 py-1 font-mono text-[11px] font-bold text-slate-950 shadow-[0_0_16px_rgba(255,107,53,0.45)] transition hover:bg-[#FF8559] cursor-pointer"
              >
                <Expand className="h-3 w-3" />
                Ampliar tela
              </button>
            </div>

            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#F3F3F1] text-left"
              aria-label={`Ampliar print de ${current.label}`}
            >
              <img
                src={current.image}
                alt={current.imageAlt}
                className="block h-auto w-full object-cover transition duration-300 group-hover:scale-[1.015]"
              />
              <span className="animate-cta-pulse pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-[#FF6B35] px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-950 shadow-[0_6px_24px_rgba(255,107,53,0.65)]">
                <Expand className="h-3.5 w-3.5" />
                Clique para ampliar em tela cheia
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal de zoom da tela real */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={current.imageAlt}
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl border border-slate-700 bg-[#0C0E11] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 text-slate-200">
              <span className="font-mono text-xs">
                {current.label} · {current.routeLabel}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
                aria-label="Fechar ampliação"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[calc(92vh-48px)] overflow-auto bg-[#F3F3F1]">
              <img src={current.image} alt={current.imageAlt} className="block h-auto w-full" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
