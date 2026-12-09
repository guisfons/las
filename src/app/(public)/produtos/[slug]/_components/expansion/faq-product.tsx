import { ChevronDown } from 'lucide-react';
import type { PerguntaFrequente } from '@/lib/api/faq';

const GRUPOS: { publico: PerguntaFrequente['publico']; titulo: string }[] = [
  { publico: 'todos', titulo: '' },
  { publico: 'paciente', titulo: 'Para pacientes' },
  { publico: 'medico', titulo: 'Para médicos' },
];

/**
 * <details> nativo: a resposta vai no HTML que o servidor entrega, mesmo
 * fechada, então Google e robôs de IA leem tudo sem executar script.
 */
export default function FaqProduct({ faq }: { faq: PerguntaFrequente[] }) {
  const grupos = GRUPOS.map((g) => ({
    ...g,
    itens: faq.filter((f) => f.publico === g.publico),
  })).filter((g) => g.itens.length > 0);

  return (
    <div className="flex flex-col gap-10 max-w-4xl">
      {grupos.map((g) => {
        const Pergunta = g.titulo ? 'h4' : 'h3';
        return (
          <div key={g.publico}>
            {g.titulo && (
              <h3 className="font-exo2 font-bold text-base md:text-xl text-[#3B3D63] mb-2">
                {g.titulo}
              </h3>
            )}
            <div className="border-t border-[#d4d2e3]">
              {g.itens.map((f) => (
                <details
                  key={f.pergunta}
                  className="group border-b border-[#d4d2e3]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#474F99] [&::-webkit-details-marker]:hidden">
                    <Pergunta className="font-exo2 font-semibold text-base md:text-lg text-[#3B3D63]">
                      {f.pergunta}
                    </Pergunta>
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-[#474F99] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="pb-5 pr-9 font-exo2 text-sm md:text-base leading-relaxed text-[#5f6075]">
                    {f.resposta.split(/\n\s*\n/).map((p, i) => (
                      <p key={i} className={i ? 'mt-3' : undefined}>
                        {p}
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
