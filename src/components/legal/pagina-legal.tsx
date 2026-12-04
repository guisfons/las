import Footer from '@/components/footer';
import { ReactNode } from 'react';
import { ATUALIZADO_EM } from '@/lib/consentimento/controlador';

/** Moldura das páginas de política: título, data da versão e texto corrido. */
export function PaginaLegal({
  titulo,
  resumo,
  children,
}: {
  titulo: string;
  resumo: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="w-full max-w-3xl px-5 pt-36 pb-16 mx-auto font-exo2 text-[#3B3D63]">
        <header className="flex flex-col gap-3 border-b border-[#e6e6ee] pb-8">
          <h1 className="text-3xl md:text-4xl font-bold">{titulo}</h1>
          <p className="text-lg font-light text-[#55576f]">{resumo}</p>
          <p className="text-sm text-[#8a8ca0]">Versão de {ATUALIZADO_EM}</p>
        </header>
        <div className="texto-legal flex flex-col gap-4 pt-8 text-[17px] leading-relaxed text-[#3d3f55]">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Secao({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 pt-6">
      <h2 className="text-2xl font-bold text-[#3B3D63]">{titulo}</h2>
      {children}
    </section>
  );
}

export function Tabela({
  colunas,
  linhas,
}: {
  colunas: string[];
  linhas: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#e6e6ee]">
      <table className="w-full min-w-[640px] text-left text-[15px]">
        <thead className="bg-[#f4f4f8] text-[#3B3D63]">
          <tr>
            {colunas.map((c) => (
              <th key={c} className="px-4 py-3 font-bold align-top">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l, i) => (
            <tr key={i} className="border-t border-[#ececf2] align-top">
              {l.map((cel, j) => (
                <td key={j} className="px-4 py-3">
                  {cel}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
