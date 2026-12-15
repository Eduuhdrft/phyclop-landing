"use client";

import React from "react";
import { Check, Eye, EyeOff, Lock, Shield, UserCheck, Users, Wrench } from "lucide-react";
import { Member, MemberSelector } from "@/components/ui/member-selector";

type RoleCode = "PROPRIETÁRIO" | "GERENTE" | "ATENDENTE" | "MECÂNICO";

interface WorkshopMember extends Member {
  roleCode: RoleCode;
}

const TEAM_MEMBERS: WorkshopMember[] = [
  {
    id: "owner",
    name: "Marcos Oliveira",
    roleTag: "Dono",
    email: "dono@suaoficina.com.br",
    avatar: "/avatars/owner.svg",
    roleCode: "PROPRIETÁRIO",
  },
  {
    id: "manager",
    name: "Lucas Ferreira",
    roleTag: "Chefe / Ger.",
    email: "chefe@suaoficina.com.br",
    avatar: "/avatars/manager.svg",
    roleCode: "GERENTE",
  },
  {
    id: "attendant",
    name: "Mariana Costa",
    roleTag: "Atendente",
    email: "balcao@suaoficina.com.br",
    avatar: "/avatars/attendant.svg",
    roleCode: "ATENDENTE",
  },
  {
    id: "mechanic",
    name: "Rafael Mendes",
    roleTag: "Mecânico",
    email: "oficina@suaoficina.com.br",
    avatar: "/avatars/mechanic.svg",
    roleCode: "MECÂNICO",
  },
  {
    id: "assistant",
    name: "Camila Rocha",
    roleTag: "Aux. Balcão",
    email: "aux.balcao@suaoficina.com.br",
    avatar: "/avatars/assistant.svg",
    roleCode: "ATENDENTE",
  },
  {
    id: "junior",
    name: "Diego Almeida",
    roleTag: "Mec. Auxiliar",
    email: "auxiliar@suaoficina.com.br",
    avatar: "/avatars/junior.svg",
    roleCode: "MECÂNICO",
  },
];

interface RoleInfo {
  code: RoleCode;
  defaultMemberId: string;
  title: string;
  subtitle: string;
  icon: typeof Shield;
  canDo: string[];
  restricted: string;
  modules: Array<{ name: string; key: string }>;
}

const ALL_MODULES = [
  { key: "painel", name: "Painel do Pátio" },
  { key: "clientes", name: "Clientes" },
  { key: "veiculos", name: "Veículos & FIPE" },
  { key: "ordens", name: "OS & Kanban" },
  { key: "servicos", name: "Catálogo Serviços" },
  { key: "pecas", name: "Peças & PDV" },
  { key: "financeiro", name: "Financeiro" },
  { key: "despesas", name: "Despesas" },
  { key: "equipe", name: "Equipe" },
  { key: "oficina", name: "Minha Oficina" },
];

const ROLES: RoleInfo[] = [
  {
    code: "PROPRIETÁRIO",
    defaultMemberId: "owner",
    title: "Dono da Oficina",
    subtitle: "Controle total da empresa, lucro real e permissões.",
    icon: Shield,
    canDo: [
      "Vê o conta-giros de faturamento do mês e o resultado líquido",
      "Acompanha despesas fixas/variáveis, margem e comparativo de 6 meses",
      "Define se o Gerente / Mecânico-Chefe pode ou não ver o financeiro",
      "Gerencia equipe, logo da oficina, prazo de cancelamento e múltiplas unidades",
    ],
    restricted: "Sem restrições — visão 100% completa.",
    modules: ALL_MODULES,
  },
  {
    code: "GERENTE",
    defaultMemberId: "manager",
    title: "Mecânico-Chefe / Gerente",
    subtitle: "Coordena o pátio, distribui ordens e controla a reposição.",
    icon: Users,
    canDo: [
      "Distribui e acompanha todos os veículos no Quadro Kanban em tempo real",
      "Faz entrada em lote de peças, ajusta preços, margem e lista de compras",
      "Cadastra serviços padrão, tipos de peça e novos membros da equipe",
      "Acessa o Financeiro somente se o Proprietário liberar na configuração",
    ],
    restricted: "Financeiro oculto por padrão até o dono autorizar.",
    modules: ALL_MODULES,
  },
  {
    code: "ATENDENTE",
    defaultMemberId: "attendant",
    title: "Atendente / Balcão",
    subtitle: "Agilidade na recepção do veículo, orçamento e venda rápida.",
    icon: UserCheck,
    canDo: [
      "Cadastra clientes (busca automática de CEP) e veículos pela FIPE (motos, carros e caminhões)",
      "Abre OS com foto e placa Mercosul e envia o orçamento no WhatsApp",
      "Realiza vendas rápidas de balcão (PDV) com leitor USB ou câmera",
      "Registra a entrega do veículo e imprime OS, orçamento ou recibo",
    ],
    restricted: "Não vê faturamento mensal, despesas nem lucro líquido.",
    modules: ALL_MODULES.filter(
      (m) => !["financeiro", "despesas", "equipe", "oficina"].includes(m.key)
    ),
  },
  {
    code: "MECÂNICO",
    defaultMemberId: "mechanic",
    title: "Mecânico / Auxiliar",
    subtitle: "Foco total no box ou bancada, diagnóstico e execução sem distrações.",
    icon: Wrench,
    canDo: [
      "Enxerga a fila de veículos da oficina e filtra pelas próprias ordens",
      "Registra diagnóstico, quilometragem, observações e serviços realizados",
      "Consulta peças compatíveis por modelo de veículo e lança na OS",
      "Move o veículo entre Diagnóstico, Execução, Aguardando peça e Finalizada",
    ],
    restricted: "Não vê faturamento, despesas, custos nem cadastro de equipe.",
    modules: ALL_MODULES.filter(
      (m) => !["financeiro", "despesas", "equipe", "oficina"].includes(m.key)
    ),
  },
];

