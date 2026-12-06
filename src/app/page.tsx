import {
  ArrowRight,
  Barcode,
  Bike,
  CheckCircle2,
  ClipboardCheck,
  Kanban,
  MessageCircle,
  Smartphone,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { SystemShowcase } from "@/components/SystemShowcase";
import { ThreeCanvas } from "@/components/ThreeCanvas";
import { MotoJourneyTrack, SprocketPair } from "@/components/WorkshopMotion";

const ERP_URL = "https://phy.phyclop.com.br";
const WHATSAPP_URL =
  "https://wa.me/5511982391515?text=" +
  encodeURIComponent("Olá Eduardo! Quero adquirir o PhyPass ERP para a minha oficina de motos.");

function BrandLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="9.2" cy="21" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="22.8" cy="21" r="3.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M9.2 21L12.5 14.5H17.8L19.6 11.2H22.2M18.2 11.2L22.8 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 14.5L15.4 11.8H19L17 15.2H13.5Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F3F3F1] text-slate-900">
      {/* Navegação superior */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0C0E11]/95 text-slate-100 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5 text-[#FF6B35]">
            <BrandLogo />
            <span className="text-lg font-bold tracking-tight text-white">
              PhyPass <span className="font-mono text-xs font-medium text-slate-400">ERP</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex" aria-label="Seções">
            <a href="#passos" className="transition hover:text-white">
              Como funciona
            </a>
            <a href="#recursos" className="transition hover:text-white">
              O que inclui
            </a>
            <a href="#tour" className="transition hover:text-white">
              Por dentro do sistema
            </a>
            <a href="#contato" className="transition hover:text-[#FF8559]">
              Entre em contato
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={ERP_URL}
              className="rounded-md border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:text-sm"
            >
              Já sou cliente
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#FF6B35] px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#FF8559] sm:text-sm"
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
              <span className="text-[#FF6B35]">placa da moto</span> — sem papel e sem achismo.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Da entrada da moto no elevador à entrega com histórico completo: ordens de serviço em Kanban,
              aprovação de orçamento pelo WhatsApp, leitor de código de barras, PDV e financeiro no verde.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#tour"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FF6B35] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#FF8559]"
              >
                Ver o sistema por dentro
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
                Funciona no PC do balcão e no celular
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
                Tema claro e escuro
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
                  className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                >
                  Ver fluxo completo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fluxo didático passo a passo com moto andando entre os 4 quadrados e engrenagens */}
      <section id="passos" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
                Simples de usar no dia a dia
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Da chegada da moto à entrega em 4 passos claros
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Feito para quem trabalha com a mão na graxa: poucos cliques para abrir a ordem e zero papel perdido.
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
                  step: "PASSO 01",
                  icon: ClipboardCheck,
                  title: "Abre a OS pela placa",
                  desc: "Escolha o cliente e a moto já com foto e tabela FIPE integrada, registre a quilometragem e atribua o mecânico.",
                },
                {
                  step: "PASSO 02",
                  icon: Smartphone,
                  title: "Aprova no WhatsApp",
                  desc: "Envie o link do orçamento direto para o celular do cliente. Ele aprova ou responde com 1 toque.",
                },
                {
                  step: "PASSO 03",
                  icon: Barcode,
                  title: "Peças dão baixa na hora",
                  desc: "Adicionou filtro, vela ou kit relação na OS? O estoque já atualiza e avisa se alguma peça chegou no mínimo.",
                },
                {
                  step: "PASSO 04",
                  icon: Wrench,
                  title: "Entrega e caixa atualizado",
                  desc: "Entregou a moto, o faturamento vai na hora para o Financeiro e a manutenção entra no histórico da placa.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F3F3F1] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#D83B0E] hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#D83B0E]">
                          {item.step}
                        </span>
                        <Icon className="h-5 w-5 text-slate-700 transition group-hover:text-[#D83B0E]" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Detalhamento completo do que inclui no ERP */}
      <section id="recursos" className="border-t border-slate-200 bg-[#0C0E11] py-20 text-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8559]">
                Tudo incluído em um só lugar
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                O que o dono da oficina e a equipe ganham usando o PhyPass
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Cada módulo foi desenhado para resolver um problema real do balcão e da oficina mecânica.
              </p>
            </div>
            <div className="hidden text-slate-600 md:block">
              <SprocketPair size={88} />
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Kanban,
                title: "Ordens de Serviço & Kanban",
                items: [
                  "8 etapas claras: Aberta até Finalizada e Entregue",
                  "Arrasta e solta no Kanban ou visão em lista",
                  "Impressão de OS e orçamento com a logo da oficina",
                ],
              },
              {
                icon: MessageCircle,
                title: "Orçamento Público no WhatsApp",
                items: [
                  "Cliente aprova ou recusa sem baixar aplicativo",
                  "Registra motivo se recusar e trava alterações após aceite",
                  "Botão pronto para mandar comprovante de entrega",
                ],
              },
              {
                icon: Barcode,
                title: "Estoque, Scanner & Balcão (PDV)",
                items: [
                  "Leitor USB ou câmera do celular para bipar peças",
                  "Entrada em lote, margem automática e lista de compras",
                  "Venda rápida de balcão (Pix, Dinheiro, Cartão)",
                ],
              },
              {
                icon: TrendingUp,
                title: "Financeiro & Despesas",
                items: [
                  "Bruto, despesas, líquido e ticket médio por OS",
                  "Gráfico de 6 meses e comparação com mês anterior",
                  "Contas e categorias de despesa + relatório impresso",
                ],
              },
              {
                icon: Bike,
                title: "Motos com FIPE, Fotos & Placa",
                items: [
                  "Cadastro integrado à tabela FIPE oficial de motos",
                  "Placa no padrão Mercosul e foto da moto na listagem",
                  "Histórico completo de todas as revisões por placa",
                ],
              },
              {
                icon: Users,
                title: "Equipe, Perfis & Tempo Real",
                items: [
                  "Papéis: Proprietário, Gerente, Atendente e Mecânico",
                  "Mecânico vê a fila sem enxergar o faturamento",
                  "Atualização automática na tela sem apertar F5",
                ],
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-lg border border-slate-800 bg-[#13161B] p-6 transition duration-200 hover:border-[#FF6B35]/60"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF8559]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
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

      {/* Tour interativo por dentro do ERP */}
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
                q: "Os mecânicos conseguem ver quanto a oficina faturou?",
                a: "Não. O dono e o gerente veem o financeiro (com permissão configurável); mecânicos e atendentes veem apenas ordens, motos, clientes e peças.",
              },
              {
                q: "O cliente da moto precisa criar senha para aprovar o orçamento?",
                a: "Não. Você envia um link exclusivo pelo WhatsApp e ele abre no próprio navegador do celular para aprovar ou recusar com 1 clique.",
              },
              {
                q: "Como funciona a liberação do sistema para minha oficina?",
                a: "Você fala com o Eduardo no WhatsApp ou e-mail, configuramos o ambiente exclusivo da sua oficina com nome e logo e você já começa a usar no mesmo dia.",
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
          <span>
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
