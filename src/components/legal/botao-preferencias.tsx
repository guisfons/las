'use client';

import { abrirPreferenciasCookies } from '@/lib/consentimento';

export function BotaoPreferenciasCookies({
  className,
  children = 'Preferências de cookies',
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={abrirPreferenciasCookies}
      className={className}
    >
      {children}
    </button>
  );
}
