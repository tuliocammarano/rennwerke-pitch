import type React from 'react';
import { SceneHead, visibleClass } from '../engine/anim';

export const SUBSIDY_STEPS = 4;

const FLOW_NODES = [
  { step: '1', title: 'CNPJ Novo (SC)', desc: 'Focado em P&D / eletrônica embarcada, separado da oficina' },
  { step: '2', title: 'Fomento FAPESC / FINEP', desc: 'Recurso a fundo perdido (não reembolsável) via editais SC' },
  { step: '3', title: 'Placas SMT & Lote Piloto', desc: 'Cobre revisão de hardware, testes, cases e primeiros lotes' },
  { step: '4', title: 'Risco Baixo pros Sócios', desc: 'Preserva o dinheiro próprio da RennWerke e dos sócios' },
];

export function SubsidyScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, SUBSIDY_STEPS - 1));

  return (
    <div className="sub">
      <SceneHead eyebrow="Fomento em SC · Fundo Perdido" title="Por que o CNPJ separado destrava subsídio" />

      <div className="sub__why amb-sheen">
        <span className="sub__why-tag">Regra dos Editais</span>
        <span>
          Editais de subvenção econômica (dinheiro <strong>não reembolsável</strong>) exigem um CNPJ voltado a inovação/hardware, com conta e prestação de contas separadas da operação de serviços da oficina.
        </span>
      </div>

      <div className="sub__grants">
        <article className={visibleClass('panel panel--lit amb-sheen', s >= 1)}>
          <div className="sub__grant-head">
            <span className="chip">
              <span className="chip__dot dot--amber" />
              Entrada · Protótipo → Mercado
            </span>
            <span className="sub__agency">FAPESC / FINEP · SC</span>
          </div>
          <h3 className="display sub__h3">Programa Centelha SC</h3>
          <ul className="bullets">
            <li>Feito pra projetos e empresas nascentes de base tecnológica em Santa Catarina</li>
            <li>Ajuda a bancar revisão de placa, montagem SMT, testes e primeiros lotes da <strong>Onda 1</strong> e bancada da <strong>ECU</strong></li>
            <li>Dinheiro de subvenção econômica (não vira empréstimo nem dívida)</li>
          </ul>
        </article>

        <article className={visibleClass('panel panel--lit amb-sheen', s >= 2)} style={{ '--amb-i': 1 } as React.CSSProperties}>
          <div className="sub__grant-head">
            <span className="chip">
              <span className="chip__dot dot--blue" />
              Escala · Industrialização
            </span>
            <span className="sub__agency">FAPESC / FINEP · SC</span>
          </div>
          <h3 className="display sub__h3">Tecnova SC</h3>
          <ul className="bullets">
            <li>Subvenção de porte maior voltada a industrialização e inovação tecnológica</li>
            <li>Cobre evolução do produto âncora (<strong>ECU Zynq Rev 2</strong>), ferramental, ensaios de bancada/EMC e lote piloto comercial</li>
            <li>Caminho natural pra acelerar escala depois que a Onda 1 validar na rua</li>
          </ul>
        </article>
      </div>

      <div className={visibleClass('sub__flow', s >= 3)}>
        {FLOW_NODES.map((node, idx) => (
          <div className="sub__flow-card amb-sheen" key={node.step} style={{ '--amb-i': idx } as React.CSSProperties}>
            <div className="sub__flow-num">{node.step}</div>
            <div>
              <div className="sub__flow-title">{node.title}</div>
              <div className="sub__flow-desc">{node.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="note sub__note">
        * Valores, contrapartidas e prazos seguem as regras do edital FAPESC/FINEP que estiver aberto na época da submissão.
      </p>
    </div>
  );
}
