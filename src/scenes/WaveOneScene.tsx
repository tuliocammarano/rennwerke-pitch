import type React from 'react';
import { SceneHead, visibleClass } from '../engine/anim';

export const WAVE_ONE_STEPS = 4;

const PRODUCTS = [
  {
    badge: 'MAIS MADURO · PCB + CASE PRONTOS',
    title: 'EGT-CAN v2 + Switchpanel',
    maturity: 'PCB v2 (81×54 mm) · Firmware · Case 3D Tritan',
    specs: [
      '8 canais de temperatura/termopar + filtro exponencial',
      'CAN 2.0B 1 Mbps (29-bit, 100 Hz) compatível FuelTech',
      'Porta SW_PANEL integrada (2×4P) + USB-C',
    ],
    diff: 'Entrega EGT + switchpanel na mesma caixinha, com custo de placa bem abaixo dos importados.',
  },
  {
    badge: 'PROTÓTIPO RODANDO · CAN + BT',
    title: 'Display CAN OLED + Telemetria',
    maturity: 'Firmware funcional (SSD1306 + MCP2515 + BT)',
    specs: [
      'Display OLED 128×64 SPI limpo e legível pro painel',
      'Lê direto na rede CAN 1 Mbps (MAP, óleo, comb., O2)',
      'Ponte Bluetooth UART pra celular / datalog',
    ],
    diff: 'Mostrador compacto plug-and-play direto na CAN da injeção, sem precisar furar sensor extra.',
  },
  {
    badge: 'FIRMWARE PRONTO + APP ANDROID',
    title: 'Alarme, Bloqueio & Conforto BLE',
    maturity: 'ESP32 (IDF) + App Android APK + OTA Wi-Fi',
    specs: [
      'Tag BLE de presença com filtro RSSI e lógica anti-falha',
      'Corte de bomba, travas, 4 vidros sequenciais e teto solar',
      'Follow-me-home PWM nos milhas + config pelo navegador',
    ],
    diff: 'Segurança por presença + conforto estilo OEM pra clássicos e projetos preparados (ex.: BMW E36/E39).',
  },
];

export function WaveOneScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(step, WAVE_ONE_STEPS - 1));

  return (
    <div className="w1">
      <SceneHead eyebrow="O Que Já Está na Mão · Onda 1" title="Três produtos de giro rápido e baixo risco" />

      <div className="cards">
        {PRODUCTS.map((item, idx) => (
          <article className={visibleClass('card w1__card', s > idx)} key={item.title}>
            <div className="w1__badge">{item.badge}</div>
            <h3 className="w1__title">{item.title}</h3>
            <div className="w1__maturity">{item.maturity}</div>
            <ul className="w1__specs">
              {item.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
            <div className="w1__diff">
              <strong>Por que vende:</strong> {item.diff}
            </div>
          </article>
        ))}
      </div>

      <div className={visibleClass('bottom-banner amb-sheen', s >= 3)} style={{ '--amb-i': 2 } as React.CSSProperties}>
        <span className="banner-pill">Meta da Onda 1</span>
        <span>
          Fechar ajustes de placa, rodar nos carros da oficina e fazer o <strong>primeiro caixa real em 60–90 dias</strong> antes de escalar a ECU.
        </span>
      </div>
    </div>
  );
}
