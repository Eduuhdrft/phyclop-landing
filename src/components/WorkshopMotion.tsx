"use client";

import { useState } from "react";
import { Bike, Car, Truck } from "lucide-react";

type TrackVehicle = "moto" | "carro" | "caminhao";

/**
 * Par de engrenagens engrenadas girando em sentidos opostos.
 */
export function SprocketPair({
  className = "",
  size = 84,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 120 86"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Engrenagem maior (12 dentes) */}
      <g className="animate-gear" style={{ transformBox: "fill-box" }}>
        <circle cx="42" cy="44" r="24" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 5" />
        <circle cx="42" cy="44" r="18" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="42" cy="44" r="6" stroke="currentColor" strokeWidth="2" />
        <path
          d="M42 26v12M42 50v12M24 44h12M48 44h12M29.3 31.3l8.5 8.5M46.2 48.2l8.5 8.5M54.7 31.3l-8.5 8.5M37.8 48.2l-8.5 8.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Pinhão menor engrenado (8 dentes) */}
      <g className="animate-gear-reverse" style={{ transformBox: "fill-box" }}>
        <circle cx="86" cy="30" r="16" stroke="#FF6B35" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="86" cy="30" r="11" stroke="#FF6B35" strokeWidth="1.6" />
        <circle cx="86" cy="30" r="4" stroke="#FF6B35" strokeWidth="1.8" />
        <path
          d="M86 19v7M86 34v7M75 30h7M90 30h7"
          stroke="#FF6B35"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function TrackVehicleSvg({ kind }: { kind: TrackVehicle }) {
  if (kind === "moto") {
    return (
      <svg width="46" height="30" viewBox="0 0 46 30" fill="none">
        <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
          <circle cx="10" cy="22" r="6" stroke="#111318" strokeWidth="2.4" fill="#fff" />
          <path d="M10 17v10M5 22h10" stroke="#64748B" strokeWidth="1.2" />
        </g>
        <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
          <circle cx="36" cy="22" r="6" stroke="#111318" strokeWidth="2.4" fill="#fff" />
          <path d="M36 17v10M31 22h10" stroke="#64748B" strokeWidth="1.2" />
        </g>
        <path
          d="M10 22l7-10h9l4-5h4M29 7l7 15M10 22h11l3-3"
          stroke="#111318"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 12l5-3.5h6.5l-3.2 4.8H18z"
          fill="#D83B0E"
          stroke="#111318"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="34.5" cy="9.5" r="1.8" fill="#FF6B35" />
      </svg>
    );
  }

  if (kind === "caminhao") {
    return (
      <svg width="64" height="32" viewBox="0 0 64 32" fill="none">
        {/* Baú / carroceria */}
        <rect x="3" y="6" width="33" height="17" rx="2" fill="#fff" stroke="#111318" strokeWidth="2" />
        <path d="M8 11h23M8 16h18" stroke="#D83B0E" strokeWidth="1.6" strokeLinecap="round" />
        {/* Cabine */}
        <path
          d="M36 10h11.5l6.5 6v7H36V10z"
          fill="#D83B0E"
          stroke="#111318"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M40 12.5h6.5l3.5 3.5H40v-3.5z" fill="#fff" stroke="#111318" strokeWidth="1.2" />
        <circle cx="53.5" cy="19.5" r="1.5" fill="#FDE047" />
        {/* Rodas */}
        <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
          <circle cx="12" cy="24" r="5" stroke="#111318" strokeWidth="2.2" fill="#fff" />
          <path d="M12 20v8M8 24h8" stroke="#64748B" strokeWidth="1.1" />
        </g>
        <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
          <circle cx="24" cy="24" r="5" stroke="#111318" strokeWidth="2.2" fill="#fff" />
          <path d="M24 20v8M20 24h8" stroke="#64748B" strokeWidth="1.1" />
        </g>
        <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
          <circle cx="46" cy="24" r="5" stroke="#111318" strokeWidth="2.2" fill="#fff" />
          <path d="M46 20v8M42 24h8" stroke="#64748B" strokeWidth="1.1" />
        </g>
      </svg>
    );
  }

  return (
    <svg width="56" height="30" viewBox="0 0 56 30" fill="none">
      {/* Carroceria */}
      <path
        d="M5 17l4.5-7.5C10.5 8 12 7.5 14 7.5h17c2.4 0 4.2.9 5.8 2.8l3.7 4.2 6.8 1.5c1.8.4 2.7 1.6 2.7 3.5V22H5v-5z"
        fill="#D83B0E"
        stroke="#111318"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Janelas */}
      <path
        d="M12.5 10h8v4.5h-9.5l1.5-4.5zM23 10h7.5l4.2 4.5H23V10z"
        fill="#fff"
        stroke="#111318"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="48.5" cy="18.2" r="1.5" fill="#FDE047" />
      {/* Rodas */}
      <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
        <circle cx="15" cy="22.5" r="5.3" stroke="#111318" strokeWidth="2.3" fill="#fff" />
        <path d="M15 18.5v8M11 22.5h8" stroke="#64748B" strokeWidth="1.1" />
      </g>
      <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
        <circle cx="41" cy="22.5" r="5.3" stroke="#111318" strokeWidth="2.3" fill="#fff" />
        <path d="M41 18.5v8M37 22.5h8" stroke="#64748B" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

/**
 * Pista animada onde Moto, Carro ou Caminhão percorre continuamente os 4 estágios
 * do fluxo da oficina: Entrada -> Orçamento -> Box/Bancada -> Entrega.
 */
export function VehicleJourneyTrack() {
  const [vehicle, setVehicle] = useState<TrackVehicle>("carro");

  const options: { id: TrackVehicle; label: string; icon: typeof Bike }[] = [
    { id: "moto", label: "Motos", icon: Bike },
    { id: "carro", label: "Carros", icon: Car },
    { id: "caminhao", label: "Caminhões", icon: Truck },
  ];

  return (
    <div className="mb-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Escolha o veículo na pista do processo:
        </span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-[#F3F3F1] p-1">
          {options.map((opt) => {
            const Icon = opt.icon;
            const active = vehicle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setVehicle(opt.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-[#D83B0E] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative hidden lg:block" aria-hidden="true">
        {/* Pista tracejada conectando os 4 quadrados */}
        <div className="relative mx-12 h-14">
          <div className="absolute inset-x-0 top-9 h-[2px] border-t-2 border-dashed border-slate-300" />

          {/* Marcadores alinhados às 4 colunas */}
          <div className="absolute inset-x-0 top-7 grid grid-cols-4">
            {["01 · Entrada", "02 · Aprovação", "03 · Box / Bancada", "04 · Entrega"].map((label, idx) => (
              <div key={label} className="flex flex-col items-center">
                <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D83B0E] bg-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D83B0E]" />
                </span>
                <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {idx === 0 ? "Início" : idx === 3 ? "Pronto" : "Etapa " + (idx + 1)}
                </span>
              </div>
            ))}
          </div>

          {/* Veículo animado percorrendo a pista entre um quadrado e outro */}
          <div className="animate-moto-ride absolute top-0 -translate-x-1/2">
            <div className="animate-moto-bounce flex items-center gap-1">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" className="text-[#D83B0E]/60">
                <path d="M2 5h12M5 9h11M8 13h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <TrackVehicleSvg kind={vehicle} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const MotoJourneyTrack = VehicleJourneyTrack;
