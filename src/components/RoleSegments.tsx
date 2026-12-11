import { Check, Lock, Shield, UserCheck, Users, Wrench } from "lucide-react";

const ROLES = [
  {
    code: "PROPRIETÁRIO",
    title: "Dono da Oficina",
    subtitle: "Controle total da empresa, lucro real e permissões.",
    icon: Shield,
    accent: true,
    canDo: [
      "Vê o conta-giros de faturamento do mês e o resultado líquido",
      "Acompanha despesas por categoria, margem e comparativo de 6 meses",
      "Define se o Gerente / Mecânico-Chefe pode ou não ver o financeiro",
      "Gerencia equipe, logo da oficina, prazo de cancelamento e múltiplas unidades",
    ],
    restricted: "Sem restrições — visão 100% completa.",
  },
  {
    code: "GERENTE",
    title: "Mecânico-Chefe / Gerente",
    subtitle: "Coordena o pátio, distribui ordens e controla a reposição.",
    icon: Users,
    accent: false,
    canDo: [
      "Distribui e acompanha todas as motos no Quadro Kanban em tempo real",
      "Faz entrada em lote de peças, ajusta preços, margem e lista de compras",
      "Cadastra serviços padrão, tipos de peça e novos membros da equipe",
      "Acessa o Financeiro somente se o Proprietário liberar na configuração",
    ],
    restricted: "Financeiro oculto por padrão até o dono autorizar.",
  },
  {
    code: "ATENDENTE",
    title: "Atendente / Balcão",
    subtitle: "Agilidade na recepção da moto, orçamento e venda rápida.",
    icon: UserCheck,
    accent: false,
    canDo: [
      "Cadastra clientes (com busca automática de CEP) e motos pela tabela FIPE",
      "Abre OS com foto e placa Mercosul e envia o orçamento no WhatsApp",
      "Realiza vendas rápidas de balcão (PDV) com leitor USB ou câmera",
      "Registra a entrega da moto e imprime OS, orçamento ou recibo",
    ],
    restricted: "Não vê faturamento mensal, despesas nem lucro líquido.",
  },
  {
    code: "MECÂNICO",
    title: "Mecânico / Auxiliar",
    subtitle: "Foco total na bancada, diagnóstico e execução sem distrações.",
    icon: Wrench,
    accent: false,
    canDo: [
      "Enxerga a fila de motos da oficina e filtra pelas próprias ordens",
      "Registra diagnóstico, quilometragem, observações e serviços realizados",
      "Consulta peças compatíveis por modelo de moto e lança na OS",
      "Move a moto entre Diagnóstico, Execução, Aguardando peça e Finalizada",
    ],
    restricted: "Não vê faturamento, despesas, custos nem cadastro de equipe.",
  },
];

export function RoleSegments() {
  return (
    <section id="perfis" className="border-t border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
            Segmentação por perfil
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Cada pessoa da oficina vê exatamente o que precisa para trabalhar
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Do proprietário ao mecânico auxiliar: permissões separadas de verdade no servidor para dar agilidade no balcão e sigilo no caixa.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <article
                key={role.code}
                className={`flex flex-col justify-between rounded-xl border p-5 transition duration-200 hover:-translate-y-0.5 ${
                  role.accent
                    ? "border-[#D83B0E] bg-[#0C0E11] text-slate-100 shadow-lg"
                    : "border-slate-200 bg-[#F3F3F1] text-slate-900 hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold tracking-wider ${
                        role.accent ? "text-[#FF8559]" : "text-[#D83B0E]"
                      }`}
                    >
                      {role.code}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-md border ${
                        role.accent
                          ? "border-[#FF6B35]/40 bg-[#FF6B35]/15 text-[#FF8559]"
                          : "border-slate-300 bg-white text-slate-800"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-lg font-bold ${
                      role.accent ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {role.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      role.accent ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {role.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed">
                    {role.canDo.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            role.accent ? "text-teal-400" : "text-[#0F766E]"
                          }`}
                        />
                        <span className={role.accent ? "text-slate-200" : "text-slate-700"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 flex items-start gap-2 border-t pt-3 text-[11px] ${
                    role.accent
                      ? "border-slate-800 text-slate-400"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{role.restricted}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
