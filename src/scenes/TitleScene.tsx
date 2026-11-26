export function TitleScene() {
  return (
    <div className="title">
      <div className="title__backdrop" aria-hidden="true">
        <div className="title__grid" />
        <div className="title__sweep" />
        <svg viewBox="0 0 700 900" className="title__lines">
          <path d="M 80 760 L 220 760 L 310 540 L 430 540 L 520 260 L 650 260" className="title__trace-base" />
          <path d="M 80 760 L 220 760 L 310 540 L 430 540 L 520 260 L 650 260" className="title__trace-flow amb-flow" />
          <path d="M 120 820 L 280 820 L 370 620 L 490 620 L 580 340 L 670 340" className="title__trace-dim" />
        </svg>
      </div>

      <aside className="title__rail">
        <div className="rw-wordmark">
          <div className="rw-wordmark__main">RennWerke</div>
          <div className="rw-wordmark__sub">
            <span className="rw-wordmark__line" />
            <span>AUTOSPORT</span>
            <span className="rw-wordmark__line" />
          </div>
        </div>

        <div className="title__rail-meta">
          <span>PALHOÇA · SC</span>
          <span>PARCERIA TÉCNICA</span>
          <span>LINHA PRÓPRIA</span>
        </div>
      </aside>

      <div className="title__main">
        <p className="eyebrow">IDEIA DE PARCERIA · DOIS TRILHOS PARALELOS</p>
        <h1 className="display">Parceria Técnica &amp; Eletrônica Própria</h1>
        <p className="title__tagline">
          Reforçar a frente técnica da oficina hoje e tirar do papel nossa linha própria de eletrônica automotiva — <strong>sem pesar no caixa da RennWerke</strong>.
        </p>
      </div>

      <div className="title__footer">
        Tulio Rodrigues · Eletrônica Automotiva, Hardware &amp; Firmware
      </div>
    </div>
  );
}
