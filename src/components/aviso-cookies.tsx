'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Acao,
  EVENTO_ABRIR_PREFERENCIAS,
  lerConsentimento,
  salvarConsentimento,
} from '@/lib/consentimento';

/**
 * Aviso de cookies. Aparece até a pessoa escolher, e volta pelo link
 * "Preferências de cookies" do rodapé. Aceitar e Recusar têm o mesmo peso
 * visual de propósito: a orientação da ANPD é que recusar seja tão fácil
 * quanto aceitar.
 */

type Categoria = {
  chave: 'analise' | 'marketing';
  titulo: string;
  texto: string;
};

const CATEGORIAS: Categoria[] = [
  {
    chave: 'analise',
    titulo: 'Análise',
    texto:
      'Google Analytics e Microsoft Clarity. Mostram como o site é usado (páginas vistas, cliques, rolagem) para melhorarmos o conteúdo.',
  },
  {
    chave: 'marketing',
    titulo: 'Marketing',
    texto:
      'Pixel da Meta (Facebook e Instagram) e RD Station. Medem campanhas e ligam a visita ao contato que você deixar em um formulário, para a LAS FOR LIFE enviar conteúdo e convites do seu interesse.',
  },
];

function Interruptor({
  ligado,
  aoMudar,
  rotulo,
  bloqueado,
}: {
  ligado: boolean;
  aoMudar?: (v: boolean) => void;
  rotulo: string;
  bloqueado?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={rotulo}
      disabled={bloqueado}
      onClick={() => aoMudar?.(!ligado)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
        ligado ? 'bg-[#31a1ff]' : 'bg-[#c9c9d1]'
      } ${bloqueado ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
          ligado ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

const BOTAO =
  'font-exo2 font-bold text-base rounded-full px-6 h-11 inline-flex items-center justify-center transition-colors';

export function AvisoCookies() {
  const [faixa, setFaixa] = useState(false);
  const [painel, setPainel] = useState(false);
  const [analise, setAnalise] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [codigo, setCodigo] = useState<string | null>(null);
  const tituloPainel = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const c = lerConsentimento();
    if (c) {
      setAnalise(c.a);
      setMarketing(c.m);
      setCodigo(c.id);
    } else {
      setFaixa(true);
    }
    const abrir = () => {
      const atual = lerConsentimento();
      if (atual) {
        setAnalise(atual.a);
        setMarketing(atual.m);
        setCodigo(atual.id);
      }
      setPainel(true);
    };
    window.addEventListener(EVENTO_ABRIR_PREFERENCIAS, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR_PREFERENCIAS, abrir);
  }, []);

  useEffect(() => {
    if (!painel) return;
    tituloPainel.current?.focus();
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPainel(false);
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [painel]);

  const escolher = useCallback(
    (acao: Acao, escolha: { analise: boolean; marketing: boolean }) => {
      const c = salvarConsentimento(acao, escolha);
      setAnalise(c.a);
      setMarketing(c.m);
      setCodigo(c.id);
      setFaixa(false);
      setPainel(false);
    },
    [],
  );

  const aceitar = () =>
    escolher('aceitar_todos', { analise: true, marketing: true });
  const recusar = () =>
    escolher('recusar', { analise: false, marketing: false });
  const salvar = () => escolher('personalizar', { analise, marketing });

  const links = (
    <>
      <Link
        href="/aviso-de-privacidade"
        className="underline hover:text-[#31a1ff]"
      >
        Aviso de Privacidade
      </Link>{' '}
      e na{' '}
      <Link
        href="/politica-de-cookies"
        className="underline hover:text-[#31a1ff]"
      >
        Política de Cookies
      </Link>
    </>
  );

  return (
    <>
      {faixa && !painel && (
        <div
          role="region"
          aria-label="Aviso de cookies"
          data-cta-local="aviso-cookies"
          className="fixed inset-x-0 bottom-0 z-[100] px-3 pb-[max(12px,env(safe-area-inset-bottom))] pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto max-w-5xl rounded-3xl bg-white shadow-[0_8px_40px_rgba(59,61,99,0.25)] border border-[#e6e6ee] p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <p className="font-exo2 text-[15px] leading-relaxed text-[#3B3D63] md:flex-1">
              Usamos cookies necessários para o site funcionar e, com a sua
              permissão, cookies de análise e de marketing para entender o uso
              do site e mostrar conteúdo do seu interesse. Saiba mais no {links}
              .
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:shrink-0">
              <button
                type="button"
                onClick={recusar}
                className={`${BOTAO} bg-[#3B3D63] text-white hover:bg-[#474F99]`}
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={aceitar}
                className={`${BOTAO} bg-[#3B3D63] text-white hover:bg-[#474F99]`}
              >
                Aceitar todos
              </button>
              <button
                type="button"
                onClick={() => setPainel(true)}
                className={`${BOTAO} border border-[#3B3D63] text-[#3B3D63] hover:bg-[#f2f2f7]`}
              >
                Personalizar
              </button>
            </div>
          </div>
        </div>
      )}

      {painel && (
        <div
          className="fixed inset-0 z-[110] flex items-end md:items-center justify-center bg-[rgba(9,10,30,0.55)] p-3"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPainel(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-preferencias-cookies"
            data-cta-local="preferencias-cookies"
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 md:p-8 shadow-xl"
          >
            <h2
              id="titulo-preferencias-cookies"
              ref={tituloPainel}
              tabIndex={-1}
              className="font-exo2 text-2xl font-bold text-[#3B3D63] outline-none"
            >
              Preferências de cookies
            </h2>
            <p className="font-exo2 text-[15px] text-[#55576f] mt-2 leading-relaxed">
              Escolha o que podemos usar. Você pode mudar isso a qualquer
              momento pelo link no rodapé do site. Detalhes no {links}.
            </p>

            <ul className="mt-6 flex flex-col divide-y divide-[#ececf2]">
              <li className="flex gap-4 py-4 items-start">
                <div className="flex-1">
                  <p className="font-exo2 font-bold text-[#3B3D63]">
                    Necessários
                  </p>
                  <p className="font-exo2 text-sm text-[#55576f] mt-1">
                    Guardam a sua escolha sobre cookies e mantêm o site
                    funcionando. Não podem ser desligados.
                  </p>
                </div>
                <Interruptor
                  ligado
                  bloqueado
                  rotulo="Cookies necessários (sempre ligados)"
                />
              </li>
              {CATEGORIAS.map((cat) => (
                <li key={cat.chave} className="flex gap-4 py-4 items-start">
                  <div className="flex-1">
                    <p className="font-exo2 font-bold text-[#3B3D63]">
                      {cat.titulo}
                    </p>
                    <p className="font-exo2 text-sm text-[#55576f] mt-1">
                      {cat.texto}
                    </p>
                  </div>
                  <Interruptor
                    ligado={cat.chave === 'analise' ? analise : marketing}
                    aoMudar={
                      cat.chave === 'analise' ? setAnalise : setMarketing
                    }
                    rotulo={`Cookies de ${cat.titulo.toLowerCase()}`}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={recusar}
                className={`${BOTAO} border border-[#3B3D63] text-[#3B3D63] hover:bg-[#f2f2f7] sm:flex-1`}
              >
                Recusar todos
              </button>
              <button
                type="button"
                onClick={salvar}
                className={`${BOTAO} border border-[#3B3D63] text-[#3B3D63] hover:bg-[#f2f2f7] sm:flex-1`}
              >
                Salvar escolha
              </button>
              <button
                type="button"
                onClick={aceitar}
                className={`${BOTAO} bg-[#3B3D63] text-white hover:bg-[#474F99] sm:flex-1`}
              >
                Aceitar todos
              </button>
            </div>

            {codigo && (
              <p className="font-exo2 text-xs text-[#8a8ca0] mt-5 break-all">
                Código do seu consentimento: {codigo}. Informe-o se pedir o
                registro da sua escolha.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
