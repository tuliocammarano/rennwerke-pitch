import type React from 'react';
import { SceneHead, visibleClass } from '../engine/anim';

export const TWO_TRACKS_STEPS = 4;

export function TwoTracksScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, TWO_TRACKS_STEPS - 1));

  return (
    <div className="tt">
      <SceneHead eyebrow="Como Funciona na Prática" title="Dois trilhos paralelos, sem apertar o caixa" />

      <div className="tt__diagram">
        {/* Track 1: Short term */}
        <section className="tt__track tt__track--1 amb-sheen">
          <div className="tt__track-head">
            <span className="chip">
              <span className="chip__dot dot--amber" />
              Trilho 1 · Agora (Dia 1)
            </span>
            <span className="tt__pill tt__pill--amber">
              <span className="status-dot dot--amber amb-ping" />
              Operação Oficina · PJ
            </span>
          </div>

          <h3 className="display tt__h3">Frente Técnica &amp; Eletrônica</h3>
          <p className="tt__sub">Entro como PJ pra segurar a parte eletrônica pesada da oficina e gerar resultado já no curto prazo.</p>

          <ul className="bullets">
            <li><strong>Dia a dia:</strong> chicotes sob medida, acerto/calibração, diagnóstico chato e integração CAN</li>
            <li><strong>Formato:</strong> fixo enxuto + variável atrelado às entregas e acertos que entrarem</li>
            <li><strong>Caixa tranquilo:</strong> a frente técnica se paga com a própria produção da oficina</li>
          </ul>
        </section>

        {/* Center separation wall */}
        <div className={visibleClass('tt__divider', s >= 1)} aria-hidden="true">
          <svg viewBox="0 0 120 360" className="tt__svg">
            <line x1="60" y1="10" x2="60" y2="350" className="svg-line-base" />
            <line x1="60" y1="10" x2="60" y2="350" className="svg-line-flow amb-flow" />
          </svg>
          <span className="tt__divider-badge">CAIXAS SEPARADOS</span>
        </div>

        {/* Track 2: Medium term */}
        <section className={visibleClass('tt__track tt__track--2 amb-sheen', s >= 1)} style={{ '--amb-i': 1 } as React.CSSProperties}>
          <div className="tt__track-head">
            <span className="chip">
              <span className="chip__dot dot--blue" />
              Trilho 2 · Médio Prazo
            </span>
            <span className="tt__pill tt__pill--blue">
              <span className="status-dot dot--blue amb-breathe" />
              Spin-off · Novo CNPJ
            </span>
          </div>

          <h3 className="display tt__h3">Linha Própria de Produtos</h3>
          <p className="tt__sub">Um CNPJ separado focado em eletrônica embarcada automotiva — já estruturado pra buscar fomento em SC.</p>

          <div className={visibleClass('tt__split', s >= 2)}>
            <div className="tt__contrib">
              <div className="tt__contrib-title tt__contrib-title--amber">Do Meu Lado (Tulio)</div>
              <p>Engenharia de hardware e firmware, projeto das PCBs, programação da ECU e evolução técnica dos produtos.</p>
            </div>
            <div className="tt__contrib">
              <div className="tt__contrib-title tt__contrib-title--blue">Do Lado da RennWerke</div>
              <p>A marca, a estrutura real de validação (dinamômetro e pista) e a força comercial com os clientes.</p>
            </div>
          </div>
        </section>
      </div>

      <div className={visibleClass('bottom-banner amb-sheen', s >= 3)} style={{ '--amb-i': 2 } as React.CSSProperties}>
        <span className="banner-pill">Regra de Ouro</span>
        <span>
          A oficina <strong>não banca P&amp;D</strong> com o giro do mês, e o negócio de produtos cresce com <strong>vendas da Onda 1 + fomento a fundo perdido</strong>.
        </span>
      </div>
    </div>
  );
}