export function RoleSegments() {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["manager"]);
  const [managerFinanceOpen, setManagerFinanceOpen] = React.useState(false);

  const activeMember =
    TEAM_MEMBERS.find((m) => m.id === selectedIds[0]) ?? TEAM_MEMBERS[1];
  const activeRole =
    ROLES.find((r) => r.code === activeMember.roleCode) ?? ROLES[1];

  function canAccessModule(roleCode: RoleCode, key: string): boolean {
    if (roleCode === "PROPRIETÁRIO") return true;
    if (roleCode === "GERENTE") {
      if (key === "financeiro" || key === "despesas") return managerFinanceOpen;
      return true;
    }
    return !["financeiro", "despesas", "equipe", "oficina"].includes(key);
  }

  return (
    <section id="perfis" className="border-t border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D83B0E]">
              Segmentação e troca de perfil
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Alterne entre perfis para ver o que cada função acessa
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clique em um membro da equipe (ou abra o seletor) para testar as permissões do Dono, Mecânico-Chefe, Atendente e Mecânico Auxiliar.
            </p>
          </div>
        </div>

        {/* Simulador interativo com MemberSelector */}
        <div className="mt-8 rounded-2xl border border-slate-300 bg-[#F3F3F1] p-5 sm:p-7">
          <div className="flex flex-col gap-6 border-b border-slate-300/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <MemberSelector
              members={TEAM_MEMBERS}
              selected={selectedIds}
              onChange={setSelectedIds}
              multiple={false}
              maxVisible={4}
              label="Simular perfil ativo na oficina"
              addLabel="Todos"
              searchPlaceholder="Buscar perfil ou cargo..."
              emptyText="Nenhum perfil encontrado"
            />

            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3">
              <img
                src={activeMember.avatar}
                alt={activeMember.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-[#D83B0E]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-950">
                    {activeMember.name}
                  </span>
                  <span className="rounded bg-[#0C0E11] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF8559]">
                    {activeRole.code}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{activeRole.title}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Menu simulado com telas visíveis x bloqueadas */}
            <div className="rounded-xl border border-slate-800 bg-[#0C0E11] p-5 text-slate-100 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Telas liberadas para {activeRole.code}
                </span>
                {activeRole.code === "GERENTE" && (
                  <button
                    type="button"
                    onClick={() => setManagerFinanceOpen((v) => !v)}
                    className={`rounded border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      managerFinanceOpen
                        ? "border-teal-500 bg-teal-950/60 text-teal-300"
                        : "border-slate-700 bg-[#13161B] text-slate-300 hover:border-[#FF6B35]"
                    }`}
                  >
                    {managerFinanceOpen
                      ? "Financeiro liberado: SIM"
                      : "Simular liberação do Financeiro"}
                  </button>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {ALL_MODULES.map((mod) => {
                  const allowed = canAccessModule(activeRole.code, mod.key);
                  return (
                    <div
                      key={mod.key}
                      className={`flex min-w-0 items-center justify-between gap-1.5 rounded-md border px-2.5 py-2 text-[11px] leading-tight font-medium transition sm:px-3 sm:text-xs ${
                        allowed
                          ? "border-slate-700 bg-[#13161B] text-white"
                          : "border-slate-800/70 bg-[#0C0E11] text-slate-500 opacity-60"
                      }`}
                    >
                      <span className="min-w-0 break-words">{mod.name}</span>
                      {allowed ? (
                        <Eye className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5 shrink-0 text-slate-600" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resumo das ações permitidas */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-300 bg-white p-5 lg:col-span-6">
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  O que {activeMember.name.split(" ")[0]} ({activeRole.title}) faz no sistema
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {activeRole.canDo.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg border border-slate-200 bg-[#F3F3F1] px-3.5 py-2.5 text-xs text-slate-700">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D83B0E]" />
                <span>
                  <strong>Proteção:</strong>{" "}
                  {activeRole.code === "GERENTE" && managerFinanceOpen
                    ? "Proprietário liberou o Financeiro e Despesas para este Gerente."
                    : activeRole.restricted}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Grade resumida clicável dos 4 perfis */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role) => {
            const Icon = role.icon;
            const isActive = activeRole.code === role.code;
            return (
              <button
                key={role.code}
                type="button"
                onClick={() => setSelectedIds([role.defaultMemberId])}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition duration-200 cursor-pointer ${
                  isActive
                    ? "border-[#D83B0E] bg-[#0C0E11] text-slate-100 shadow-lg"
                    : "border-slate-200 bg-[#F3F3F1] text-slate-900 hover:border-slate-400"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold tracking-wider ${
                        isActive ? "text-[#FF8559]" : "text-[#D83B0E]"
                      }`}
                    >
                      {role.code}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-md border ${
                        isActive
                          ? "border-[#FF6B35]/40 bg-[#FF6B35]/15 text-[#FF8559]"
                          : "border-slate-300 bg-white text-slate-800"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3
                    className={`mt-2.5 text-base font-bold ${
                      isActive ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {role.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isActive ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {role.subtitle}
                  </p>
                </div>

                <span
                  className={`mt-3 font-mono text-[11px] font-semibold ${
                    isActive ? "text-teal-400" : "text-slate-500"
                  }`}
                >
                  {isActive ? "● Perfil selecionado" : "Clique para simular →"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
