import {
  Camera,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  Package,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Ola!%20Quero%20testar%20o%20CarPass%20na%20minha%20oficina.";
const ERP_URL = "https://carpass.phyclop.com.br";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
              <Wrench className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Phyclop <span className="text-amber-600">CarPass</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={ERP_URL}
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Ja sou cliente
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar Demo
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200">
              Feito para oficinas mecanicas brasileiras
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Controle sua oficina sem papel, sem achismo e com{" "}
              <span className="text-amber-600">orcamento aprovado no WhatsApp</span>.
            </h1>
            <p className="text-lg text-slate-600">
              Abra Ordens de Servico em segundos, tire fotos das pecas e do
              veiculo direto do celular e envie um link profissional para o
              cliente aprovar com 1 clique.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" />
                Testar 14 dias gratis
              </a>
              <a
                href="#recursos"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50"
              >
                Ver como funciona
              </a>
            </div>
            <div className="flex flex-wrap gap-6 pt-2 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Link personalizado com sua logo
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Funciona no celular e computador
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Ativacao na hora
              </span>
            </div>
          </div>

          {/* Preview Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs text-slate-500">
                    carpass.phyclop.com.br/sua-oficina
                  </p>
                  <p className="font-bold text-slate-900">
                    OS #1042 · Honda Civic (ABC-1D23)
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  Aguardando aprovacao
                </span>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Troca de pastilhas dianteiras + disco</span>
                  <span className="font-semibold text-slate-900">R$ 680,00</span>
                </div>
                <div className="flex justify-between">
                  <span>Mao de obra especializada</span>
                  <span className="font-semibold text-slate-900">R$ 220,00</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-500">
                  3 fotos anexadas na OS
                </span>
                <span className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
                  Aprovar orcamento
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="border-t border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-950">
              Tudo que a oficina precisa no dia a dia, sem complicacao
            </h2>
            <p className="mt-2 text-slate-600">
              Desenvolvido ouvindo donos de oficina e mecanicos — rapido no
              balcao e claro para o cliente.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ClipboardCheck,
                title: "OS Completa & Historico",
                desc: "Acompanhe cada etapa do carro na oficina e tenha o historico completo por placa.",
              },
              {
                icon: Camera,
                title: "Fotos direto do celular",
                desc: "Registre avarias na entrada e pecas trocadas sem lotar a memoria do seu aparelho.",
              },
              {
                icon: Smartphone,
                title: "Aprovacao via Link",
                desc: "O cliente ve o orcamento no celular e aprova ou recusa sem precisar baixar app.",
              },
              {
                icon: Package,
                title: "Estoque & Financeiro",
                desc: "Baixa automatica de pecas, alerta de estoque minimo e controle de receitas e despesas.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="rounded-2xl bg-slate-900 px-6 py-12 text-white sm:px-12">
          <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-amber-400" />
          <h2 className="text-3xl font-bold">
            Comece hoje com pagina personalizada da sua oficina
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Criamos o acesso da sua oficina na hora com seu nome e sua logo.
            Teste por 14 dias sem compromisso.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-amber-400"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp agora
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Phyclop · CarPass ERP. Todos os direitos
        reservados.
      </footer>
    </div>
  );
}
