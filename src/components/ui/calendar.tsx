"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const dayNames = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

const CalendarDay: React.FC<{
  day: number | string;
  isHeader?: boolean;
  isAvailable?: boolean;
  isToday?: boolean;
}> = ({ day, isHeader, isAvailable, isToday }) => {
  const highlight = isToday
    ? "bg-[#FF6B35] text-slate-950 font-bold"
    : isAvailable
      ? "bg-[#FF6B35]/20 text-[#FF8559] border border-[#FF6B35]/40"
      : "text-slate-400";

  return (
    <div
      className={`col-span-1 row-span-1 flex h-8 w-8 items-center justify-center ${
        isHeader ? "text-slate-500" : "rounded-lg"
      } ${highlight}`}
    >
      <span className={`font-mono ${isHeader ? "text-[10px] font-semibold" : "text-xs font-medium"}`}>
        {day}
      </span>
    </div>
  );
};

export function Calendar() {
  const currentDate = new Date();
  const rawMonth = currentDate.toLocaleString("pt-BR", { month: "long" });
  const currentMonth = rawMonth.charAt(0).toUpperCase() + rawMonth.slice(1);
  const currentYear = currentDate.getFullYear();
  const today = currentDate.getDate();
  const firstDayOfMonth = new Date(currentYear, currentDate.getMonth(), 1);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = new Date(
    currentYear,
    currentDate.getMonth() + 1,
    0,
  ).getDate();

  const bookingLink =
    "https://wa.me/5511982391515?text=" +
    encodeURIComponent(
      "Olá Eduardo! Quero agendar uma demonstração rápida do PhyPass ERP para minha oficina.",
    );

  const renderCalendarDays = () => {
    const days: React.ReactNode[] = [
      ...dayNames.map((day) => (
        <CalendarDay key={`header-${day}`} day={day} isHeader />
      )),
      ...Array.from({ length: firstDayOfWeek }, (_, i) => (
        <div
          key={`empty-start-${i}`}
          className="col-span-1 row-span-1 h-8 w-8"
        />
      )),
      ...Array.from({ length: daysInMonth }, (_, i) => {
        const d = i + 1;
        const dow = (firstDayOfWeek + i) % 7;
        // Dias úteis disponíveis para demonstração (ter/qui ou a partir de hoje)
        const isAvailable = d > today && (dow === 2 || dow === 3 || dow === 4);
        return (
          <CalendarDay
            key={`date-${d}`}
            day={d}
            isToday={d === today}
            isAvailable={isAvailable}
          />
        );
      }),
    ];

    return days;
  };

  return (
    <BentoCard height="h-auto" linkTo={bookingLink}>
      <div className="grid h-full gap-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8559]">
            Agenda de implantação
          </span>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Quer ver o PhyPass rodando ao vivo na sua oficina?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Em 15 minutos mostramos o Kanban, o orçamento no WhatsApp e o estoque com sua equipe.
          </p>
          <Button className="mt-4 rounded-md">Agendar demonstração</Button>
        </div>

        <div className="lg:col-span-7">
          <div className="w-full rounded-xl border border-slate-800 bg-[#0C0E11] p-2 transition-colors duration-150 group-hover:border-[#FF6B35]/60">
            <div className="rounded-lg border border-slate-800/80 bg-[#13161B] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">
                  {currentMonth}, {currentYear}
                </p>
                <span className="rounded border border-slate-700 bg-[#0C0E11] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  15 min · Demo ao vivo
                </span>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1.5 justify-items-center">
                {renderCalendarDays()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  height?: string;
  className?: string;
  showHoverGradient?: boolean;
  hideOverflow?: boolean;
  linkTo?: string;
}

export function BentoCard({
  children,
  height = "h-auto",
  className = "",
  showHoverGradient = true,
  hideOverflow = true,
  linkTo,
}: BentoCardProps) {
  const cardContent = (
    <div
      className={`group relative flex flex-col rounded-2xl border border-slate-800 bg-[#13161B] p-6 text-slate-100 transition duration-200 hover:border-[#FF6B35]/60 ${
        hideOverflow ? "overflow-hidden" : ""
      } ${height} ${className}`}
    >
      {linkTo && (
        <div className="absolute right-5 top-5 z-30 flex h-9 w-9 rotate-6 items-center justify-center rounded-full bg-[#FF6B35] text-slate-950 opacity-0 transition-all duration-300 ease-in-out group-hover:rotate-0 group-hover:opacity-100">
          <svg
            className="h-4 w-4"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.25 15.25V6.75H8.75"
            />
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 7L6.75 17.25"
            />
          </svg>
        </div>
      )}
      {showHoverGradient && (
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tl from-[#FF6B35]/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100" />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );

  if (linkTo) {
    return linkTo.startsWith("/") ? (
      <Link href={linkTo} className="block">
        {cardContent}
      </Link>
    ) : (
      <a
        href={linkTo}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
