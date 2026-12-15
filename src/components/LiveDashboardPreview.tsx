import { Sparkles } from "lucide-react";
import { FernlyDashboard } from "@/components/ui/fernly-project-dashboard";

export function LiveDashboardPreview() {
  return (
    <section id="simulador" className="border-t border-slate-200 bg-[#F3F3F1] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
              <Sparkles className="h-3.5 w-3.5" />
              Simulador interativo ao vivo
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Teste a fluidez do painel PhyPass direto aqui no navegador
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Clique nos cartões, arraste ou avance um veículo (moto, carro ou caminhão) no{" "}
              <strong className="text-slate-900">Kanban</strong>, inicie o cronômetro do box/rampa,
              navegue pela <strong className="text-slate-900">Agenda de Entregas</strong> e alterne
              tema claro/escuro em <strong className="text-slate-900">Aparência</strong>.
            </p>
          </div>
          <span className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700">
            Dados de demonstração · interativo
          </span>
        </div>

        <div className="mt-8">
          <FernlyDashboard
            theme="light"
            accent="#D83B0E"
            workspaceName="Apex Auto, Moto & Diesel"
            userName="Marcos · Gerente"
          />
        </div>
      </div>
    </section>
  );
}
