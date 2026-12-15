"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Bell,
  Bike,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock,
  Flag,
  Gauge,
  HelpCircle,
  Kanban,
  MessageSquare,
  Moon,
  Palette,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Settings,
  SquareCheckBig,
  Sun,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { IconBar, IconBarItem } from "@/components/ui/icon-bar";
import { PhyPassLogo } from "@/components/ui/phypass-logo";

/* ------------------------------------------------------------------ types */

type FullView = "analytics" | "team" | "help";
type View = "dashboard" | "tasks" | "calendar" | "settings" | FullView;
type Theme = "light" | "dark";
type Status = "todo" | "progress" | "review" | "done";
type Tag = "Motor" | "Revisão" | "Elétrica" | "Freios" | "Pneus";
type Pri = "high" | "med" | "low";
type Kind = "entrega" | "revisao" | "diagnostico" | "pecas" | "retorno";
type TaskFilter = "all" | "mine" | "high" | "week";
type DialogKind = "order" | "member" | "event";

interface Mechanic {
  id: string;
  name: string;
  role: string;
  tint: string;
}

interface WorkOrderCard {
  id: string;
  osNumber: number;
  plate: string;
  moto: string;
  title: string;
  tag: Tag;
  pri: Pri;
  status: Status;
  due: number;
  who: string[];
  prog: number;
  notes: number;
  amount: number;
}

interface ActiveBench {
  id: string;
  plate: string;
  moto: string;
  service: string;
  due: number;
  tone: "orange" | "teal" | "blue" | "amber" | "violet";
}

interface BenchMember {
  id: string;
  name: string;
  role: string;
  tint: string;
  service: string;
  state: "done" | "prog" | "pend";
}

interface CalEvent {
  d: number;
  from: string;
  to: string;
  title: string;
  plate: string;
  kind: Kind;
  who: string[];
}

interface Notice {
  id: string;
  who: string;
  verb: string;
  what: string;
  tail: string;
  ago: string;
  unread: boolean;
  view: View;
}

export interface FernlyDashboardProps {
  /** Cor de destaque inicial. Aparência > Tema permite alterar ao vivo. */
  accent?: string;
  /** Nome da oficina exibido na barra lateral. */
  workspaceName?: string;
  /** Nome do usuário conectado no topo. */
  userName?: string;
  /** Tema inicial claro ou escuro. */
  theme?: Theme;
  /** Altura máxima opcional quando embutido na landing page. */
  className?: string;
}

/* ------------------------------------------------------------------- data */

const ME = "cm";

const MECHANICS: Mechanic[] = [
  { id: "cm", name: "Carlos Mendes", role: "Mecânico-Chefe", tint: "#FFD7C7" },
  { id: "rs", name: "Rafael Souza", role: "Especialista Motor", tint: "#D1FAE5" },
  { id: "la", name: "Lucas Almeida", role: "Elétrica & Injeção", tint: "#DBEAFE" },
  { id: "jr", name: "Juliana Rocha", role: "Atendente", tint: "#FEF3C7" },
  { id: "bg", name: "Bruno Gomes", role: "Suspensão & Freios", tint: "#EDE9FE" },
  { id: "mp", name: "Marcos Paulo", role: "Auxiliar de Pátio", tint: "#CFFAFE" },
];

const SEED_ORDERS: WorkOrderCard[] = [
  {
    id: "os1",
    osNumber: 1482,
    plate: "BRA2E19",
    moto: "Toyota Corolla 2.0",
    title: "Troca kit correia dentada + alinhamento 3D",
    tag: "Revisão",
    pri: "high",
    status: "progress",
    due: 0,
    who: ["cm", "bg"],
    prog: 0.72,
    notes: 4,
    amount: 1890,
  },
  {
    id: "os2",
    osNumber: 1485,
    plate: "FGH4J56",
    moto: "Volvo FH 540",
    title: "Revisão sistema freio a ar + cuíca traseira",
    tag: "Freios",
    pri: "high",
    status: "progress",
    due: 1,
    who: ["rs", "cm"],
    prog: 0.55,
    notes: 6,
    amount: 4650,
  },
  {
    id: "os3",
    osNumber: 1488,
    plate: "KLM7N89",
    moto: "Honda CB 500F",
    title: "Aguardando estator original + junta",
    tag: "Elétrica",
    pri: "med",
    status: "todo",
    due: 2,
    who: ["la"],
    prog: 0.15,
    notes: 3,
    amount: 940,
  },
  {
    id: "os4",
    osNumber: 1490,
    plate: "PQR2S34",
    moto: "Jeep Compass 2.0",
    title: "Revisão 60.000 km + fluido de câmbio",
    tag: "Revisão",
    pri: "med",
    status: "review",
    due: 0,
    who: ["cm"],
    prog: 0.92,
    notes: 5,
    amount: 2140,
  },
  {
    id: "os5",
    osNumber: 1491,
    plate: "XYZ9W10",
    moto: "Scania R450 Highline",
    title: "Jogo de filtros diesel Racor + óleo 15W40",
    tag: "Motor",
    pri: "high",
    status: "todo",
    due: 3,
    who: ["bg", "mp"],
    prog: 0.1,
    notes: 2,
    amount: 2890,
  },
  {
    id: "os6",
    osNumber: 1479,
    plate: "DEF5G78",
    moto: "Honda CG 160 Titan",
    title: "Limpeza de bico, vela Iridium e filtro",
    tag: "Revisão",
    pri: "low",
    status: "done",
    due: -1,
    who: ["mp"],
    prog: 1,
    notes: 2,
    amount: 420,
  },
  {
    id: "os7",
    osNumber: 1480,
    plate: "JKL3M21",
    moto: "VW Golf TSI 1.4",
    title: "Retífica de cabeçote e troca de bomba d'água",
    tag: "Motor",
    pri: "high",
    status: "done",
    due: -2,
    who: ["rs"],
    prog: 1,
    notes: 7,
    amount: 3420,
  },
  {
    id: "os8",
    osNumber: 1493,
    plate: "MNO8P42",
    moto: "Yamaha MT-07",
    title: "Troca kit relação + par de pneus Michelin",
    tag: "Pneus",
    pri: "med",
    status: "todo",
    due: 4,
    who: ["cm", "mp"],
    prog: 0.2,
    notes: 1,
    amount: 1980,
  },
  {
    id: "os9",
    osNumber: 1486,
    plate: "RST6U91",
    moto: "Mercedes-Benz Actros",
    title: "Scanner eletrônica diesel + bateria 150Ah",
    tag: "Elétrica",
    pri: "med",
    status: "review",
    due: 1,
    who: ["la"],
    prog: 0.88,
    notes: 3,
    amount: 2740,
  },
  {
    id: "os10",
    osNumber: 1474,
    plate: "UVW1X55",
    moto: "Fiat Strada 1.4",
    title: "Revisão suspensão dianteira + balanceamento",
    tag: "Revisão",
    pri: "low",
    status: "done",
    due: -3,
    who: ["bg"],
    prog: 1,
    notes: 2,
    amount: 890,
  },
];

const SEED_YARD_MINI: ActiveBench[] = [
  { id: "y1", plate: "BRA2E19", moto: "Toyota Corolla 2.0", service: "Correia dentada + alinhamento", due: 0, tone: "orange" },
  { id: "y2", plate: "FGH4J56", moto: "Volvo FH 540", service: "Freio a ar + cuíca traseira", due: 1, tone: "teal" },
  { id: "y3", plate: "KLM7N89", moto: "Honda CB 500F", service: "Estator (aguardando peça)", due: 2, tone: "amber" },
  { id: "y4", plate: "PQR2S34", moto: "Jeep Compass 2.0", service: "Revisão 60 mil km", due: 0, tone: "blue" },
  { id: "y5", plate: "XYZ9W10", moto: "Scania R450 Highline", service: "Filtros diesel + óleo 15W40", due: 3, tone: "violet" },
];

const SEED_BENCH_TEAM: BenchMember[] = [
  { id: "m1", name: "Carlos Mendes", role: "Mecânico-Chefe", tint: "#FFD7C7", service: "OS #1482 · Corolla 2.0", state: "prog" },
  { id: "m2", name: "Rafael Souza", role: "Motor & Diesel", tint: "#D1FAE5", service: "OS #1485 · Volvo FH 540", state: "prog" },
  { id: "m3", name: "Lucas Almeida", role: "Elétrica", tint: "#DBEAFE", service: "OS #1486 · MB Actros", state: "done" },
  { id: "m4", name: "Bruno Gomes", role: "Freios & Pneus", tint: "#EDE9FE", service: "OS #1493 · MT-07", state: "pend" },
];

