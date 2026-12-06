"use client";

import { useState } from "react";
import {
  Barcode,
  Bike,
  CheckCircle2,
  Gauge,
  Kanban,
  MessageSquareCheck,
  TrendingUp,
} from "lucide-react";

type ModuleId = "painel" | "kanban" | "orcamento" | "estoque" | "financeiro" | "motos";

interface ModuleTab {
  id: ModuleId;
  badge: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  icon: typeof Gauge;
}

const MODULES: ModuleTab[] = [
  {
    id: "painel",
    badge: "01 · Visão ao vivo",
    label: "Painel do Pátio",
    title: "Saiba quantas motos estão no pátio agora e quanto já entrou no mês",
    summary:
      "Logo ao abrir o sistema, o dono vê o conta-giros de faturamento do mês e as 8 etapas do pátio em barras LED — clicando em qualquer etapa, você abre direto as ordens filtradas.",
    points: [
      "Mostrador de faturamento mensal visível só para dono/gerente",
      "Barras LED clicáveis: Aberta, Diagnóstico, Aguardando peça, Em execução e Finalizada",
      "Alerta na hora quando alguma peça atinge o estoque mínimo",
    ],
    icon: Gauge,
  },
  {
    id: "kanban",
    badge: "02 · Fluxo da bancada",
    label: "Quadro Kanban",
    title: "Arraste cada moto pelas etapas sem perder o controle no balcão",
    summary:
      "Alterne entre Lista e Quadro Kanban com 1 clique. Cada cartão traz o número da OS, placa no padrão Mercosul, modelo da moto, mecânico responsável e valor total.",
    points: [
      "Destaque automático das etapas permitidas ao arrastar o cartão",
      "Atualização em tempo real: moveu no balcão, atualiza na TV da oficina",
      "Botão direto de entrega na coluna Finalizada",
    ],
    icon: Kanban,
  },
  {
    id: "orcamento",
    badge: "03 · Aprovação rápida",
    label: "Orçamento no WhatsApp",
    title: "Envie o orçamento detalhado por link e receba a aprovação do cliente em 1 clique",
    summary:
      "Sem mandar print torto ou texto gigante. O sistema gera um link exclusivo com peças, mão de obra e motivo se recusado — quando o cliente aprova no celular, a OS libera na hora.",
    points: [
      "Link único sem exigir senha ou app instalado para o cliente",
      "Histórico de quem aprovou, recusou ou pediu alteração",
      "Bloqueio automático de alterações após aprovação para evitar divergência",
    ],
    icon: MessageSquareCheck,
  },
  {
    id: "estoque",
    badge: "04 · Peças & Balcão",
    label: "Estoque, Scanner e PDV",
    title: "Bipe o código de barras no balcão, controle margem e faça venda rápida sem abrir OS",
    summary:
      "Use leitor USB ou a própria câmera do celular para dar entrada em lote, consultar preço ou fazer venda de balcão (PDV) — com busca por compatibilidade de modelo de moto.",
    points: [
      "Leitura contínua para entrada de caixa fechada de peças",
      "Cálculo automático de margem de lucro sobre custo e preço de venda",
      "Lista pronta de reposição para cotar peças abaixo do mínimo",
    ],
    icon: Barcode,
  },
  {
    id: "financeiro",
    badge: "05 · Caixa real",
    label: "Financeiro e Despesas",
    title: "Faturamento bruto, despesas e lucro líquido mês a mês sem planilha paralela",
    summary:
      "Todo serviço entregue e toda venda no balcão somam no bruto automaticamente. Lance aluguel, luz, folha e compras por categoria para enxergar a margem real da oficina.",
    points: [
      "Comparação automática com o mês anterior e gráfico de 6 meses",
      "Relatório pronto para impressão mensal ou anual",
      "Controle de acesso: mecânicos não enxergam o faturamento",
    ],
    icon: TrendingUp,
  },
  {
    id: "motos",
    badge: "06 · Prontuário da moto",
    label: "Motos & Histórico",
    title: "Foto da moto, tabela FIPE integrada e histórico completo por placa",
    summary:
      "Cadastre a moto usando a tabela FIPE oficial para não ter erro de modelo, anexe fotos da entrada e consulte todas as revisões e trocas feitas nela em segundos.",
    points: [
      "Miniatura da foto da moto ao lado da placa Mercosul na listagem",
      "Linha do tempo com OS internas e manutenções externas lançadas",
      "Impressão limpa de OS e orçamento com a logo da sua oficina",
    ],
    icon: Bike,
  },
];

