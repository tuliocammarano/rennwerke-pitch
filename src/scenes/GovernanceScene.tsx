import type React from 'react';
import { SceneHead, visibleClass } from '../engine/anim';

export const GOVERNANCE_STEPS = 5;

const PILLARS = [
  {
    tag: '01 · CAIXA LIMPO',
    title: 'Separação Total de Caixas',
    text: 'O que é serviço PJ na oficina e o que é o CNPJ de produtos ficam totalmente separados — cada frente se sustenta sem misturar as contas.',
  },
  {
    tag: '02 · COMBINADO CLARO',
    title: 'Regras no Papel Desde o Início',
    text: 'Como somos amigos, o melhor jeito de manter a parceria saudável é deixar tudo transparente desde o dia 1: papéis, responsabilidades e expectativas.',
  },
  {
    tag: '03 · SOCIEDADE POR ENTREGAS',
    title: 'Vesting por Marcos Reais',
    text: 'A sociedade vai se consolidando conforme as entregas acontecem: validação da Onda 1, CNPJ aberto, edital submetido e lote piloto rodando.',
  },
];

const PLAN_30D = [
  { week: 'Semana 1', task: 'Bater o martelo no formato PJ (fixo + variável) e nos termos da parceria' },
  { week: 'Semana 2', task: 'Começar na oficina + definir lista de testes e peças da Onda 1' },
  { week: 'Semana 3', task: 'Colocar EGT-CAN v2 e Display CAN pra rodar em carro/dino da casa' },
  { week: 'Semana 4', task: 'Fechar a minuta da sociedade/metas + estruturar o projeto pros editais SC' },
];

export function GovernanceScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, GOVERNANCE_STEPS - 1));

  return (
    <div className="gov">
      <SceneHead eyebrow="Combinado & Próximos Passos" title="Regras simples e plano pros próximos 30 dias" />

      <div className="gov__pillars">
        {PILLARS.map((item, idx) => (
          <article className={visibleClass('card gov__card', s > idx)} key={item.title}>
            <div className="gov__tag">{item.tag}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className={visibleClass('gov__timeline amb-sheen', s >= 3)} style={{ '--amb-i': 2 } as React.CSSProperties}>
        <div className="gov__tl-head">Plano Prático · Próximos 30 Dias</div>
        <div className="gov__tl-grid">
          {PLAN_30D.map((item) => (
            <div className="gov__tl-item" key={item.week}>
              <div className="gov__tl-week">{item.week}</div>
              <div className="gov__tl-task">{item.task}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={visibleClass('thanks', s >= 4)}>
        <div className="rw-wordmark rw-wordmark--lg">
          <div className="rw-wordmark__main">RennWerke</div>
          <div className="rw-wordmark__sub">
            <span className="rw-wordmark__line" />
            <span>AUTOSPORT</span>
            <span className="rw-wordmark__line" />
          </div>
        </div>
        <h2 className="display thanks__title">Bora começar pelo Trilho 1?</h2>
        <p className="thanks__sub">
          Tulio Rodrigues · Parceria Técnica &amp; Linha Própria de Eletrônica · Palhoça, SC
        </p>
      </div>
    </div>
  );
}