const EVENTS: CalEvent[] = [
  { d: 0, from: "09:30", to: "11:00", title: "Entrega Jeep Compass · Revisão 60k", plate: "PQR2S34", kind: "entrega", who: ["cm", "jr"] },
  { d: 0, from: "15:00", to: "16:30", title: "Entrega Toyota Corolla · Alinhamento", plate: "BRA2E19", kind: "entrega", who: ["cm"] },
  { d: 1, from: "10:00", to: "11:30", title: "Teste de freios Volvo FH 540", plate: "FGH4J56", kind: "revisao", who: ["rs", "cm"] },
  { d: 1, from: "14:00", to: "15:00", title: "Retorno frota MB Actros", plate: "RST6U91", kind: "retorno", who: ["la", "jr"] },
  { d: 2, from: "08:30", to: "09:30", title: "Recebimento estator Honda CB 500F", plate: "KLM7N89", kind: "pecas", who: ["la"] },
  { d: 3, from: "11:00", to: "13:00", title: "Filtros e lubrificação Scania R450", plate: "XYZ9W10", kind: "diagnostico", who: ["bg", "mp"] },
  { d: 4, from: "16:00", to: "17:00", title: "Entrega Yamaha MT-07 · Relação", plate: "MNO8P42", kind: "entrega", who: ["cm", "mp"] },
  { d: -1, from: "17:00", to: "17:45", title: "CG 160 Titan entregue no caixa", plate: "DEF5G78", kind: "entrega", who: ["mp", "jr"] },
  { d: 6, from: "09:00", to: "10:30", title: "Revisão preventiva VW Polo TSI", plate: "HJK9B12", kind: "revisao", who: ["rs"] },
];

const NOTICES: Notice[] = [
  { id: "n1", who: "jr", verb: "aprovou pelo WhatsApp", what: "OS #1485 · Volvo FH 540", tail: "R$ 4.650", ago: "4m", unread: true, view: "tasks" },
  { id: "n2", who: "la", verb: "marcou", what: "OS #1486 · MB Actros", tail: "pronto para teste", ago: "26m", unread: true, view: "tasks" },
  { id: "n3", who: "cm", verb: "agendou entrega", what: "Toyota Corolla (BRA2E19)", tail: "para hoje 16h30", ago: "1h", unread: true, view: "calendar" },
];

const STATUSES: { id: Status; label: string; dot: string }[] = [
  { id: "todo", label: "Aberta / Peças", dot: "#D97706" },
  { id: "progress", label: "Em execução", dot: "var(--fy-700)" },
  { id: "review", label: "Teste final", dot: "#1D4ED8" },
  { id: "done", label: "Pronta / Entregue", dot: "#0F766E" },
];

const KINDS: Record<Kind, string> = {
  entrega: "Entrega",
  revisao: "Revisão",
  diagnostico: "Diagnóstico",
  pecas: "Peças",
  retorno: "Retorno",
};

const PRI_LABEL: Record<Pri, string> = { high: "Urgente", med: "Normal", low: "Baixa" };
const TAGS: Tag[] = ["Motor", "Revisão", "Elétrica", "Freios", "Pneus"];
const SWATCHES = [
  { name: "Laranja Oficina", hex: "#D83B0E" },
  { name: "Verde Pátio", hex: "#0F766E" },
  { name: "Azul Mercosul", hex: "#1D4ED8" },
  { name: "Âmbar Torque", hex: "#B45309" },
  { name: "Esmeralda Caixa", hex: "#15803D" },
];

const BARS: { d: string; full: string; v: number; count: number; kind: "plan" | "mid" | "light" | "dark" }[] = [
  { d: "D", full: "Domingo", v: 34, count: 3, kind: "plan" },
  { d: "S", full: "Segunda", v: 78, count: 9, kind: "mid" },
  { d: "T", full: "Terça", v: 64, count: 7, kind: "light" },
  { d: "Q", full: "Quarta", v: 94, count: 12, kind: "dark" },
  { d: "Q", full: "Quinta", v: 88, count: 11, kind: "mid" },
  { d: "S", full: "Sexta", v: 82, count: 10, kind: "plan" },
  { d: "S", full: "Sábado", v: 58, count: 6, kind: "plan" },
];

interface NavItem {
  id: View;
  label: string;
  icon: LucideIcon;
}

const NAV_GROUPS: { id: string; label: string; items: NavItem[] }[] = [
  {
    id: "menu",
    label: "Oficina",
    items: [
      { id: "dashboard", label: "Painel", icon: Gauge },
      { id: "tasks", label: "Ordens (Kanban)", icon: SquareCheckBig },
      { id: "calendar", label: "Entregas", icon: CalendarDays },
      { id: "analytics", label: "Financeiro", icon: CircleDollarSign },
      { id: "team", label: "Equipe", icon: Users },
    ],
  },
  {
    id: "general",
    label: "Sistema",
    items: [
      { id: "settings", label: "Aparência", icon: Settings },
      { id: "help", label: "Atalhos", icon: HelpCircle },
    ],
  },
];

/* ----------------------------------------------------------------- helpers */

const E_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const E_P4: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Referência determinística para evitar mismatch de hidratação SSR -> atualizado no cliente.
const BASE_DATE = new Date("2026-12-11T12:00:00");

const dayOffset = (base: Date, n: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
};
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseIso = (k: string) => new Date(`${k}T12:00:00`);
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86400000);
const fmtShort = new Intl.DateTimeFormat("pt-BR", { month: "short", day: "numeric" });
const fmtMonth = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const fmtDayLong = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long" });
const fmtFull = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const fmtBrl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const hms = (s: number) =>
  [s / 3600, (s % 3600) / 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, "0")).join(":");

function dueLabel(t: WorkOrderCard, today: Date) {
  const n = t.due;
  if (t.status === "done") return { text: fmtShort.format(dayOffset(today, n)), late: false };
  if (n < 0) return { text: `${-n}d atraso`, late: true };
  if (n === 0) return { text: "Hoje", late: true };
  if (n === 1) return { text: "Amanhã", late: false };
  return { text: `Em ${n}d`, late: false };
}

function moveOrder(list: WorkOrderCard[], id: string, status: Status, before: string | null) {
  const t = list.find((x) => x.id === id);
  if (!t) return list;
  const rest = list.filter((x) => x.id !== id);
  const nextProg = status === "done" ? 1 : status === "review" ? 0.9 : status === "progress" ? Math.max(t.prog, 0.5) : 0.15;
  const moved = { ...t, status, prog: nextProg };
  const at = before ? rest.findIndex((x) => x.id === before) : -1;
  if (at < 0) return [...rest, moved];
  return [...rest.slice(0, at), moved, ...rest.slice(at)];
}

/* ------------------------------------------------------------------ styles */

