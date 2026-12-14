import {
  ArrowRight,
  Barcode,
  Bike,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Kanban,
  MessageCircle,
  Printer,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { LiveDashboardPreview } from "@/components/LiveDashboardPreview";
import { RoleSegments } from "@/components/RoleSegments";
import { SystemShowcase } from "@/components/SystemShowcase";
import { ThreeCanvas } from "@/components/ThreeCanvas";
import InkOrbitFeatures from "@/components/ui/ink-orbit-features";
import { PhyPassLogo } from "@/components/ui/phypass-logo";
import { MotoJourneyTrack, SprocketPair } from "@/components/WorkshopMotion";

const ERP_URL = "https://phy.phyclop.com.br";
const WHATSAPP_URL =
  "https://wa.me/5511982391515?text=" +
  encodeURIComponent("Olá Eduardo! Quero adquirir o PhyPass ERP para a minha oficina de motos.");

function BrandLogo() {
  return <PhyPassLogo size={34} dotColor="#FF6B35" />;
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F3F3F1] text-slate-900">
      {/* Navegação superior */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0C0E11]/95 text-slate-100 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <a href="#" className="flex shrink-0 items-center gap-2 text-white">
            <BrandLogo />
            <span className="whitespace-nowrap text-base font-bold tracking-tight text-white sm:text-lg">
              PhyPass <span className="hidden font-mono text-xs font-medium text-slate-400 sm:inline">ERP</span>
            </span>
          </a>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 md:flex" aria-label="Seções">
            <a href="#passos" className="transition hover:text-white">
              Fluxo
            </a>
            <a href="#recursos" className="transition hover:text-white">
              Funções
            </a>
            <a href="#perfis" className="transition hover:text-white">
              Perfis
            </a>
            <a href="#simulador" className="transition hover:text-white">
              Simulador
            </a>
            <a href="#tour" className="transition hover:text-white">
              Telas reais
            </a>
            <a href="#contato" className="transition hover:text-[#FF8559]">
              Contato
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={ERP_URL}
              className="whitespace-nowrap rounded-md border border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:px-3 sm:py-2 sm:text-sm"
            >
              Já sou cliente
            </a>
            <a
              href="#contato"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#FF6B35] px-2.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-[#FF8559] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              Adquirir ERP
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero com fundo Three.js */}
      <section className="relative overflow-hidden bg-[#0C0E11] py-16 text-slate-100 sm:py-24">
        <ThreeCanvas />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded border border-[#FF6B35]/40 bg-[#FF6B35]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF8559]">
              Feito para oficinas de motos e motopeças
            </span>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Controle a oficina inteira pela{" "}
              <span className="text-[#FF6B35]">placa da moto</span> — do balcão ao elevador.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Ordens de serviço em Quadro Kanban, aprovação de orçamento no WhatsApp sem senha,
              leitor de código de barras, venda rápida de balcão (PDV), perfis separados para equipe
              e financeiro completo no verde.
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
                href={WHATSAPP_URL}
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
                Ativação personalizada com sua logo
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

          {/* Cartão-amostra do produto */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-800 bg-[#13161B]/95 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex flex-col overflow-hidden rounded border border-slate-700 bg-white leading-none">
                    <span className="flex h-[6px] items-center justify-center bg-blue-700 text-[4.5px] font-bold tracking-widest text-white">
                      BRASIL
                    </span>
                    <span className="px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-slate-950">
                      ABC1D23
                    </span>
                  </span>
                  <div>
                    <p className="font-mono text-xs font-bold text-[#FF6B35]">OS #1042</p>
                    <p className="text-sm font-bold text-white">Honda CB 500F</p>
                  </div>
                </div>
                <span className="rounded bg-amber-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                  Aguardando aprovação
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Revisão completa + regulagem de válvulas</span>
                  <span className="font-mono font-semibold text-white">R$ 480,00</span>
                </div>
                <div className="flex justify-between">
                  <span>Óleo Motul 5100 + Filtro original</span>
                  <span className="font-mono font-semibold text-white">R$ 265,00</span>
                </div>
                <div className="flex justify-between">
                  <span>Pastilha dianteira sinterizada</span>
                  <span className="font-mono font-semibold text-white">R$ 195,00</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3.5">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Total da OS
                  </span>
                  <span className="font-mono text-lg font-bold text-white">R$ 940,00</span>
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
      </section>

      {/* Fluxo didático passo a passo com moto andando entre os quadrados + fluxo completo */}
      <section id="passos" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
                Fluxo completo do processo
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Da chegada da moto à entrega: quem faz o quê em cada etapa
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Cada pessoa da oficina sabe o momento exato de agir — e tudo se atualiza sozinho em tempo real.
              </p>
            </div>

            <div className="hidden items-center gap-3 text-slate-400 sm:flex">
              <SprocketPair size={96} />
            </div>
          </div>

          <div className="mt-10">
            <MotoJourneyTrack />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "PASSO 01 · ATENDENTE",
                  icon: ClipboardCheck,
                  title: "Entrada pela placa + FIPE",
                  desc: "Cadastra cliente e moto (com tabela FIPE e foto), registra quilometragem, problema relatado e escolhe o mecânico.",
                },
                {
                  step: "PASSO 02 · CLIENTE + ZAP",
                  icon: Smartphone,
                  title: "Diagnóstico e aprovação",
                  desc: "O mecânico avalia a moto; você manda o link do orçamento no WhatsApp e o cliente aprova ou comenta com 1 clique.",
                },
                {
                  step: "PASSO 03 · MECÂNICO + ESTOQUE",
                  icon: Barcode,
                  title: "Execução e baixa automática",
                  desc: "As peças lançadas na OS já dão baixa no estoque na hora. Se faltar alguma, a OS fica em Aguardando peça no Kanban.",
                },
                {
                  step: "PASSO 04 · ENTREGA + CAIXA",
                  icon: Wrench,
                  title: "Entrega, histórico e lucro",
                  desc: "Ao entregar a moto, a OS sai do pátio, entra no histórico da placa e o valor soma direto no Financeiro do mês.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F3F3F1] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#D83B0E] hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#D83B0E]">
                          {item.step}
                        </span>
                        <Icon className="h-5 w-5 shrink-0 text-slate-700 transition group-hover:text-[#D83B0E]" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trilha das 10 etapas da OS */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F3F3F1] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                  Sequência completa de estados da Ordem de Serviço
                </span>
                <span className="text-xs text-slate-500">
                  As 8 primeiras ficam ao vivo no Pátio e no Kanban · sai ao Entregar ou Cancelar
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                {[
                  { label: "1. Aberta", cls: "bg-white border-slate-300 text-slate-700" },
                  { label: "2. Aguard. diagnóstico", cls: "bg-amber-50 border-amber-200 text-amber-800" },
                  { label: "3. Em diagnóstico", cls: "bg-sky-50 border-sky-200 text-sky-800" },
                  { label: "4. Aguard. aprovação", cls: "bg-amber-50 border-amber-200 text-amber-800" },
                  { label: "5. Aprovada", cls: "bg-sky-50 border-sky-200 text-sky-800" },
                  { label: "6. Em execução", cls: "bg-orange-50 border-orange-200 text-[#B8310B]" },
                  { label: "7. Aguard. peça", cls: "bg-amber-50 border-amber-200 text-amber-800" },
                  { label: "8. Finalizada", cls: "bg-teal-50 border-teal-200 text-teal-800" },
                  { label: "→ Entregue (Caixa + Histórico)", cls: "bg-emerald-700 border-emerald-700 text-white" },
                ].map((st) => (
                  <span key={st.label} className={`rounded border px-2.5 py-1 ${st.cls}`}>
                    {st.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Todas as principais funções do PhyPass */}
      <section id="recursos" className="border-t border-slate-200 bg-[#0C0E11] py-20 text-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8559]">
                Todas as funções do sistema
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tudo que o PhyPass entrega para sua oficina rodar sem improvisos
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Cada recurso abaixo já está pronto e rodando em produção para a sua oficina usar desde o primeiro dia.
              </p>
            </div>
            <div className="hidden text-slate-600 md:block">
              <SprocketPair size={88} />
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Gauge,
                title: "Painel do Pátio ao Vivo",
                items: [
                  "Conta-giros do faturamento entregue no mês",
                  "Barras LED clicáveis por etapa no pátio hoje",
                  "Alerta automático de peças em estoque mínimo",
                ],
              },
              {
                icon: Kanban,
                title: "OS & Quadro Kanban",
                items: [
                  "Alterna entre Lista completa e Quadro Kanban",
                  "Arrasta e solta destacando colunas válidas",
                  "Menu rápido (···) e entrega em 1 clique",
                ],
              },
              {
                icon: MessageCircle,
                title: "Orçamento no WhatsApp",
                items: [
                  "Link exclusivo sem exigir login ou aplicativo",
                  "Registra motivo se o cliente recusar",
                  "Trava alterações depois de aprovado",
                ],
              },
              {
                icon: Barcode,
                title: "Estoque, Scanner & Margem",
                items: [
                  "Bipagem com leitor USB ou câmera do celular",
                  "Entrada em lote e lista de compras pronta",
                  "Cálculo automático de margem + busca por moto",
                ],
              },
              {
                icon: Zap,
                title: "Venda de Balcão (PDV)",
                items: [
                  "Venda rápida de peças sem abrir OS",
                  "Pix, Dinheiro, Crédito, Débito e Transferência",
                  "Baixa estoque e entra direto no Financeiro",
                ],
              },
              {
                icon: Bike,
                title: "Motos, FIPE & Fotos",
                items: [
                  "Cadastro integrado à tabela FIPE oficial",
                  "Até 8 fotos por moto + capa ao lado da placa",
                  "Histórico completo + manutenções externas",
                ],
              },
              {
                icon: TrendingUp,
                title: "Financeiro & Despesas",
                items: [
                  "Bruto, despesas, líquido e ticket médio por OS",
                  "Gráfico de 6 meses e comparativo mensal",
                  "Despesas categorizadas e fechamento impresso",
                ],
              },
              {
                icon: Printer,
                title: "Impressão, Multi-Oficina & PWA",
                items: [
                  "Impressão de OS, orçamento e financeiro com logo",
                  "Tempo real (WebSocket) e atalhos (/, N, ?)",
                  "Instalável como app no celular + tema claro/escuro",
                ],
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-lg border border-slate-800 bg-[#13161B] p-5 transition duration-200 hover:border-[#FF6B35]/60"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF8559]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-white">{card.title}</h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {card.items.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento arquitetônico Ink Orbit com diagramas ao vivo do fluxo do PhyPass */}
      <InkOrbitFeatures
        theme="dark"
        brand="PhyPass"
        tag="Arquitetura do sistema"
        title={"Fluxo vivo da *oficina*\nao caixa fechado"}
        collaboration={{
          title: "Equipe conectada em tempo real",
          description:
            "Atendente, mecânico-chefe, mecânico e balcão atualizam o Kanban e as ordens juntos — sem apertar F5.",
        }}
        reports={{
          title: "OS e orçamentos gerados na hora",
          description:
            "Link de aprovação no WhatsApp, impressão com sua logo e histórico completo salvo na placa Mercosul.",
        }}
        integrations={{
          title: "Ferramentas do dia a dia unificadas",
          description:
            "Tabela FIPE oficial, WhatsApp, leitor de código de barras e venda de balcão (PDV) falando entre si.",
          tools: ["FIPE", "WhatsApp", "Scanner", "PDV"],
        }}
        insights={{
          title: "Financeiro & Resultado Líquido",
          description:
            "Passe o mouse no gráfico: faturamento bruto, despesas por categoria e lucro líquido mês a mês.",
          values: [24, 29, 27, 35, 38, 44, 42, 51, 56, 63, 71, 79],
          forecastFrom: 8,
        }}
      />

      {/* Segmentos de Perfis (Dono, Mecânico-Chefe, Atendente, Mecânico/Auxiliar) */}
      <RoleSegments />

      {/* Simulador interativo adaptado do dashboard fluido para o PhyPass */}
      <LiveDashboardPreview />

      {/* Tour interativo com telas reais do ERP */}
      <SystemShowcase />

      {/* Perguntas frequentes rápidas */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
              Dúvidas comuns
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Antes de chamar no WhatsApp
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                q: "Precisa instalar algum programa pesado no computador?",
                a: "Não. O PhyPass roda direto no navegador (Chrome, Edge, Safari) no PC do balcão e também pode ser instalado no celular como aplicativo (PWA).",
              },
              {
                q: "O mecânico ou auxiliar consegue ver quanto a oficina faturou?",
                a: "Não. O dono e o gerente (se autorizado pelo dono) veem o financeiro; atendente, mecânico-chefe sem permissão e mecânico/auxiliar veem só a operação.",
              },
              {
                q: "O cliente da moto precisa criar senha para aprovar o orçamento?",
                a: "Não. Você envia um link exclusivo pelo WhatsApp e ele abre no próprio navegador do celular para aprovar ou recusar com 1 clique.",
              },
              {
                q: "Como funciona a liberação do sistema para minha oficina?",
                a: "Você fala com o Eduardo no WhatsApp ou e-mail, configuramos o ambiente exclusivo da sua oficina com nome, logo e perfis e você já começa a usar no mesmo dia.",
              },
            ].map((faq) => (
              <div key={faq.q} className="rounded-lg border border-slate-200 bg-[#F3F3F1] p-5">
                <h3 className="text-sm font-bold text-slate-950">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção dedicada de Contato e Aquisição */}
      <ContactSection />

      {/* Rodapé */}
      <footer className="border-t border-slate-200 bg-[#F3F3F1] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:px-6">
          <span className="flex items-center gap-2 font-medium text-slate-800">
            <PhyPassLogo size={20} dotColor="#D83B0E" />
            © {new Date().getFullYear()} PhyPass · ERP para Oficinas de Motos e Motopeças
          </span>
          <div className="flex items-center gap-4">
            <a href="https://wa.me/5511982391515" target="_blank" rel="noopener noreferrer" className="hover:text-slate-950">
              WhatsApp: (11) 98239-1515
            </a>
            <a href="mailto:eduardo.mlj@hotmail.com" className="hover:text-slate-950">
              eduardo.mlj@hotmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
