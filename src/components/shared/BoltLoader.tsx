'use client';

const crest = 'M12 85 C72 85 86 122 143 101 S222 23 274 34 S342 112 408 78';

export function BoltLoader() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-auto bg-[#091a27] px-7 py-6 text-[#f1ede1]">
      <div className="w-full max-w-md text-center">
        <div aria-hidden="true">
          <div className="flex items-center justify-between border-t border-[#46616e] pt-3 font-mono text-[10px] uppercase tracking-[.15em] text-[#a3b8bd]">
            <span>Tidal atlas</span><span>Plate 01</span>
          </div>
          <p className="mt-7 font-serif text-[clamp(3rem,10vw,5rem)] leading-none tracking-[-.055em]">Samundar</p>
          <svg viewBox="0 0 420 148" fill="none" className="mt-2 w-full">
            <path d="M12 40H408 M12 80H408 M12 120H408 M111 20V126 M210 20V126 M309 20V126" stroke="#29414d" strokeDasharray="2 5" />
            <path d="M12 99 C72 99 95 126 148 108 S228 47 278 54 S350 116 408 87" stroke="#527580" />
            <path d="M12 109 C85 108 96 130 155 114 S236 68 282 74 S352 118 408 96" stroke="#3b5967" />
            <path d={crest} stroke="#a4c7c7" strokeWidth="1.6" />
            <g stroke="#718b96">{Array.from({ length: 41 }, (_, i) => <path key={i} d={`M${12 + i * 9.9} 139v-${i % 5 ? 3 : 7}`} />)}</g>
            <g className="motion-safe:hidden" fill="#ffc776"><circle cx="274" cy="34" r="4" /></g>
            <g className="hidden motion-safe:block">
              <animateMotion path={crest} dur="4s" repeatCount="indefinite" />
              <circle r="8" stroke="#ffc776" strokeOpacity=".5" /><circle r="3.5" fill="#ffc776" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="4s" repeatCount="indefinite" />
            </g>
          </svg>
        </div>
        <p role="status" className="mt-5 text-sm text-[#c4d1d4]">Opening your workspace…</p>
      </div>
    </div>
  );
}