const STYLE = `
.fy-root{
  --fy-950:color-mix(in srgb,var(--fy-a) 44%,#0C0E11);
  --fy-800:color-mix(in srgb,var(--fy-a) 74%,#0C0E11);
  --fy-700:var(--fy-a);
  --fy-600:color-mix(in oklab,var(--fy-a) 88%,#fff);
  --fy-400:color-mix(in oklab,var(--fy-a) 62%,#fff);
  --fy-100:color-mix(in oklab,var(--fy-a) 12%,#fff);
  --background:#EDEDEA;
  --muted:#F5F5F2;
  --card:#FFFFFF;
  --card-foreground:#111318;
  --foreground:#111318;
  --muted-foreground:#5C6370;
  --border:#E0E2DE;
  --ring:var(--fy-600);
  --fy-faint:#6E7582;
  --fy-hatch:#98A0AD;
  --fy-text:var(--fy-800);
  --fy-mark:var(--fy-700);
  --fy-strong:var(--fy-950);
  --fy-line:color-mix(in srgb,var(--fy-a) 55%,#111318);
  --fy-soft:var(--fy-100);
  --fy-mark-bg:color-mix(in oklab,var(--fy-a) 16%,#fff);
  --fy-amber:#B45309;
  --fy-amber-bg:#FEF3C7;
  --fy-rose:#B91C1C;
  --fy-rose-bg:#FEE2E2;
  --fy-teal:#0F766E;
  --fy-teal-bg:#E6F7F4;
  --fy-shadow:0 1px 2px rgb(17 19 24/.04),0 10px 26px -14px rgb(17 19 24/.10);
  --fy-pop:0 0 0 1px var(--border),0 24px 60px -20px rgb(17 19 24/.28);
  --fy-deep:color-mix(in srgb,var(--fy-950) 64%,#000);
  --fy-swirl:color-mix(in srgb,var(--fy-400) 20%,transparent);
  font-family:var(--font-sans, "Space Grotesk", ui-sans-serif, system-ui, sans-serif);
  font-size:14px;
  line-height:1.45;
  color:var(--foreground);
  background:var(--background);
  font-variant-numeric:tabular-nums;
  -webkit-font-smoothing:antialiased;
  color-scheme:light;
}
.fy-root.fy-dark{
  --background:#090B0E;
  --muted:#0E1116;
  --card:#14181F;
  --card-foreground:#F2F4F7;
  --foreground:#F2F4F7;
  --muted-foreground:#98A1B0;
  --border:#232934;
  --fy-faint:#8B94A5;
  --fy-hatch:#4B5565;
  --fy-text:var(--fy-400);
  --fy-mark:var(--fy-400);
  --fy-strong:color-mix(in oklab,var(--fy-400) 40%,#F2F4F7);
  --fy-line:color-mix(in oklab,var(--fy-400) 60%,transparent);
  --fy-soft:color-mix(in oklab,var(--fy-a) 22%,#14181F);
  --fy-mark-bg:color-mix(in oklab,var(--fy-a) 36%,transparent);
  --fy-amber:#FBBF24;
  --fy-amber-bg:rgb(251 191 36/.14);
  --fy-rose:#FCA5A5;
  --fy-rose-bg:rgb(248 113 113/.14);
  --fy-teal:#2DD4BF;
  --fy-teal-bg:rgb(45 212 191/.14);
  --fy-shadow:0 1px 2px rgb(0 0 0/.3),0 14px 30px -16px rgb(0 0 0/.7);
  --fy-pop:0 0 0 1px var(--border),0 24px 60px -20px rgb(0 0 0/.82);
  color-scheme:dark;
}
.fy-root *,.fy-root *::before,.fy-root *::after{box-sizing:border-box}
.fy-mono{font-family:var(--font-mono, "JetBrains Mono", ui-monospace, monospace)}
.fy-focus:focus-visible{outline:none;box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--fy-600)}
.fy-scroll{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--fy-hatch) 50%,transparent) transparent}
.fy-primary{color:#fff;background:linear-gradient(180deg,var(--fy-700),var(--fy-950))}
.fy-primary:hover{background:linear-gradient(180deg,var(--fy-600),var(--fy-800))}
.fy-ghost{color:var(--foreground);background:var(--card);box-shadow:inset 0 0 0 1px var(--border)}
.fy-ghost:hover{background:var(--fy-soft);box-shadow:inset 0 0 0 1px var(--fy-line)}
.fy-chip{box-shadow:inset 0 0 0 1px var(--border)}.fy-chip:hover{background:var(--fy-soft);box-shadow:inset 0 0 0 1px var(--fy-line)}
.fy-hero{color:#fff;background:linear-gradient(135deg,var(--fy-700) 0%,var(--fy-950) 100%);box-shadow:0 16px 32px -18px color-mix(in srgb,var(--fy-950) 75%,transparent)}
.fy-hero::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(90% 80% at 100% 100%,color-mix(in srgb,var(--fy-400) 32%,transparent),transparent 62%)}
.fy-swirl{position:relative;isolation:isolate;overflow:hidden;color:#F8FAFC;background:var(--fy-deep)}
.fy-swirl::before{content:"";position:absolute;inset:-40%;z-index:-1;background:
  repeating-radial-gradient(circle at 80% 74%,transparent 0 13px,var(--fy-swirl) 14px 15px),
  radial-gradient(70% 60% at 88% 86%,var(--fy-700),transparent 70%),
  radial-gradient(60% 50% at 8% 0%,var(--fy-950),transparent 72%)}
.fy-hatch{background:repeating-linear-gradient(-45deg,var(--fy-hatch) 0 2.2px,transparent 2.2px 7.5px);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fy-hatch) 35%,transparent)}
.fy-grid{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr));
  grid-template-areas:"s1 s2" "s3 s4" "an an" "re re" "pr pr" "tm tm" "pg pg" "tr tr"}
.fy-side{display:contents}
@media (min-width:768px){.fy-grid{gap:14px;grid-template-areas:"s1 s2" "s3 s4" "an an" "re pr" "tm tm" "pg tr"}}
@media (min-width:1180px){
  .fy-grid{grid-template-columns:repeat(12,minmax(0,1fr));grid-template-areas:
    "s1 s1 s1 s2 s2 s2 s3 s3 s3 s4 s4 s4"
    "an an an an an an re re re sd sd sd"
    "tm tm tm tm tm pg pg pg pg sd sd sd"}
  .fy-side{display:flex;flex-direction:column;gap:14px;grid-area:sd;min-width:0}
  .fy-side>.fy-grow{flex:1}
}
.fy-kanban{display:grid;gap:12px;grid-template-columns:repeat(4,minmax(220px,1fr));align-items:start;overflow-x:auto;padding-bottom:6px}
@media (max-width:639px){.fy-kanban{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding-bottom:10px;-webkit-overflow-scrolling:touch}.fy-kanban>*{flex:0 0 84%;max-width:310px;scroll-snap-align:start}}
.fy-cal{display:grid;gap:12px;grid-template-columns:minmax(0,1fr);grid-template-areas:"month" "agenda" "next"}
@media (min-width:768px){.fy-cal{gap:14px;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"month month" "agenda next"}}
@media (min-width:1180px){.fy-cal{grid-template-columns:minmax(0,1.9fr) minmax(260px,1fr);grid-template-rows:auto 1fr;grid-template-areas:"month agenda" "month next"}}
.fy-tag-motor{color:#B8310B;background:#FFF1EB}
.fy-tag-revisao{color:#0F766E;background:#E6F7F4}
.fy-tag-eletrica{color:#1D4ED8;background:#DBEAFE}
.fy-tag-freios{color:#B45309;background:#FEF3C7}
.fy-tag-pneus{color:#6D28D9;background:#EDE9FE}
.fy-dark .fy-tag-motor{color:#FF9E75;background:rgb(255 107 53/.15)}
.fy-dark .fy-tag-revisao{color:#2DD4BF;background:rgb(45 212 191/.14)}
.fy-dark .fy-tag-eletrica{color:#93C5FD;background:rgb(96 165 250/.15)}
.fy-dark .fy-tag-freios{color:#FBBF24;background:rgb(251 191 36/.15)}
.fy-dark .fy-tag-pneus{color:#C4B5FD;background:rgb(167 139 250/.15)}
.fy-k-entrega{--c:var(--fy-teal)}
.fy-k-revisao{--c:#1D4ED8}
.fy-k-diagnostico{--c:var(--fy-700)}
.fy-k-pecas{--c:var(--fy-amber)}
.fy-k-retorno{--c:#7C3AED}
.fy-evt{color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}
`;

/* ----------------------------------------------------------------- helpers UI */

function Counter({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const [n, setN] = useState(value);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      mv.set(value);
      return;
    }
    const ctrl = animate(mv, value, { duration: 0.55, ease: E_OUT });
    return () => ctrl.stop();
  }, [mv, value, reduced]);

  useEffect(() => mv.on("change", (v) => setN(Math.round(v))), [mv]);

  return <>{n}</>;
}

function PlateBadge({ plate }: { plate: string }) {
  return (
    <span className="inline-flex flex-col overflow-hidden rounded-[4px] border border-slate-800 bg-white leading-none shadow-2xs shrink-0">
      <span className="flex h-[5px] items-center justify-center bg-[#1D4ED8] px-1">
        <span className="text-[4px] font-bold tracking-[0.14em] text-white">BR</span>
      </span>
      <span className="fy-mono px-1.5 py-[2px] text-[10px] font-bold tracking-wider text-slate-900">
        {plate}
      </span>
    </span>
  );
}

function AvatarBadge({ person, size = 24 }: { person: Mechanic; size?: number }) {
  return (
    <span
      title={`${person.name} · ${person.role}`}
      style={{ width: size, height: size, backgroundColor: person.tint }}
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/80 text-[10px] font-bold text-slate-900 shadow-2xs"
    >
      {initials(person.name)}
    </span>
  );
}

function PhyPassMark() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#0C0E11] text-white shadow-sm">
      <PhyPassLogo size={22} dotColor="#FF6B35" />
    </span>
  );
}

/* -------------------------------------------------------------- main widget */