function MercosulPlate({ plate }: { plate: string }) {
  return (
    <span className="inline-flex flex-col overflow-hidden rounded border border-slate-800 bg-white leading-none shadow-xs">
      <span className="flex h-[6px] items-center justify-center bg-blue-700 text-[4.5px] font-bold tracking-widest text-white">
        BRASIL
      </span>
      <span className="px-1.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-slate-950">
        {plate}
      </span>
    </span>
  );
}

export function SystemShowcase() {
  const [active, setActive] = useState<ModuleId>("painel");
  const current = MODULES.find((m) => m.id === active) ?? MODULES[0];

  return (
    <section id="tour" className="border-t border-slate-200 bg-[#F3F3F1] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
            Tour interativo pelo sistema
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Veja como cada tela funciona na rotina da oficina
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clique nos módulos abaixo para explorar o que a sua equipe vai usar todo dia — do balcão ao elevador.
          </p>
        </div>

        {/* Abas dos módulos */}
        <div
          className="mt-8 flex flex-wrap gap-2"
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
                className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-semibold transition duration-150 ${
                  selected
                    ? "border-[#D83B0E] bg-[#D83B0E] text-white shadow-sm"
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                }`}
              >
                <Icon className="h-4 w-4" />
                {mod.label}
              </button>
            );
          })}
        </div>

        {/* Conteúdo didático + preview visual com transição suave */}
        <div
          key={active}
          className="animate-tab-in mt-6 grid items-stretch gap-6 rounded-xl border border-slate-300 bg-white p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D83B0E]">
                {current.badge}
              </span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500">
              Funciona no computador do balcão, tablet ou celular (PWA instalável) com tema claro e escuro.
            </div>
          </div>

          {/* Preview interativo simulando a tela real do PhyPass */}
          <div className="rounded-lg border border-slate-800 bg-[#0C0E11] p-4 text-slate-100 sm:p-5 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B35]" />
                <span className="font-mono text-xs font-semibold text-slate-300">
                  phy.phyclop.com.br · {current.label}
                </span>
              </div>
              <span className="rounded border border-slate-700 bg-[#13161B] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                TEMPO REAL
              </span>
            </div>

            {active === "painel" && (
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-slate-800 bg-[#13161B] p-4 text-center">
                    <p className="font-mono text-[10px] tracking-widest text-slate-400">
                      FATURAMENTO · MÊS
                    </p>
                    <p className="mt-2 font-mono text-2xl font-bold text-white">
                      R$ 9.991,00
                    </p>
                    <div className="mx-auto mt-3 h-2 w-36 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-2/3 rounded-full bg-[#FF6B35]" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">
                      Ordens entregues desde o dia 1º
                    </p>
                  </div>

                  <div className="rounded-md border border-slate-800 bg-[#13161B] p-4">
                    <p className="text-xs font-semibold text-white">No pátio hoje</p>
                    <div className="mt-3 space-y-2 text-xs">
                      {[
                        { label: "Aberta", count: 3, lit: 10, color: "bg-[#FF6B35]" },
                        { label: "Aguard. peça", count: 1, lit: 4, color: "bg-amber-400" },
                        { label: "Em execução", count: 3, lit: 10, color: "bg-[#FF6B35]" },
                        { label: "Finalizada", count: 2, lit: 7, color: "bg-teal-400" },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center gap-2">
                          <span className="w-24 truncate text-slate-400">{row.label}</span>
                          <div className="grid flex-1 grid-cols-10 gap-0.5">
                            {Array.from({ length: 10 }, (_, idx) => (
                              <span
                                key={idx}
                                className={`h-2.5 rounded-[1px] ${
                                  idx < row.lit ? row.color : "bg-slate-800"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="w-4 text-right font-mono font-bold text-white">
                            {row.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: "Em aberto", v: "14" },
                    { k: "Motos", v: "33" },
                    { k: "Peças em falta", v: "5", alert: true },
                  ].map((s) => (
                    <div
                      key={s.k}
                      className={`rounded-md border p-3 ${
                        s.alert ? "border-red-900/70 bg-red-950/20" : "border-slate-800 bg-[#13161B]"
                      }`}
                    >
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        {s.k}
                      </span>
                      <span
                        className={`mt-1 block font-mono text-xl font-bold ${
                          s.alert ? "text-red-400" : "text-white"
                        }`}
                      >
                        {s.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "kanban" && (
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    {
                      col: "Em diagnóstico",
                      dot: "bg-[#FF6B35]",
                      cards: [{ num: "#22", plate: "NCP4F44", moto: "Yamaha MT-07", price: "R$ 650" }],
                    },
                    {
                      col: "Aguard. peça",
                      dot: "bg-amber-400",
                      cards: [{ num: "#28", plate: "MRC3E33", moto: "Honda CB 300F", price: "R$ 610" }],
                    },
                    {
                      col: "Finalizada",
                      dot: "bg-teal-400",
                      cards: [
                        {
                          num: "#29",
                          plate: "ABC1D23",
                          moto: "Honda CB 500F",
                          price: "R$ 795",
                          deliver: true,
                        },
                      ],
                    },
                  ] as Array<{
                    col: string;
                    dot: string;
                    cards: Array<{
                      num: string;
                      plate: string;
                      moto: string;
                      price: string;
                      deliver?: boolean;
                    }>;
                  }>
                ).map((c) => (
                  <div key={c.col} className="rounded-md border border-slate-800 bg-[#13161B] p-2.5">
                    <div className="mb-2.5 flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-white">
                        <span className={`h-2 w-2 rounded-[2px] ${c.dot}`} />
                        {c.col}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{c.cards.length}</span>
                    </div>
                    {c.cards.map((card) => (
                      <div key={card.num} className="space-y-2 rounded border border-slate-700 bg-[#0C0E11] p-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#FF6B35]">{card.num}</span>
                          <MercosulPlate plate={card.plate} />
                        </div>
                        <p className="text-xs font-semibold text-white">{card.moto}</p>
                        <div className="flex items-center justify-between border-t border-dashed border-slate-800 pt-2 text-[11px]">
                          <span className="text-slate-400">Mec. Lucas</span>
                          <span className="font-mono font-bold text-white">{card.price}</span>
                        </div>
                        {card.deliver && (
                          <div className="rounded border border-teal-500/40 bg-teal-950/60 py-1 text-center text-[11px] font-semibold text-teal-300">
                            Marcar como entregue →
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {active === "orcamento" && (
              <div className="rounded-md border border-slate-800 bg-[#13161B] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <MercosulPlate plate="OTR5G55" />
                    <div>
                      <p className="text-sm font-bold text-white">Suzuki V-Strom 650</p>
                      <p className="text-xs text-slate-400">Cliente: Otávio Ribeiro · OS #23</p>
                    </div>
                  </div>
                  <span className="rounded bg-amber-950/70 px-2 py-1 text-[11px] font-semibold text-amber-300">
                    Aguardando aprovação
                  </span>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Kit relação DID c/ retentor 525</span>
                    <span className="font-mono font-semibold text-white">R$ 540,00</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Troca de relação + lubrificação</span>
                    <span className="font-mono font-semibold text-white">R$ 150,00</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-white">
                    <span>Total do orçamento</span>
                    <span className="font-mono text-[#FF6B35]">R$ 690,00</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="flex-1 rounded bg-emerald-600 py-2 text-center text-xs font-bold text-white">
                    Aprovar orçamento
                  </span>
                  <span className="rounded border border-slate-700 px-3 py-2 text-xs text-slate-300">
                    Recusar / Comentar
                  </span>
                </div>
              </div>
            )}

            {active === "estoque" && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded border border-dashed border-slate-700 bg-[#13161B] px-3 py-2 text-xs text-slate-400">
                  <Barcode className="h-4 w-4 text-[#FF6B35]" />
                  <span>Bipe aqui com leitor USB (+ Enter) ou abra a câmera do celular...</span>
                </div>
                <div className="space-y-2">
                  {[
                    { name: "Kit Cilindro + Pistão CG 160", sku: "7891000100802 · Metal Leve", qty: 2, min: 2, low: true, price: "R$ 490,00" },
                    { name: "Óleo Motul 5100 10W40 1L", sku: "7891000100205 · Motul", qty: 18, min: 6, low: false, price: "R$ 74,00" },
                    { name: "Bateria Selada YTX7L-BS 6Ah", sku: "7891000100501 · Yuasa", qty: 7, min: 4, low: false, price: "R$ 320,00" },
                  ].map((part) => (
                    <div key={part.sku} className="flex items-center justify-between rounded border border-slate-800 bg-[#13161B] px-3 py-2.5 text-xs">
                      <div>
                        <p className="font-semibold text-white">{part.name}</p>
                        <p className="font-mono text-[11px] text-slate-400">{part.sku}</p>
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <span className={`font-mono font-bold ${part.low ? "text-amber-400" : "text-white"}`}>
                          {part.qty} un <span className="block text-[10px] font-normal text-slate-500">mín. {part.min}</span>
                        </span>
                        <span className="font-mono font-bold text-white">{part.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "financeiro" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded border border-slate-800 bg-[#13161B] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Bruto</span>
                    <p className="mt-1 font-mono text-lg font-bold text-teal-400">R$ 9.991</p>
                  </div>
                  <div className="rounded border border-slate-800 bg-[#13161B] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Despesas</span>
                    <p className="mt-1 font-mono text-lg font-bold text-[#FF6B35]">R$ 4.010</p>
                  </div>
                  <div className="rounded border border-[#FF6B35] bg-[#13161B] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Líquido</span>
                    <p className="mt-1 font-mono text-lg font-bold text-white">R$ 5.981</p>
                  </div>
                </div>
                <div className="rounded border border-slate-800 bg-[#13161B] p-3 text-xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Margem líquida no período</span>
                    <span className="font-mono font-bold text-teal-400">59,9%</span>
                  </div>
                  <div className="mt-2 flex h-16 items-end gap-3 px-2 pt-2">
                    {[15, 22, 18, 28, 34, 56].map((h, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-1">
                        <div className="w-full rounded-t bg-teal-500/80" style={{ height: `${h}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === "motos" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded border border-slate-800 bg-[#13161B] p-3">
                  <div className="flex items-center gap-3">
                    <MercosulPlate plate="ABC1D23" />
                    <div>
                      <p className="text-sm font-bold text-white">Honda CB 500F · 2022 Vermelha</p>
                      <p className="text-xs text-slate-400">Matheus Oliveira · 18.550 km · FIPE vinculada</p>
                    </div>
                  </div>
                  <span className="rounded bg-teal-950/70 px-2 py-1 text-[11px] font-semibold text-teal-300">
                    Ativa
                  </span>
                </div>
                <div className="space-y-2 rounded border border-slate-800 bg-[#13161B] p-3 text-xs">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Últimas manutenções registradas
                  </p>
                  <div className="flex items-center justify-between border-l-2 border-[#FF6B35] pl-3">
                    <div>
                      <p className="font-semibold text-white">OS #29 · Revisão 18.000 km + Pastilhas</p>
                      <p className="text-slate-400">Concluída · Mec. Lucas Ferreira</p>
                    </div>
                    <span className="font-mono font-bold text-white">R$ 795,00</span>
                  </div>
                  <div className="flex items-center justify-between border-l-2 border-slate-700 pl-3">
                    <div>
                      <p className="font-semibold text-slate-200">OS #14 · Troca de óleo Motul + Filtro</p>
                      <p className="text-slate-400">Entregue · 15.200 km</p>
                    </div>
                    <span className="font-mono text-slate-300">R$ 245,00</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
