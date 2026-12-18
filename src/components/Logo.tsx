import { NAME, SUBTITLE, WAVES } from "../logoPaths";

/** As três ondas do logótipo. Preenche com a cor do texto. */
export function Waves({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${WAVES.w} ${WAVES.h}`} fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false">
      <path d={WAVES.d} />
    </svg>
  );
}

/** "fontedovale" em vetor. Com `lockup` inclui a linha "Restaurante Cafetaria Aljezur". */
export function Wordmark({ className, lockup = false }: { className?: string; lockup?: boolean }) {
  const top = lockup ? -3 : 0;
  const h = lockup ? NAME.h + 3 : NAME.h;
  return (
    <svg className={className} viewBox={`0 ${top} ${NAME.w} ${h}`} fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false">
      <path d={NAME.d} />
      {lockup && (
        <g transform="translate(115 -3)">
          <path d={SUBTITLE.d} />
        </g>
      )}
    </svg>
  );
}