export function FernlyDashboard({
  accent: initialAccent = "#D83B0E",
  workspaceName = "Apex Auto, Moto & Diesel",
  userName = "Marcos · Gerente",
  theme: initialTheme = "light",
  className = "",
}: FernlyDashboardProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  const [today, setToday] = useState<Date>(BASE_DATE);
  const [selectedIso, setSelectedIso] = useState<string>(() => iso(BASE_DATE));

  const [view, setView] = useState<View>("dashboard");
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [accent, setAccent] = useState<string>(initialAccent);
  const [orders, setOrders] = useState<WorkOrderCard[]>(SEED_ORDERS);
  const [yardMini, setYardMini] = useState<ActiveBench[]>(SEED_YARD_MINI);
  const [benchTeam, setBenchTeam] = useState<BenchMember[]>(SEED_BENCH_TEAM);
  const [notices, setNotices] = useState<Notice[]>(NOTICES);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [notifOpen, setNotifOpen] = useState(false);
  const [dialog, setDialog] = useState<DialogKind | null>(null);

  // Timer da bancada
  const [timerOn, setTimerOn] = useState(false);
  const [elapsed, setElapsed] = useState(1425); // 00:23:45
  useEffect(() => {
    if (!timerOn) return;
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerOn]);

  // Drag state do Kanban
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<Status | null>(null);

  // Novo item form states
  const [newMoto, setNewMoto] = useState("");
  const [newPlate, setNewPlate] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newTag, setNewTag] = useState<Tag>("Revisão");
  const [newPri, setNewPri] = useState<Pri>("med");
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("Mecânico");

  // Calendário selecionado
  const [calMonthOffset, setCalMonthOffset] = useState(0);

  // Atalho "/" no container de busca
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      setToday(d);
      setSelectedIso(iso(d));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Indicadores derivados em tempo real do Kanban
  const stats = useMemo(() => {
    const open = orders.filter((o) => o.status !== "done").length;
    const done = orders.filter((o) => o.status === "done").length;
    const prog = orders.filter((o) => o.status === "progress" || o.status === "review").length;
    const todo = orders.filter((o) => o.status === "todo").length;
    const revenue = orders.filter((o) => o.status === "done").reduce((sum, o) => sum + o.amount, 0) + 21800;
    return { open, done, prog, todo, total: orders.length, revenue };
  }, [orders]);

  const unreadCount = useMemo(() => notices.filter((n) => n.unread).length, [notices]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter === "mine" && !o.who.includes(ME)) return false;
      if (filter === "high" && o.pri !== "high") return false;
      if (filter === "week" && o.due > 5) return false;
      if (q) {
        const hay = `${o.osNumber} ${o.plate} ${o.moto} ${o.title} ${o.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, filter, search]);

  const calData = useMemo(() => {
    const refMonth = new Date(today.getFullYear(), today.getMonth() + calMonthOffset, 1, 12);
    const year = refMonth.getFullYear();
    const month = refMonth.getMonth();
    const firstDow = new Date(year, month, 1, 12).getDay();
    const daysInMonth = new Date(year, month + 1, 0, 12).getDate();
    const cells: { key: string; day: number; offset: number; events: CalEvent[] }[] = [];

    for (let i = 0; i < firstDow; i++) {
      cells.push({ key: `pad-${i}`, day: 0, offset: -999, events: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, month, d, 12);
      const off = daysBetween(today, dt);
      const dayEvents = EVENTS.filter((e) => e.d === off);
      cells.push({ key: iso(dt), day: d, offset: off, events: dayEvents });
    }
    return { label: fmtMonth.format(refMonth), cells };
  }, [today, calMonthOffset]);

  const selectedDayEvents = useMemo(() => {
    const d = parseIso(selectedIso);
    const off = daysBetween(today, d);
    return {
      dateLabel: fmtFull.format(d),
      events: EVENTS.filter((e) => e.d === off),
    };
  }, [selectedIso, today]);

  const upcomingEvents = useMemo(
    () => EVENTS.filter((e) => e.d >= 0).sort((a, b) => a.d - b.d).slice(0, 4),
    [],
  );

  function handleAdvanceOrder(id: string) {
    const chain: Record<Status, Status> = {
      todo: "progress",
      progress: "review",
      review: "done",
      done: "todo",
    };
    setOrders((prev) => {
      const target = prev.find((o) => o.id === id);
      if (!target) return prev;
      return moveOrder(prev, id, chain[target.status], null);
    });
  }

  function handleCreateOrder(e: FormEvent) {
    e.preventDefault();
    const moto = newMoto.trim() || "Toyota Corolla 2.0";
    const plate = (newPlate.trim().toUpperCase().replace(/[^A-Z0-9]/g, "") || "QWE8R12").slice(0, 7);
    const title = newTitle.trim() || "Revisão geral e diagnóstico";
    const created: WorkOrderCard = {
      id: `os-${Date.now()}`,
      osNumber: 1494 + orders.length,
      plate,
      moto,
      title,
      tag: newTag,
      pri: newPri,
      status: "todo",
      due: 2,
      who: [ME],
      prog: 0.1,
      notes: 1,
      amount: 550,
    };
    setOrders((prev) => [created, ...prev]);
    setYardMini((prev) => [
      { id: created.id, plate, moto, service: title, due: 2, tone: "orange" },
      ...prev.slice(0, 4),
    ]);
    setNewMoto("");
    setNewPlate("");
    setNewTitle("");
    setDialog(null);
    setView("tasks");
  }

  function handleCreateMember(e: FormEvent) {
    e.preventDefault();
    const name = newMemberName.trim();
    if (!name) return;
    const role = newMemberRole.trim() || "Mecânico";
    const tint = "#FFE4D6";
    setBenchTeam((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, name, role, tint, service: "Disponível na bancada", state: "pend" },
    ]);
    setNewMemberName("");
    setDialog(null);
    setView("team");
  }

  function cycleBenchState(id: string) {
    const next: Record<BenchMember["state"], BenchMember["state"]> = {
      pend: "prog",
      prog: "done",
      done: "pend",
    };
    setBenchTeam((prev) => prev.map((m) => (m.id === id ? { ...m, state: next[m.state] } : m)));
  }

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      <div
        className={`fy-root ${theme === "dark" ? "fy-dark" : ""} rounded-[22px] border border-[var(--border)] shadow-2xl overflow-hidden ${className}`}
        style={{ "--fy-a": accent } as CSSProperties}
      >
        <style>{STYLE}</style>

        <div className="flex min-h-[680px] flex-col lg:flex-row">
          {/* Sidebar esquerda */}
          <aside className="flex shrink-0 flex-col justify-between border-b border-[var(--border)] bg-[var(--card)] p-4 lg:w-[228px] lg:border-b-0 lg:border-r">
            <div>
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2.5 min-w-0">
                  <PhyPassMark />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold tracking-tight text-[var(--foreground)]">
                      {workspaceName}
                    </div>
                    <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                      ERP · Pátio & Bancada
                    </div>
                  </div>
                </div>
              </div>

              <IconBar
                value={view}
                onValueChange={(next) => {
                  if (next) setView(next as View);
                }}
                className="mt-5 w-full flex-col items-start gap-4 [--ic-accent:var(--fy-soft)] [--ic-accent-foreground:var(--fy-strong)] [--ic-muted:var(--muted)] [--ic-muted-foreground:var(--muted-foreground)] [--ic-foreground:var(--foreground)] [--ic-ring:var(--fy-600)] dark:[--ic-accent:var(--fy-soft)] dark:[--ic-accent-foreground:var(--fy-strong)] dark:[--ic-muted:var(--muted)] dark:[--ic-muted-foreground:var(--muted-foreground)] dark:[--ic-foreground:var(--foreground)]"
              >
                {NAV_GROUPS.map((group) => (
                  <div key={group.id} className="w-full">
                    <div className="flex items-center justify-between px-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--fy-faint)]">
                        {group.label}
                      </span>
                      {group.id === "menu" && (
                        <span className="hidden text-[9px] font-medium text-[var(--fy-faint)] lg:inline">
                          passe o mouse
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                      {group.items.map((item) => {
                        const active = view === item.id;
                        return (
                          <IconBarItem
                            key={item.id}
                            value={item.id}
                            icon={item.icon}
                            label={item.id === "tasks" ? `Ordens (${stats.open})` : item.label}
                            className={
                              active
                                ? "border border-[var(--fy-line)]/45 bg-[var(--fy-soft)] text-[var(--fy-strong)] font-semibold shadow-sm"
                                : "border border-[var(--border)] bg-[var(--muted)]/90 text-[var(--foreground)]/80 hover:border-[var(--fy-600)]/55 hover:bg-[var(--fy-soft)]/70"
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </IconBar>
            </div>

            {/* Cartão promocional PWA / Mobile */}
            <div className="fy-swirl mt-6 hidden rounded-[16px] p-4 lg:block">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                <Wrench className="h-3.5 w-3.5" />
                <span>App na oficina</span>
              </div>
              <p className="mt-1.5 text-[13px] font-semibold leading-snug text-white">
                Kanban na TV e fotos direto do celular
              </p>
              <a
                href="https://phy.phyclop.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-[10px] bg-white px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-white/90"
              >
                Abrir sistema
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>

          {/* Área principal */}
          <div className="flex min-w-0 flex-1 flex-col bg-[var(--muted)]">
            {/* Barra superior */}
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3 sm:px-6">
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fy-faint)]" />
                <input
                  ref={searchRef}
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    if (e.target.value && view !== "tasks") setView("tasks");
                  }}
                  placeholder="Buscar placa, OS ou veículo..."
                  aria-label="Buscar por placa, OS ou modelo de veículo"
                  className="fy-focus w-full rounded-[11px] border border-[var(--border)] bg-[var(--muted)] py-1.5 pl-9 pr-4 text-[13px] text-[var(--foreground)] placeholder:text-[var(--fy-faint)] sm:pr-10"
                />
                <span className="fy-mono pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--fy-faint)] sm:inline-block">
                  /
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                  className="fy-focus fy-ghost inline-flex h-9 w-9 items-center justify-center rounded-[11px] cursor-pointer"
                  aria-label={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
                  title="Alternar tema claro e escuro"
                >
                  {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotifOpen((o) => !o)}
                    className="fy-focus fy-ghost relative inline-flex h-9 w-9 items-center justify-center rounded-[11px] cursor-pointer"
                    aria-label="Notificações da oficina"
                  >
                    <Bell className="h-4 w-4" />
                    {unreadCount > 0 && (
                      <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--fy-700)]" />
                    )}
                  </button>

                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: E_OUT }}
                        style={{ boxShadow: "var(--fy-pop)" }}
                        className="absolute right-0 top-11 z-40 w-80 rounded-[16px] bg-[var(--card)] p-3"
                      >
                        <div className="flex items-center justify-between px-1 pb-2 border-b border-[var(--border)]">
                          <span className="text-[12px] font-bold text-[var(--foreground)]">
                            Atualizações da oficina
                          </span>
                          <button
                            type="button"
                            onClick={() => setNotices((ns) => ns.map((n) => ({ ...n, unread: false })))}
                            className="text-[11px] font-semibold text-[var(--fy-text)] hover:underline cursor-pointer"
                          >
                            Marcar lidas
                          </button>
                        </div>
                        <div className="mt-2 space-y-1.5">
                          {notices.map((n) => {
                            const who = MECHANICS.find((m) => m.id === n.who) ?? MECHANICS[0];
                            return (
                              <button
                                key={n.id}
                                type="button"
                                onClick={() => {
                                  setNotices((ns) =>
                                    ns.map((x) => (x.id === n.id ? { ...x, unread: false } : x)),
                                  );
                                  setView(n.view);
                                  setNotifOpen(false);
                                }}
                                className="flex w-full items-start gap-2.5 rounded-[11px] p-2 text-left transition hover:bg-[var(--muted)] cursor-pointer"
                              >
                                <AvatarBadge person={who} size={26} />
                                <div className="min-w-0 flex-1 text-[12px]">
                                  <p className="text-[var(--foreground)]">
                                    <strong>{who.name.split(" ")[0]}</strong> {n.verb}{" "}
                                    <span className="font-semibold">{n.what}</span>{" "}
                                    {n.tail && <span className="text-[var(--muted-foreground)]">· {n.tail}</span>}
                                  </p>
                                  <span className="text-[10px] text-[var(--fy-faint)]">há {n.ago}</span>
                                </div>
                                {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--fy-700)]" />}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] py-1 pl-1.5 pr-3 sm:flex">
                  <AvatarBadge person={MECHANICS[0]} size={24} />
                  <span className="text-[12px] font-semibold text-[var(--foreground)]">{userName}</span>
                </div>
              </div>
            </header>

            {/* Conteúdo com transição fluida */}
            <main className="fy-scroll flex-1 overflow-y-auto p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {view === "dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <DashboardContent
                      stats={stats}
                      yardMini={yardMini}
                      benchTeam={benchTeam}
                      timerOn={timerOn}
                      elapsed={elapsed}
                      today={today}
                      uid={uid}
                      onToggleTimer={() => setTimerOn((v) => !v)}
                      onResetTimer={() => {
                        setTimerOn(false);
                        setElapsed(0);
                      }}
                      onCycleBenchState={cycleBenchState}
                      onNavigate={setView}
                      onOpenOrderDialog={() => setDialog("order")}
                    />
                  </motion.div>
                )}

                {view === "tasks" && (
                  <motion.div
                    key="tasks"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <KanbanContent
                      orders={filteredOrders}
                      filter={filter}
                      today={today}
                      dragId={dragId}
                      dragOverCol={dragOverCol}
                      uid={uid}
                      onFilterChange={setFilter}
                      onDragStart={setDragId}
                      onDragEnd={() => {
                        setDragId(null);
                        setDragOverCol(null);
                      }}
                      onDragOverCol={setDragOverCol}
                      onDropCol={(status) => {
                        if (dragId) {
                          setOrders((prev) => moveOrder(prev, dragId, status, null));
                        }
                        setDragId(null);
                        setDragOverCol(null);
                      }}
                      onAdvance={handleAdvanceOrder}
                      onOpenNew={() => setDialog("order")}
                    />
                  </motion.div>
                )}

                {view === "calendar" && (
                  <motion.div
                    key="calendar"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <CalendarContent
                      today={today}
                      monthLabel={calData.label}
                      cells={calData.cells}
                      selectedIso={selectedIso}
                      selectedDay={selectedDayEvents}
                      upcoming={upcomingEvents}
                      onPrevMonth={() => setCalMonthOffset((m) => m - 1)}
                      onNextMonth={() => setCalMonthOffset((m) => m + 1)}
                      onToday={() => {
                        setCalMonthOffset(0);
                        setSelectedIso(iso(today));
                      }}
                      onSelectIso={setSelectedIso}
                    />
                  </motion.div>
                )}

                {view === "analytics" && (
                  <motion.div
                    key="analytics"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <FinanceContent stats={stats} orders={orders} />
                  </motion.div>
                )}

                {view === "team" && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <TeamContent
                      benchTeam={benchTeam}
                      onCycle={cycleBenchState}
                      onOpenAdd={() => setDialog("member")}
                    />
                  </motion.div>
                )}

                {view === "settings" && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <SettingsContent
                      theme={theme}
                      accent={accent}
                      onTheme={setTheme}
                      onAccent={setAccent}
                    />
                  </motion.div>
                )}

                {view === "help" && (
                  <motion.div
                    key="help"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: E_OUT }}
                  >
                    <HelpContent />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </div>
        </div>

        {/* Modal rápido (+ Nova OS / + Mecânico) */}
        <AnimatePresence>
          {dialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
              onClick={() => setDialog(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 6 }}
                transition={{ duration: 0.18, ease: E_OUT }}
                style={{ boxShadow: "var(--fy-pop)" }}
                className="w-full max-w-md rounded-[18px] bg-[var(--card)] p-5"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                  <h3 className="text-[16px] font-bold text-[var(--foreground)]">
                    {dialog === "order" ? "Abrir nova Ordem de Serviço" : "Adicionar mecânico na bancada"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="rounded-lg p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)] cursor-pointer"
                    aria-label="Fechar janela"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {dialog === "order" ? (
                  <form onSubmit={handleCreateOrder} className="mt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                          Placa Mercosul
                        </label>
                        <input
                          value={newPlate}
                          onChange={(e) => setNewPlate(e.target.value)}
                          placeholder="ABC1D23"
                          className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] uppercase text-[var(--foreground)]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                          Modelo do veículo
                        </label>
                        <input
                          value={newMoto}
                          onChange={(e) => setNewMoto(e.target.value)}
                          placeholder="Ex.: Corolla 2.0, CB 500F ou FH 540"
                          className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                        Serviço principal
                      </label>
                      <input
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Ex.: Troca de óleo + filtros + revisão de freios"
                        className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                          Especialidade
                        </label>
                        <select
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value as Tag)}
                          className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                        >
                          {TAGS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                          Prioridade
                        </label>
                        <select
                          value={newPri}
                          onChange={(e) => setNewPri(e.target.value as Pri)}
                          className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                        >
                          <option value="high">Urgente</option>
                          <option value="med">Normal</option>
                          <option value="low">Baixa</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDialog(null)}
                        className="fy-ghost rounded-[11px] px-4 py-2 text-[13px] font-semibold cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="fy-primary rounded-[11px] px-4 py-2 text-[13px] font-semibold cursor-pointer"
                      >
                        Criar OS no Kanban
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleCreateMember} className="mt-4 space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                        Nome do colaborador
                      </label>
                      <input
                        value={newMemberName}
                        onChange={(e) => setNewMemberName(e.target.value)}
                        placeholder="Ex.: Thiago Ferreira"
                        required
                        className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--muted-foreground)]">
                        Função na oficina
                      </label>
                      <input
                        value={newMemberRole}
                        onChange={(e) => setNewMemberRole(e.target.value)}
                        placeholder="Mecânico"
                        className="fy-focus mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[13px] text-[var(--foreground)]"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDialog(null)}
                        className="fy-ghost rounded-[11px] px-4 py-2 text-[13px] font-semibold cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="fy-primary rounded-[11px] px-4 py-2 text-[13px] font-semibold cursor-pointer"
                      >
                        Adicionar à bancada
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

/* ---------------------------------------------------------------- views */

function DashboardContent({
  stats,
  yardMini,
  benchTeam,
  timerOn,
  elapsed,
  today,
  uid,
  onToggleTimer,
  onResetTimer,
  onCycleBenchState,
  onNavigate,
  onOpenOrderDialog,
}: {
  stats: { open: number; done: number; prog: number; todo: number; total: number; revenue: number };
  yardMini: ActiveBench[];
  benchTeam: BenchMember[];
  timerOn: boolean;
  elapsed: number;
  today: Date;
  uid: string;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onCycleBenchState: (id: string) => void;
  onNavigate: Dispatch<SetStateAction<View>>;
  onOpenOrderDialog: () => void;
}) {
  const [hoverBar, setHoverBar] = useState<number | null>(null);
  const pctDone = Math.round((stats.done / Math.max(1, stats.total)) * 100);
  const pctProg = Math.round((stats.prog / Math.max(1, stats.total)) * 100);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
            Painel do Pátio
          </h2>
          <p className="text-[13px] text-[var(--muted-foreground)]">
            Acompanhe ordens ativas, entregas do dia e produtividade das rampas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenOrderDialog}
            className="fy-focus fy-primary inline-flex items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[13px] font-semibold cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nova OS
          </button>
          <button
            type="button"
            onClick={() => onNavigate("tasks")}
            className="fy-focus fy-ghost inline-flex items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[13px] font-semibold cursor-pointer"
          >
            <Kanban className="h-4 w-4" />
            Abrir Kanban
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="fy-grid">
        {/* s1 Hero KPI */}
        <motion.button
          type="button"
          onClick={() => onNavigate("tasks")}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: E_OUT }}
          style={{ gridArea: "s1" }}
          className="fy-focus fy-hero relative flex flex-col justify-between rounded-[18px] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-white/85">OS em Aberto</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="fy-mono mt-3 text-[34px] font-bold leading-none tracking-tight text-white">
            <Counter value={stats.open} />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-white/85">
            <span className="rounded-md bg-white/18 px-1.5 py-0.5 font-semibold">Ao vivo</span>
            <span>Motos no pátio hoje</span>
          </div>
        </motion.button>

        {/* s2 */}
        <motion.button
          type="button"
          onClick={() => onNavigate("tasks")}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: E_OUT }}
          style={{ gridArea: "s2", boxShadow: "var(--fy-shadow)" }}
          className="fy-focus flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">Finalizadas</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--foreground)]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="fy-mono mt-3 text-[34px] font-bold leading-none tracking-tight text-[var(--foreground)]">
            <Counter value={stats.done} />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span className="rounded-md bg-[var(--fy-teal-bg)] px-1.5 py-0.5 font-semibold text-[var(--fy-teal)]">
              Entregues
            </span>
            <span>No caixa do mês</span>
          </div>
        </motion.button>

        {/* s3 */}
        <motion.button
          type="button"
          onClick={() => onNavigate("tasks")}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: E_OUT }}
          style={{ gridArea: "s3", boxShadow: "var(--fy-shadow)" }}
          className="fy-focus flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">Em Execução</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--foreground)]">
              <Wrench className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="fy-mono mt-3 text-[34px] font-bold leading-none tracking-tight text-[var(--foreground)]">
            <Counter value={stats.prog} />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span className="rounded-md bg-[var(--fy-soft)] px-1.5 py-0.5 font-semibold text-[var(--fy-text)]">
              Na rampa
            </span>
            <span>Bancadas ativas</span>
          </div>
        </motion.button>

        {/* s4 */}
        <motion.button
          type="button"
          onClick={() => onNavigate("tasks")}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: E_OUT }}
          style={{ gridArea: "s4", boxShadow: "var(--fy-shadow)" }}
          className="fy-focus flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">Aguard. Peça</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--foreground)]">
              <ClipboardList className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="fy-mono mt-3 text-[34px] font-bold leading-none tracking-tight text-[var(--foreground)]">
            <Counter value={stats.todo} />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span className="rounded-md bg-[var(--fy-amber-bg)] px-1.5 py-0.5 font-semibold text-[var(--fy-amber)]">
              Fila / Peças
            </span>
            <span>Aguardando balcão</span>
          </div>
        </motion.button>

        {/* an Ritmo semanal da oficina */}
        <section
          style={{ gridArea: "an", boxShadow: "var(--fy-shadow)" }}
          className="flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-bold text-[var(--foreground)]">Ritmo de Entregas</h3>
              <p className="text-[11px] text-[var(--muted-foreground)]">
                Passe o cursor nas barras para ver o fluxo diário
              </p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--muted-foreground)]">
              Esta semana
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-2.5 h-[132px]">
            {BARS.map((b, i) => {
              const active = hoverBar === i;
              const barStyle =
                b.kind === "plan"
                  ? "fy-hatch"
                  : b.kind === "dark"
                  ? "fy-hero"
                  : b.kind === "mid"
                  ? "bg-[var(--fy-600)]"
                  : "bg-[var(--fy-400)]";
              return (
                <button
                  key={`${b.full}-${i}`}
                  type="button"
                  onMouseEnter={() => setHoverBar(i)}
                  onMouseLeave={() => setHoverBar(null)}
                  onFocus={() => setHoverBar(i)}
                  onBlur={() => setHoverBar(null)}
                  className="group relative flex h-full flex-col items-center justify-end gap-2 outline-none cursor-pointer"
                  aria-label={`${b.full}: ${b.count} veículos (${b.v}%)`}
                >
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 3 }}
                        transition={{ duration: 0.14 }}
                        className="pointer-events-none absolute -top-7 z-20 whitespace-nowrap rounded-lg bg-[var(--foreground)] px-2 py-0.5 text-[10px] font-bold text-[var(--card)] shadow-md"
                      >
                        {b.count} OS · {b.v}%
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${b.v}%` }}
                    transition={{ duration: 0.55, delay: i * 0.04, ease: E_P4 }}
                    className={`w-full max-w-[34px] rounded-full transition-transform group-hover:scale-x-105 ${barStyle}`}
                  />
                  <span className="text-[11px] font-semibold text-[var(--muted-foreground)]">{b.d}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* re Próxima entrega */}
        <section
          style={{ gridArea: "re", boxShadow: "var(--fy-shadow)" }}
          className="flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-bold text-[var(--foreground)]">Entrega de Hoje</h3>
              <PlateBadge plate="BRA2E19" />
            </div>
            <p className="mt-3 text-[15px] font-bold leading-snug text-[var(--foreground)]">
              Toyota Corolla 2.0 · Correia dentada e alinhamento
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--muted-foreground)]">
              <Clock className="h-3.5 w-3.5 text-[var(--fy-700)]" />
              Retirada prevista às 16h30 · Rafael Costa
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("calendar")}
            className="fy-focus fy-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[12px] py-2.5 text-[13px] font-semibold cursor-pointer"
          >
            <CalendarDays className="h-4 w-4" />
            Ver agenda de entregas
          </button>
        </section>

        {/* sd: Lista rápida de veículos no pátio + Swirl Cronômetro */}
        <div className="fy-side">
          <section
            style={{ gridArea: "pr", boxShadow: "var(--fy-shadow)" }}
            className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[14px] font-bold text-[var(--foreground)]">Veículos no Pátio</h3>
              <button
                type="button"
                onClick={onOpenOrderDialog}
                className="fy-chip inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                Nova
              </button>
            </div>
            <div className="space-y-2">
              {yardMini.map((y) => (
                <button
                  key={y.id}
                  type="button"
                  onClick={() => onNavigate("tasks")}
                  className="flex w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[12px] p-2 text-left transition hover:bg-[var(--muted)] cursor-pointer sm:flex-nowrap sm:justify-between sm:p-1.5"
                >
                  <div className="order-1">
                    <PlateBadge plate={y.plate} />
                  </div>
                  <div className="order-3 min-w-0 basis-full sm:order-2 sm:basis-auto sm:flex-1">
                    <div className="truncate text-[12px] font-semibold text-[var(--foreground)]">
                      {y.moto}
                    </div>
                    <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                      {y.service}
                    </div>
                  </div>
                  <span className="fy-mono order-2 ml-auto shrink-0 text-[10px] font-semibold text-[var(--muted-foreground)] sm:order-3 sm:ml-0">
                    {y.due === 0 ? "Hoje" : `+${y.due}d`}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Card Swirl de Cronômetro da Bancada */}
          <section style={{ gridArea: "tr" }} className="fy-swirl fy-grow flex flex-col justify-between rounded-[18px] p-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-white/80">Cronômetro da Rampa 2</span>
              {timerOn && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Rodando
                </span>
              )}
            </div>

            <div className="my-3">
              <div className="fy-mono text-[32px] font-bold tracking-tight text-white">
                {hms(elapsed)}
              </div>
              <p className="text-[11px] text-white/75">OS #1485 · Yamaha MT-07 (Embreagem)</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTimer}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[11px] bg-white px-3 py-2 text-[12px] font-bold text-slate-950 transition hover:bg-white/90 cursor-pointer"
              >
                {timerOn ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerOn ? "Pausar serviço" : "Iniciar tempo"}
              </button>
              <button
                type="button"
                onClick={onResetTimer}
                aria-label="Zerar cronômetro"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[11px] bg-white/15 text-white transition hover:bg-white/25 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>
        </div>

        {/* tm Equipe na Bancada */}
        <section
          style={{ gridArea: "tm", boxShadow: "var(--fy-shadow)" }}
          className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[14px] font-bold text-[var(--foreground)]">Equipe na Bancada</h3>
              <p className="text-[11px] text-[var(--muted-foreground)]">
                Clique na pílula de status para simular atualização
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("team")}
              className="fy-chip rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] cursor-pointer"
            >
              Ver equipe
            </button>
          </div>

          <div className="space-y-2.5">
            {benchTeam.map((m) => {
              const badge =
                m.state === "done"
                  ? { txt: "Finalizada", cls: "bg-[var(--fy-teal-bg)] text-[var(--fy-teal)]" }
                  : m.state === "prog"
                  ? { txt: "Na rampa", cls: "bg-[var(--fy-soft)] text-[var(--fy-text)]" }
                  : { txt: "Aguardando", cls: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]" };
              return (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-3 rounded-[12px] p-1.5 transition hover:bg-[var(--muted)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AvatarBadge
                      person={{ id: m.id, name: m.name, role: m.role, tint: m.tint }}
                      size={30}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-[var(--foreground)]">
                        {m.name}
                      </div>
                      <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                        {m.service}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCycleBenchState(m.id)}
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-80 cursor-pointer ${badge.cls}`}
                  >
                    {badge.txt}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* pg Progresso das OS / Donut */}
        <section
          style={{ gridArea: "pg", boxShadow: "var(--fy-shadow)" }}
          className="flex flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-[var(--foreground)]">Andamento das OS</h3>
            <span className="fy-mono text-[11px] font-semibold text-[var(--fy-text)]">
              {fmtBrl.format(stats.revenue)} mês
            </span>
          </div>

          <div className="my-3 flex items-center justify-center">
            <div className="relative h-[136px] w-[136px]">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <defs>
                  <pattern
                    id={`hatch-${uid}`}
                    width="6"
                    height="6"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line x1="0" y1="0" x2="0" y2="6" stroke="var(--fy-hatch)" strokeWidth="2" />
                  </pattern>
                </defs>
                <circle cx="60" cy="60" r="46" fill="none" stroke={`url(#hatch-${uid})`} strokeWidth="14" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="var(--fy-600)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={289}
                  initial={{ strokeDashoffset: 289 }}
                  animate={{ strokeDashoffset: 289 - (289 * Math.min(100, pctDone + pctProg)) / 100 }}
                  transition={{ duration: 0.7, ease: E_OUT }}
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="var(--fy-950)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={289}
                  initial={{ strokeDashoffset: 289 }}
                  animate={{ strokeDashoffset: 289 - (289 * pctDone) / 100 }}
                  transition={{ duration: 0.85, ease: E_OUT }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="fy-mono text-[26px] font-bold leading-none text-[var(--foreground)]">
                  {pctDone}%
                </span>
                <span className="mt-1 text-[10px] font-medium text-[var(--muted-foreground)]">
                  Concluídas
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--fy-950)]" />
              Entregues ({stats.done})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--fy-600)]" />
              Na rampa ({stats.prog})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="fy-hatch inline-block h-2.5 w-2.5 rounded-full" />
              Peças ({stats.todo})
            </span>
          </div>
        </section>
      </div>

      {/* Hint rápido sobre interação */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-[12px] text-[var(--muted-foreground)]">
        <span>
          Experimente arrastar ou avançar um veículo no <strong className="text-[var(--foreground)]">Quadro Kanban</strong> — os números acima mudam na hora.
        </span>
        <span className="fy-mono text-[11px] text-[var(--fy-text)]">
          Data base: {fmtShort.format(today)}
        </span>
      </div>
    </div>
  );
}

function KanbanContent({
  orders,
  filter,
  today,
  dragId,
  dragOverCol,
  uid,
  onFilterChange,
  onDragStart,
  onDragEnd,
  onDragOverCol,
  onDropCol,
  onAdvance,
  onOpenNew,
}: {
  orders: WorkOrderCard[];
  filter: TaskFilter;
  today: Date;
  dragId: string | null;
  dragOverCol: Status | null;
  uid: string;
  onFilterChange: (f: TaskFilter) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDragOverCol: (col: Status) => void;
  onDropCol: (col: Status) => void;
  onAdvance: (id: string) => void;
  onOpenNew: () => void;
}) {
  const filters: { id: TaskFilter; label: string }[] = [
    { id: "all", label: "Todas" },
    { id: "mine", label: "Minhas OS" },
    { id: "high", label: "Urgentes" },
    { id: "week", label: "Esta semana" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
            Quadro Kanban da Oficina
          </h2>
          <p className="text-[13px] text-[var(--muted-foreground)]">
            Arraste a OS para outra coluna ou clique em <strong className="text-[var(--foreground)]">Avançar</strong> para testar.
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="flex max-w-full items-center overflow-x-auto rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-1">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onFilterChange(f.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-[9px] px-2.5 py-1 text-[12px] font-semibold transition cursor-pointer ${
                    active ? "text-[var(--fy-strong)]" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`fy-kflt-${uid}`}
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-[9px] bg-[var(--fy-soft)]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenNew}
            className="fy-focus fy-primary inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[12px] px-3 py-2 text-[12px] font-semibold cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Nova OS
          </button>
        </div>
      </div>

      <div className="fy-kanban fy-scroll">
        {STATUSES.map((col) => {
          const colCards = orders.filter((o) => o.status === col.id);
          const isOver = dragOverCol === col.id;
          return (
            <div
              key={col.id}
              onDragOver={(e) => {
                e.preventDefault();
                onDragOverCol(col.id);
              }}
              onDrop={() => onDropCol(col.id)}
              className={`flex min-h-[380px] flex-col rounded-[16px] border p-3 transition-colors ${
                isOver
                  ? "border-[var(--fy-700)] bg-[var(--fy-soft)]"
                  : "border-[var(--border)] bg-[var(--card)]/70"
              }`}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: col.dot }}
                  />
                  <span className="text-[13px] font-bold text-[var(--foreground)]">
                    {col.label}
                  </span>
                </div>
                <span className="fy-mono rounded-full bg-[var(--muted)] px-2 py-0.5 text-[11px] font-bold text-[var(--muted-foreground)]">
                  {colCards.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {colCards.map((card) => {
                  const due = dueLabel(card, today);
                  const tagCls =
                    card.tag === "Motor"
                      ? "fy-tag-motor"
                      : card.tag === "Revisão"
                      ? "fy-tag-revisao"
                      : card.tag === "Elétrica"
                      ? "fy-tag-eletrica"
                      : card.tag === "Freios"
                      ? "fy-tag-freios"
                      : "fy-tag-pneus";
                  return (
                    <motion.div
                      key={card.id}
                      layout
                      draggable
                      onDragStart={() => onDragStart(card.id)}
                      onDragEnd={onDragEnd}
                      whileHover={{ y: -2 }}
                      style={{ boxShadow: "var(--fy-shadow)" }}
                      className={`cursor-grab active:cursor-grabbing rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-3.5 transition ${
                        dragId === card.id ? "opacity-50" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${tagCls}`}>
                          {card.tag}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--muted-foreground)]">
                          <Flag
                            className={`h-3 w-3 ${
                              card.pri === "high" ? "text-[var(--fy-rose)]" : "text-[var(--fy-faint)]"
                            }`}
                          />
                          {PRI_LABEL[card.pri]}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center gap-2">
                        <PlateBadge plate={card.plate} />
                        <span className="truncate text-[12px] font-bold text-[var(--foreground)]">
                          {card.moto}
                        </span>
                      </div>

                      <p className="mt-1.5 text-[12px] leading-snug text-[var(--muted-foreground)]">
                        <strong className="fy-mono text-[var(--fy-text)]">#{card.osNumber}</strong>{" "}
                        {card.title}
                      </p>

                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.round(card.prog * 100)}%`,
                            backgroundColor: "var(--fy-700)",
                          }}
                        />
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                        <div className="flex -space-x-1.5">
                          {card.who.map((wid) => {
                            const m = MECHANICS.find((x) => x.id === wid);
                            return m ? <AvatarBadge key={wid} person={m} size={22} /> : null;
                          })}
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-semibold">
                          <span className="inline-flex items-center gap-0.5 text-[var(--muted-foreground)]">
                            <MessageSquare className="h-3 w-3" />
                            {card.notes}
                          </span>
                          <span
                            className={`fy-mono whitespace-nowrap ${
                              due.late ? "text-[var(--fy-rose)]" : "text-[var(--muted-foreground)]"
                            }`}
                          >
                            {due.text}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdvance(card.id)}
                            className="shrink-0 whitespace-nowrap rounded-md bg-[var(--fy-soft)] px-2 py-0.5 font-bold text-[var(--fy-text)] hover:opacity-80 cursor-pointer"
                            title="Mover para a próxima etapa"
                          >
                            Avançar →
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CalendarContent({
  today,
  monthLabel,
  cells,
  selectedIso,
  selectedDay,
  upcoming,
  onPrevMonth,
  onNextMonth,
  onToday,
  onSelectIso,
}: {
  today: Date;
  monthLabel: string;
  cells: { key: string; day: number; offset: number; events: CalEvent[] }[];
  selectedIso: string;
  selectedDay: { dateLabel: string; events: CalEvent[] };
  upcoming: CalEvent[];
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onSelectIso: (k: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
            Agenda de Entregas
          </h2>
          <p className="text-[13px] text-[var(--muted-foreground)]">
            Previsão de saída de veículos, testes de rodagem e recebimento de peças.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToday}
            className="fy-ghost rounded-[11px] px-3 py-1.5 text-[12px] font-semibold cursor-pointer"
          >
            Hoje
          </button>
          <div className="flex items-center rounded-[11px] border border-[var(--border)] bg-[var(--card)]">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="Mês anterior"
              className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 text-[12px] font-bold capitalize text-[var(--foreground)]">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={onNextMonth}
              aria-label="Próximo mês"
              className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="fy-cal">
        <section
          style={{ gridArea: "month", boxShadow: "var(--fy-shadow)" }}
          className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4"
        >
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[var(--muted-foreground)] mb-2">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((c) => {
              if (!c.day) return <div key={c.key} className="h-16" />;
              const isSelected = c.key === selectedIso;
              const isToday = c.offset === 0;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => onSelectIso(c.key)}
                  className={`flex h-16 flex-col items-start justify-between rounded-[11px] border p-1.5 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[var(--fy-700)] bg-[var(--fy-soft)]"
                      : "border-transparent hover:border-[var(--border)] hover:bg-[var(--muted)]"
                  }`}
                >
                  <span
                    className={`fy-mono inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      isToday
                        ? "bg-[var(--fy-700)] text-white"
                        : "text-[var(--foreground)]"
                    }`}
                  >
                    {c.day}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {c.events.slice(0, 3).map((ev, i) => (
                      <span
                        key={i}
                        className="h-1.5 w-3 rounded-full"
                        style={{ backgroundColor: "var(--fy-700)" }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section
          style={{ gridArea: "agenda", boxShadow: "var(--fy-shadow)" }}
          className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4"
        >
          <h3 className="text-[13px] font-bold capitalize text-[var(--foreground)]">
            {selectedDay.dateLabel}
          </h3>
          {selectedDay.events.length ? (
            <div className="mt-3 space-y-2">
              {selectedDay.events.map((ev, idx) => (
                <div key={idx} className={`fy-evt fy-k-${ev.kind} rounded-[12px] p-2.5`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {KINDS[ev.kind]} · {ev.plate}
                    </span>
                    <span className="fy-mono text-[10px] font-semibold">
                      {ev.from}–{ev.to}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] font-bold text-[var(--foreground)]">{ev.title}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-[12px] text-[var(--muted-foreground)]">
              Nenhuma entrega marcada para este dia. Clique em hoje para ver os veículos em saída.
            </p>
          )}
        </section>

        <section
          style={{ gridArea: "next", boxShadow: "var(--fy-shadow)" }}
          className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4"
        >
          <h3 className="text-[13px] font-bold text-[var(--foreground)]">Próximas entregas</h3>
          <div className="mt-3 space-y-2">
            {upcoming.map((ev, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-[11px] border border-[var(--border)] p-2.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold text-[var(--foreground)]">
                    {ev.title}
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)]">
                    {ev.d === 0 ? "Hoje" : fmtDayLong.format(dayOffset(today, ev.d))} · {ev.from}
                  </div>
                </div>
                <PlateBadge plate={ev.plate} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function FinanceContent({
  stats,
  orders,
}: {
  stats: { revenue: number; done: number; open: number };
  orders: WorkOrderCard[];
}) {
  const expenses = 9840;
  const net = stats.revenue - expenses;
  const ticket = Math.round(stats.revenue / Math.max(1, stats.done + 22));
  const months = [
    { m: "Jul", val: 21400 },
    { m: "Ago", val: 24900 },
    { m: "Set", val: 23100 },
    { m: "Out", val: 28700 },
    { m: "Nov", val: 31200 },
    { m: "Dez", val: stats.revenue },
  ];
  const maxVal = Math.max(...months.map((x) => x.val), 1);

  const byTag = useMemo(() => {
    const totals = new Map<Tag, number>();
    for (const o of orders) {
      totals.set(o.tag, (totals.get(o.tag) ?? 0) + o.amount);
    }
    const items = TAGS.map((tag) => ({ tag, amount: totals.get(tag) ?? 0 })).sort((a, b) => b.amount - a.amount);
    const maxTag = Math.max(1, ...items.map((x) => x.amount));
    return { items, maxTag };
  }, [orders]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
          Financeiro & Resultado
        </h2>
        <p className="text-[13px] text-[var(--muted-foreground)]">
          Faturamento bruto, despesas de peças/oficina e resultado líquido (restrito a Dono/Gerente).
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="fy-hero relative rounded-[18px] p-4">
          <span className="text-[12px] font-medium text-white/85">Faturamento Bruto</span>
          <div className="fy-mono mt-2 text-[26px] font-bold text-white">{fmtBrl.format(stats.revenue)}</div>
          <span className="mt-1 inline-block text-[11px] text-white/80">OS entregues + balcão</span>
        </div>
        <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4">
          <span className="text-[12px] text-[var(--muted-foreground)]">Despesas & Peças</span>
          <div className="fy-mono mt-2 text-[26px] font-bold text-[var(--foreground)]">{fmtBrl.format(expenses)}</div>
          <span className="mt-1 inline-block text-[11px] text-[var(--muted-foreground)]">Fornecedores e fixos</span>
        </div>
        <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4">
          <span className="text-[12px] text-[var(--muted-foreground)]">Resultado Líquido</span>
          <div className="fy-mono mt-2 text-[26px] font-bold text-[var(--fy-teal)]">{fmtBrl.format(net)}</div>
          <span className="mt-1 inline-block text-[11px] text-[var(--fy-teal)]">Sobra real no caixa</span>
        </div>
        <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4">
          <span className="text-[12px] text-[var(--muted-foreground)]">Ticket Médio</span>
          <div className="fy-mono mt-2 text-[26px] font-bold text-[var(--foreground)]">{fmtBrl.format(ticket)}</div>
          <span className="mt-1 inline-block text-[11px] text-[var(--muted-foreground)]">Por OS concluída</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-bold text-[var(--foreground)]">Evolução dos últimos 6 meses</h3>
            <span className="text-[11px] font-semibold text-[var(--fy-teal)]">+18% vs mês anterior</span>
          </div>
          <div className="grid grid-cols-6 items-end gap-3 h-40">
            {months.map((m, i) => (
              <div key={m.m} className="flex h-full flex-col items-center justify-end gap-1.5">
                <span className="fy-mono text-[10px] font-semibold text-[var(--muted-foreground)]">
                  {fmtBrl.format(m.val)}
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.round((m.val / maxVal) * 78) + 12}%` }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: E_OUT }}
                  className={`w-full max-w-[44px] rounded-t-xl ${
                    i === months.length - 1 ? "fy-hero" : "bg-[var(--fy-soft)] border border-[var(--fy-line)]"
                  }`}
                />
                <span className="text-[11px] font-bold text-[var(--foreground)]">{m.m}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5 lg:col-span-5">
          <h3 className="text-[14px] font-bold text-[var(--foreground)]">Volume por especialidade (OS)</h3>
          <p className="text-[11px] text-[var(--muted-foreground)]">Atualizado conforme você abre ou conclui OS no Kanban</p>
          <div className="mt-4 space-y-3">
            {byTag.items.map((item) => (
              <div key={item.tag} className="space-y-1">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[var(--foreground)]">{item.tag}</span>
                  <span className="fy-mono text-[var(--muted-foreground)]">{fmtBrl.format(item.amount)}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.round((item.amount / byTag.maxTag) * 100)}%`,
                      backgroundColor: "var(--fy-700)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamContent({
  benchTeam,
  onCycle,
  onOpenAdd,
}: {
  benchTeam: BenchMember[];
  onCycle: (id: string) => void;
  onOpenAdd: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
            Equipe & Permissões
          </h2>
          <p className="text-[13px] text-[var(--muted-foreground)]">
            Controle quem vê faturamento e o que cada colaborador executa hoje.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAdd}
          className="fy-primary inline-flex items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[12px] font-semibold cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Novo mecânico
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {benchTeam.map((m) => (
          <div
            key={m.id}
            style={{ boxShadow: "var(--fy-shadow)" }}
            className="flex items-center justify-between gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <AvatarBadge person={{ id: m.id, name: m.name, role: m.role, tint: m.tint }} size={38} />
              <div className="min-w-0">
                <div className="truncate text-[14px] font-bold text-[var(--foreground)]">{m.name}</div>
                <div className="truncate text-[12px] text-[var(--muted-foreground)]">{m.role}</div>
                <div className="mt-1 truncate text-[11px] text-[var(--fy-text)]">{m.service}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onCycle(m.id)}
              className="fy-ghost shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer"
            >
              {m.state === "done" ? "Concluída" : m.state === "prog" ? "Na rampa" : "Aguardando"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsContent({
  theme,
  accent,
  onTheme,
  onAccent,
}: {
  theme: Theme;
  accent: string;
  onTheme: (t: Theme) => void;
  onAccent: (a: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
          Aparência & Tema
        </h2>
        <p className="text-[13px] text-[var(--muted-foreground)]">
          Teste o modo claro/escuro e a identidade de cor do painel em tempo real.
        </p>
      </div>

      <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5 space-y-5">
        <div>
          <span className="text-[12px] font-bold text-[var(--foreground)]">Modo de tela</span>
          <div className="mt-2 inline-flex rounded-[12px] border border-[var(--border)] bg-[var(--muted)] p-1">
            {(["light", "dark"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onTheme(t)}
                className={`inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                  theme === t ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm" : "text-[var(--muted-foreground)]"
                }`}
              >
                {t === "light" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                {t === "light" ? "Claro" : "Escuro"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[12px] font-bold text-[var(--foreground)]">Cor principal da oficina</span>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            {SWATCHES.map((s) => {
              const selected = accent.toLowerCase() === s.hex.toLowerCase();
              return (
                <button
                  key={s.hex}
                  type="button"
                  onClick={() => onAccent(s.hex)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                    selected
                      ? "border-[var(--foreground)] bg-[var(--fy-soft)] text-[var(--foreground)]"
                      : "border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]"
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: s.hex }} />
                  {s.name}
                  {selected && <Check className="h-3 w-3" />}
                </button>
              );
            })}
            <label className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 text-[12px] font-semibold text-[var(--foreground)] cursor-pointer">
              <Palette className="h-3.5 w-3.5" />
              Personalizar
              <input
                type="color"
                value={accent}
                onChange={(e) => onAccent(e.target.value)}
                className="h-4 w-5 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpContent() {
  const shortcuts = [
    { key: "/", desc: "Focar busca rápida por placa Mercosul, cliente ou modelo" },
    { key: "N", desc: "Abrir nova Ordem de Serviço no ERP" },
    { key: "?", desc: "Exibir guia rápido de teclado no sistema" },
    { key: "Esc", desc: "Fechar janelas e limpar seleções" },
  ];
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
          Atalhos & Suporte do Balcão
        </h2>
        <p className="text-[13px] text-[var(--muted-foreground)]">
          Agilidade pensada para quem atende no balcão com o celular ou leitor USB.
        </p>
      </div>

      <div style={{ boxShadow: "var(--fy-shadow)" }} className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5 space-y-3">
        {shortcuts.map((s) => (
          <div key={s.key} className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-2.5 last:border-b-0 last:pb-0">
            <span className="text-[13px] text-[var(--foreground)]">{s.desc}</span>
            <kbd className="fy-mono rounded-lg border border-[var(--border)] bg-[var(--muted)] px-2.5 py-1 text-[12px] font-bold text-[var(--foreground)]">
              {s.key}
            </kbd>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FernlyDashboard;
