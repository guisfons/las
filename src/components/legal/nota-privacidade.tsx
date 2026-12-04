import Link from 'next/link';

/** Linha sob o botão de envio dos formulários: para onde vão os dados. */
export function NotaPrivacidade({ className = '' }: { className?: string }) {
  return (
    <p className={`font-exo2 text-sm font-light text-[#8a8ca0] ${className}`}>
      Os dados enviados são usados para responder ao seu contato, conforme o{' '}
      <Link
        href="/aviso-de-privacidade"
        className="underline hover:text-[#31a1ff]"
      >
        Aviso de Privacidade
      </Link>
      .
    </p>
  );
}
