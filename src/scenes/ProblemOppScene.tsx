import type React from 'react';
import { SceneHead, visibleClass } from '../engine/anim';

export const PROBLEM_OPP_STEPS = 4;

const COMPARE_ROWS = [
  { metric: 'Escala de Receita', shop: 'Presa na hora técnica e na vaga do pátio', spinoff: 'Engenharia feita 1× e vendida em lote' },
  { metric: 'Margem em Eletrônica', shop: 'Revenda de terceiros com margem apertada', spinoff: 'Produto próprio com margem de fabricante' },
  { metric: 'Dependência Externa', shop: 'Dólar, prazo e suporte de importados', spinoff: 'Controle total de firmware, CAN e suporte' },
  { metric: 'Força da Marca', shop: 'Valor fica só no serviço entregue no dia', spinoff: 'Linha própria com a cara da RennWerke + pista' },
];

export function ProblemOppScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, PROBLEM_OPP_STEPS - 1));

  return (
    <div className="po">
      <SceneHead eyebrow="O Cenário & A Oportunidade" title="Ir além do limite da hora de bancada" />

      <div className="po__top-grid">
        <article className="panel panel--dim amb-sheen">
          <div className="panel__tag panel__tag--bad">Limite da Oficina Tradicional</div>
          <h3 className="display panel__h3">Só Serviço &amp; Pátio</h3>
          <ul className="bullets">
            <li>Faturamento bate no teto de horas de bancada, elevador e agenda de acerto</li>
            <li>Eletrônica de terceiros deixa pouca margem e prende a oficina a fornecedores</li>
            <li>Todo o know-how que sai do dinamômetro acaba não virando produto recorrente</li>
          </ul>
        </article>

        <article className={visibleClass('panel panel--lit amb-sheen', s >= 1)} style={{ '--amb-i': 1 } as React.CSSProperties}>
          <div className="panel__tag panel__tag--good">Onde Está a Virada</div>
          <h3 className="display panel__h3">Oficina + Linha Própria</h3>
          <ul className="bullets">
            <li>Peças eletrônicas próprias instaladas nos carros da casa e vendidas pro Brasil todo</li>
            <li>Testar e provar no dinamômetro e na pista vira o melhor argumento de venda</li>
            <li>Soma o giro da oficina com margem de produto de alta performance</li>
          </ul>
        </article>
      </div>

      <div className={visibleClass('po__table-wrap amb-sheen', s >= 2)} style={{ '--amb-i': 2 } as React.CSSProperties}>
        <table className="cmp-table">
          <thead>
            <tr>
              <th>Ponto</th>
              <th>Oficina Tradicional</th>
              <th>Oficina + Linha Própria de Hardware</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row) => (
              <tr key={row.metric}>
                <td className="cmp-table__key">{row.metric}</td>
                <td className="cmp-table__old">{row.shop}</td>
                <td className="cmp-table__new">{row.spinoff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={visibleClass('bottom-banner amb-sheen', s >= 3)} style={{ '--amb-i': 3 } as React.CSSProperties}>
        <span className="banner-pill">Na Prática</span>
        <span>
          Vocês já têm <strong>a marca, o dino e o canal com os clientes</strong>. Eu já tenho <strong>placa, firmware e projetos andando</strong>. Juntos dá pra construir produto sem tirar o foco da oficina.
        </span>
      </div>
    </div>
  );
}
