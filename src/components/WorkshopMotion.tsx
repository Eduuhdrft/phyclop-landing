"use client";

/**
 * Par de engrenagens / coroas de moto engrenadas girando em sentidos opostos.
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
      {/* Coroa maior (12 dentes) */}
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

/**
 * Pista animada onde uma moto percorre continuamente os 4 estágios (quadrados)
 * do fluxo da oficina: Entrada -> Orçamento -> Bancada -> Entrega.
 */
export function MotoJourneyTrack() {
  return (
    <div className="relative mb-6 hidden lg:block" aria-hidden="true">
      {/* Pista tracejada conectando os 4 quadrados */}
      <div className="relative mx-12 h-14">
        <div className="absolute inset-x-0 top-9 h-[2px] border-t-2 border-dashed border-slate-300" />

        {/* Marcadores alinhados às 4 colunas */}
        <div className="absolute inset-x-0 top-7 grid grid-cols-4">
          {["01 · Entrada", "02 · Aprovação", "03 · Bancada", "04 · Entrega"].map((label, idx) => (
            <div key={label} className="flex flex-col items-center">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D83B0E] bg-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D83B0E]" />
              </span>
              <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {idx === 0 ? "Início" : idx === 3 ? "Pronta" : "Etapa " + (idx + 1)}
              </span>
            </div>
          ))}
        </div>

        {/* Moto animada percorrendo a pista entre um quadrado e outro */}
        <div className="animate-moto-ride absolute top-0 -translate-x-1/2">
          <div className="animate-moto-bounce flex items-center gap-1">
            {/* Linhas de velocidade */}
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none" className="text-[#D83B0E]/60">
              <path d="M2 5h12M5 9h11M8 13h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {/* Moto SVG com rodas girando */}
            <svg width="46" height="30" viewBox="0 0 46 30" fill="none">
              {/* Roda traseira */}
              <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
                <circle cx="10" cy="22" r="6" stroke="#111318" strokeWidth="2.4" fill="#fff" />
                <path d="M10 17v10M5 22h10" stroke="#64748B" strokeWidth="1.2" />
              </g>
              {/* Roda dianteira */}
              <g className="animate-wheel" style={{ transformBox: "fill-box" }}>
                <circle cx="36" cy="22" r="6" stroke="#111318" strokeWidth="2.4" fill="#fff" />
                <path d="M36 17v10M31 22h10" stroke="#64748B" strokeWidth="1.2" />
              </g>
              {/* Quadro, garfo e escapamento */}
              <path
                d="M10 22l7-10h9l4-5h4M29 7l7 15M10 22h11l3-3"
                stroke="#111318"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Tanque e carenagem cobre */}
              <path
                d="M16 12l5-3.5h6.5l-3.2 4.8H18z"
                fill="#D83B0E"
                stroke="#111318"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Farol */}
              <circle cx="34.5" cy="9.5" r="1.8" fill="#FF6B35" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
