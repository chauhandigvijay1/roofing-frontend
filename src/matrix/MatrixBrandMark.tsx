import { useState } from "react";
import { MATRIX_ASSETS } from "./matrixData";

interface MatrixBrandMarkProps {
  variant?: "dark-text" | "light-text";
  className?: string;
}

export function MatrixBrandMark({ variant = "dark-text", className = "" }: MatrixBrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = variant === "light-text" ? MATRIX_ASSETS.logoWhite : MATRIX_ASSETS.logoBlack;

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt="Matrix Building Waterproofing Fixing LLC"
        onError={() => setImgFailed(true)}
        className={`h-8 sm:h-9 w-auto object-contain select-none ${className}`}
      />
    );
  }

  const fg = variant === "light-text" ? "text-[#F5F2EC]" : "text-[#023A51]";
  const sub = variant === "light-text" ? "text-[#9DC7D6]" : "text-[#546368]";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`w-8 h-8 rounded-sm flex items-center justify-center font-semibold tracking-tight text-sm ${
          variant === "light-text" ? "bg-[#009ddf] text-white" : "bg-[#023A51] text-white"
        }`}
      >
        M
      </div>
      <div className="leading-none">
        <div className={`text-sm font-bold tracking-[0.14em] uppercase ${fg}`}>MATRIX</div>
        <div className={`text-[9px] tracking-[0.16em] uppercase mt-0.5 ${sub}`}>
          BUILDING WATERPROOFING
        </div>
      </div>
    </div>
  );
}

export function OjasGridMark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const boxCls = tone === "light" ? "bg-white text-[#191F1E]" : "bg-[#191F1E] text-[#F5F2EC]";
  const textCls = tone === "light" ? "text-[#F5F2EC]" : "text-[#191F1E]";
  const subCls = tone === "light" ? "text-[#B5AEA2]" : "text-[#5E6663]";

  return (
    <div className="inline-flex items-center gap-2">
      <div
        className={`w-7 h-7 rounded-sm flex items-center justify-center font-mono text-[11px] font-bold tracking-tighter ${boxCls}`}
      >
        OG
      </div>
      <div className="leading-none">
        <div className={`text-xs font-semibold tracking-[0.06em] uppercase ${textCls}`}>
          OjasGrid
        </div>
        <div className={`text-[9px] tracking-[0.14em] uppercase mt-0.5 ${subCls}`}>
          TECHNOLOGIES
        </div>
      </div>
    </div>
  );
}

interface EnvelopeArchitectureSvgProps {
  mode: "blueprint" | "coated";
}

export function EnvelopeArchitectureSvg({ mode }: EnvelopeArchitectureSvgProps) {
  const isCoated = mode === "coated";

  return (
    <svg
      viewBox="0 0 640 310"
      className="w-full h-auto block"
      role="img"
      aria-label="Industrial warehouse roof waterproofing schematic"
    >
      <defs>
        <pattern id="blueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke={isCoated ? "rgba(2,58,81,0.06)" : "rgba(2,58,81,0.09)"}
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id="coolCoatGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6F6FD" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DFF4EE" />
        </linearGradient>
      </defs>

      <rect width="640" height="310" fill={isCoated ? "#F9FBFD" : "#F4F0E8"} rx="8" />
      <rect width="640" height="310" fill="url(#blueprintGrid)" rx="8" />

      <line x1="44" y1="258" x2="596" y2="258" stroke="#6E6B64" strokeWidth="1.2" />

      <polygon
        points="92,150 320,84 548,150 548,258 92,258"
        fill={isCoated ? "#E8EEF2" : "none"}
        stroke="#023A51"
        strokeWidth="1.6"
      />

      <line
        x1="184"
        y1="124"
        x2="184"
        y2="258"
        stroke="#8C99A0"
        strokeWidth="1"
        strokeDasharray={isCoated ? "0" : "4 3"}
      />
      <line
        x1="276"
        y1="97"
        x2="276"
        y2="258"
        stroke="#8C99A0"
        strokeWidth="1"
        strokeDasharray={isCoated ? "0" : "4 3"}
      />
      <line
        x1="364"
        y1="97"
        x2="364"
        y2="258"
        stroke="#8C99A0"
        strokeWidth="1"
        strokeDasharray={isCoated ? "0" : "4 3"}
      />
      <line
        x1="456"
        y1="124"
        x2="456"
        y2="258"
        stroke="#8C99A0"
        strokeWidth="1"
        strokeDasharray={isCoated ? "0" : "4 3"}
      />

      {[120, 212, 304, 396, 488].map((x) => (
        <rect
          key={x}
          x={x}
          y="206"
          width="38"
          height="52"
          fill={isCoated ? "#D1DCE3" : "none"}
          stroke="#023A51"
          strokeWidth="1.1"
        />
      ))}

      <polygon
        points="82,153 320,76 558,153 548,162 320,90 92,162"
        fill={isCoated ? "url(#coolCoatGrad)" : "none"}
        stroke={isCoated ? "#009DDF" : "#1C2321"}
        strokeWidth={isCoated ? "2.4" : "1.5"}
      />

      {isCoated ? (
        <>
          {[190, 255, 385, 450].map((x, idx) => (
            <g key={x}>
              <line
                x1={x}
                y1={idx === 1 || idx === 2 ? 32 : 52}
                x2={x}
                y2={idx === 1 || idx === 2 ? 84 : 106}
                stroke="#009DDF"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <path
                d={`M ${x - 8} ${idx === 1 || idx === 2 ? 70 : 92} L ${x} ${
                  idx === 1 || idx === 2 ? 56 : 78
                } L ${x + 8} ${idx === 1 || idx === 2 ? 70 : 92}`}
                fill="none"
                stroke="#4AA485"
                strokeWidth="1.8"
              />
            </g>
          ))}

          <rect x="206" y="138" width="228" height="36" rx="4" fill="#023A51" />
          <text
            x="320"
            y="160"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontFamily="JetBrains Mono, monospace"
          >
            MATRIX COOL ROOF + SEAM SEAL
          </text>
        </>
      ) : (
        <>
          <line x1="92" y1="62" x2="548" y2="62" stroke="#6E6B64" strokeWidth="1" />
          <line x1="92" y1="54" x2="92" y2="70" stroke="#6E6B64" strokeWidth="1" />
          <line x1="548" y1="54" x2="548" y2="70" stroke="#6E6B64" strokeWidth="1" />
          <rect x="242" y="49" width="156" height="24" rx="2" fill="#F4F0E8" />
          <text
            x="320"
            y="65"
            textAnchor="middle"
            fill="#191F1E"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            SPAN AUDIT · 4,500–8,200 m²
          </text>
          <circle cx="226" cy="116" r="5" fill="none" stroke="#B45309" strokeWidth="1.6" />
          <circle cx="412" cy="114" r="5" fill="none" stroke="#B45309" strokeWidth="1.6" />
          <text x="150" y="106" fill="#92400E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            LAP-SEAM HEAT &amp; LEAK RISK
          </text>
        </>
      )}

      <text x="52" y="286" fill="#4B5563" fontSize="10" fontFamily="JetBrains Mono, monospace">
        {isCoated
          ? "ENGINEERED // HEAT REFLECTANCE + FIRSTBIT SCOPE LOGGED"
          : "FIELD INTAKE // INDUSTRIAL SHELL & SUBSTRATE CHECK"}
      </text>
      <text
        x="588"
        y="286"
        textAnchor="end"
        fill="#023A51"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
      >
        GCC COMMERCIAL SPEC
      </text>
    </svg>
  );
}
