import type React from 'react';
import { CountUp, SceneHead, visibleClass } from '../engine/anim';

export const WAVE_TWO_STEPS = 4;

const PILOT_STEPS = [
  {
    num: '01',
    title: 'Revisão de Fonte & Potência (Rev 2)',
    desc: 'Colocar buck-boost integrado pra partida (queda de bateria ~5V), cobre 2 oz nos drenos e proteções ESD/TVS nos conectores.',
  },
  {
    num: '02',
    title: 'Bancada Antes do Motor',
    desc: 'Fechar timing externo (SPI/CDC), conferir pinagem física da EBAZ4205 e testar tudo com fonte limitada, carga simulada e osciloscópio.',
  },
  {
    num: '03',
    title: 'Dinamômetro & Lote Piloto',
    desc: 'Primeiro giro controlado no dino da RennWerke, mapas base validados e produção do lote piloto com recurso de fomento.',
  },
];

export function WaveTwoScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, WAVE_TWO_STEPS - 1));

  return (
    <div className="w2">
      <SceneHead eyebrow="Produto Âncora · Onda 2 (ECU Programável)" title="ECU Híbrida FPGA + ARM (Zynq-7010)" />

      <div className="w2__grid">
        <article className="panel panel--lit amb-sheen">
          <div className="w2__head-row">
            <span className="chip">
              <span className="chip__dot dot--blue" />
              O Que Já Está Pronto
            </span>
            <span className="w2__pill">0 Erros ERC / DRC</span>
          </div>

          <div className="w2__stats">
            <div className="w2__stat">
              <div className="w2__stat-num display">
                <CountUp to={33} active={true} />
              </div>
              <div className="w2__stat-lbl">Módulos C (ARM)</div>
            </div>
            <div className="w2__stat">
              <div className="w2__stat-num display">
                <CountUp to={7} active={true} />
              </div>
              <div className="w2__stat-lbl">Blocos FPGA (RTL)</div>
            </div>
            <div className="w2__stat">
              <div className="w2__stat-num display">
                <CountUp to={22} active={true} />
              </div>
              <div className="w2__stat-lbl">Testes &amp; TBs</div>
            </div>
          </div>

          <ul className="bullets w2__bullets">
            <li><strong>Placa 6 camadas (96,5×96,5 mm):</strong> plug-and-play no chicote <strong>FuelTech 52 vias</strong>, 6 ignições, 9 MOSFETs, <code>L9733</code>, 24 ADCs 12-bit, <code>MAX9926</code>, CAN e ESP32 Wi-Fi/BT</li>
            <li><strong>FPGA Artix-7 @ 100 MHz:</strong> roda fônica 60-2, agendador angular em hardware, <em>output guard</em> e SPI master (síntese fechada com <code>WNS +0,802 ns</code>)</li>
            <li><strong>ARM Cortex-A9 + Software:</strong> malha fechada lambda, boost, launch, EGT por cilindro, knock, CAN PDM/Dash + compatível <strong>TunerStudio</strong> &amp; <strong>ECU Studio Web</strong></li>
          </ul>
        </article>

        <article className={visibleClass('panel panel--amber amb-sheen', s >= 1)} style={{ '--amb-i': 1 } as React.CSSProperties}>
          <div className="w2__head-row">
            <span className="chip">
              <span className="chip__dot dot--amber" />
              O Que Falta pro Lote Piloto
            </span>
            <span className="w2__pill w2__pill--amber">
              <span className="status-dot dot--amber amb-breathe" />
              Pé no Chão
            </span>
          </div>

          <div className="w2__steps">
            {PILOT_STEPS.map((st, idx) => (
              <div
                key={st.num}
                className={visibleClass('w2__step', s >= 1 + (idx > 0 ? 1 : 0))}
              >
                <div className="w2__step-num display">{st.num}</div>
                <div>
                  <div className="w2__step-title">{st.title}</div>
                  <p className="w2__step-desc">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className={visibleClass('bottom-banner amb-sheen', s >= 3)} style={{ '--amb-i': 2 } as React.CSSProperties}>
        <span className="banner-pill">Pulo do Gato</span>
        <span>
          Arquitetura <strong>FPGA + ARM</strong> no padrão de chicote mais popular do Brasil — precisão de ignição em hardware com custo de fabricação competitivo.
        </span>
      </div>
    </div>
  );
}
