'use client';

/*
 * Portfólio de Mateus Tomaz — página inteira em um componente.
 *
 * O texto e o layout ficam aqui (JSX). O estado e as animações de rolagem
 * ficam em src/lib/portfolio-controller.ts.
 */

import { Fragment, useEffect, useReducer, useRef, type CSSProperties } from 'react';
import { PortfolioController } from '@/lib/portfolio-controller';

// estilos inline aceitam também variáveis CSS (--k, --sheen...)
const st = (o: Record<string, string | number>) => o as CSSProperties;

export default function Portfolio({ accent = '#67b25f' }: { accent?: string }) {
  const ctlRef = useRef<PortfolioController | null>(null);
  if (!ctlRef.current) ctlRef.current = new PortfolioController({ accent });
  const ctl = ctlRef.current;

  const [, rerender] = useReducer((n: number) => n + 1, 0);
  ctl.onChange = rerender;

  const mounted = useRef(false);
  useEffect(() => {
    ctl.componentDidMount();
    mounted.current = true;
    return () => {
      mounted.current = false;
      ctl.componentWillUnmount();
    };
  }, [ctl]);

  useEffect(() => {
    if (mounted.current) ctl.componentDidUpdate();
  });

  const v = ctl.renderVals();

  return (
    <div ref={v.setRoot} style={st({background: "#0A0A0B", color: "#FAFAFA", fontFamily: "'Geist', system-ui, sans-serif", minHeight: "100vh", overflowX: "clip"})}>
      {/* Abertura */}
      <div className="splash" aria-hidden="true">
        <div className="splash-logo" style={st({display: "flex", alignItems: "center", gap: "12px", color: "#FAFAFA"})}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M3.5 18V6.5l8.5 7 8.5-7V18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <span style={st({fontSize: "18px", fontWeight: "600", letterSpacing: "-0.01em"})}>Mateus Tomaz</span>
        </div>
      </div>
      {/* Menu */}
      <nav ref={v.setNav} className="pnav" aria-label="Navegação principal">
        <a href="#top" aria-label="Mateus Tomaz, voltar ao início" style={st({gap: "8px", fontWeight: "600"})}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3.5 18V6.5l8.5 7 8.5-7V18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <span className="opt">Mateus Tomaz</span>
        </a>
        {" "}
        <a href="#about" data-nav="about">Sobre</a>
        {" "}
        <a href="#work" data-nav="work">Projetos</a>
        {" "}
        <a href="#certs" data-nav="certs" className="opt">Certificados</a>
        {" "}
        <a href="#contact" data-nav="contact" className="pnav-cta">Contato</a>
      </nav>
      {/* Acessibilidade */}
      <div className="a11y" data-open={v.a11yOpen}>
        <button type="button" className="a11y-tab" onClick={v.toggleA11y} aria-expanded={v.a11yOpen} aria-controls="a11y-panel" aria-label="Acessibilidade" title="Acessibilidade">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="4.5" r="2" />
            <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5L8.5 21M12 14.5l3.5 6.5" />
          </svg>
        </button>
        {v.a11yShow ? (
          <>
            <div id="a11y-panel" className="a11y-panel" role="dialog" aria-label="Opções de acessibilidade">
              <p className="a11y-title">Acessibilidade</p>
              {(v.a11yOpts as any[]).map((o: any, o_i: number) => (
                <Fragment key={o_i}>
                  <div className="a11y-row">
                    <div>
                      <span className="a11y-name" id={o.id}>{o.name}</span>
                      {" "}
                      <span className="a11y-desc">{o.desc}</span>
                    </div>
                    <button type="button" role="switch" className="sw" aria-checked={o.on} aria-labelledby={o.id} onClick={o.toggle}>
                      <i />
                    </button>
                  </div>
                </Fragment>
              ))}
              <button type="button" className="a11y-reset" onClick={v.resetA11y}>Restaurar padrão</button>
            </div>
          </>
        ) : null}
      </div>
      {/* Certificado ampliado */}
      {v.lbOpen ? (
        <>
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={v.lbAlt} onClick={v.lbClose}>
            <button type="button" className="lb-close" onClick={v.lbClose} aria-label="Fechar certificado">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {" "}
            <img src={v.lbImg} alt={v.lbAlt} />
            <div className="lb-bar">
              <span style={st({fontWeight: "600", color: "#FAFAFA"})}>{v.lbTitle}</span>
              <span style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#A1A1AA"})}>{v.lbMeta}</span>
            </div>
          </div>
        </>
      ) : null}
      {/* Cursor */}
      <div ref={v.setCur} className="ccur" aria-hidden="true">
        <svg viewBox="0 0 26 26">
          <path d="M4 3l17 9.2-7.4 1.6L10.4 21z" fill="#09090B" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
      {/* HERO: notebook abre e a câmera mergulha na tela */}
      <section id="top" className="hero" data-hero="">
        <div className="hero-sticky">
          <div className="hero-text" data-htext="">
            <div className="up u1" style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 12px 6px 10px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #E4E4E7", fontSize: "12px", fontWeight: "500", color: "#3F3F46"})}>
              <span className="pulse" style={st({width: "7px", height: "7px", borderRadius: "50%", background: v.accent})} />
              Disponível para novas oportunidades{" "}
            </div>
            <h1 className="up u2" style={st({margin: "22px 0 0", fontSize: "clamp(38px, 4.6vw, 68px)", lineHeight: "1.02", letterSpacing: "-0.045em", fontWeight: "600"})}>
              Interfaces rápidas,
              <br />
              feitas com{" "}
              <span style={st({color: "#71717A"})}>{v.heroWord}</span>
              <span className="caret" aria-hidden="true" style={st({color: "#A1A1AA", fontWeight: "300"})}>|</span>
            </h1>
            <p className="up u3" style={st({margin: "20px 0 0", maxWidth: "440px", fontSize: "16px", lineHeight: "1.6", color: "#52525B"})}>Desenvolvedor front-end. Crio sistemas web, dashboards em tempo real e interfaces responsivas, com código limpo e foco em performance.</p>
            <div className="up u4" style={st({marginTop: "28px", display: "flex", alignItems: "center", gap: "14px"})}>
              <div style={st({display: "flex"})}>
                <a href="https://github.com/mateustomaz1" aria-label="GitHub" style={st({width: "38px", height: "38px", borderRadius: "50%", background: "#18181B", color: "#FAFAFA", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #F5F5F4"})}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                  </svg>
                </a>
                {" "}
                <a href="https://www.linkedin.com/in/mateus-tomaz-270b30204/" target="_blank" rel="noopener" aria-label="LinkedIn de Mateus Tomaz" style={st({marginLeft: "-8px", width: "38px", height: "38px", borderRadius: "50%", background: "#2563EB", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #F5F5F4", fontWeight: "800", fontSize: "14px"})}>in</a>
                {" "}
                <a href="mailto:mateustomaz147@gmail.com" aria-label="E-mail" style={st({marginLeft: "-8px", width: "38px", height: "38px", borderRadius: "50%", background: v.accent, color: "#09090B", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #F5F5F4"})}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </a>
                {" "}
                <a href="tel:+5583996368197" aria-label="Telefone" style={st({marginLeft: "-8px", width: "38px", height: "38px", borderRadius: "50%", background: "#FFFFFF", color: "#18181B", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #E4E4E7"})}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </a>
              </div>
              <div style={st({lineHeight: "1.3"})}>
                <div style={st({fontSize: "13px", fontWeight: "600"})}>Vamos nos conectar</div>
                <div style={st({fontSize: "12px", color: "#71717A"})}>Acompanhe meu trabalho</div>
              </div>
            </div>
          </div>
          <div className="lap-wrap" data-lapwrap="" aria-hidden="true">
            <div className="laptop" data-laptop="">
              <div className="lt-base">
                <div className="lt-shadow" />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#5E6983", transform: "translateZ(calc(var(--t) * -0.0714))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#5B657F", transform: "translateZ(calc(var(--t) * -0.1429))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#58627B", transform: "translateZ(calc(var(--t) * -0.2143))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#545E76", transform: "translateZ(calc(var(--t) * -0.2857))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#515B72", transform: "translateZ(calc(var(--t) * -0.3571))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#4E576E", transform: "translateZ(calc(var(--t) * -0.4286))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#4B546A", transform: "translateZ(calc(var(--t) * -0.5))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#475065", transform: "translateZ(calc(var(--t) * -0.5714))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#444D61", transform: "translateZ(calc(var(--t) * -0.6429))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#41495D", transform: "translateZ(calc(var(--t) * -0.7143))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#3E4659", transform: "translateZ(calc(var(--t) * -0.7857))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#3A4254", transform: "translateZ(calc(var(--t) * -0.8571))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#373F50", transform: "translateZ(calc(var(--t) * -0.9286))"})} />
                <div className="lt-layer" style={st({borderRadius: "0 0 var(--rad) var(--rad)", background: "#343B4C", transform: "translateZ(calc(var(--t) * -1.0))"})} />
                <div className="lt-face lt-deck">
                  <span className="lt-hingebar" />
                  {" "}
                  <span className="lt-grill" style={st({left: "4%"})} />
                  {" "}
                  <span className="lt-grill" style={st({right: "4%"})} />
                  <div className="lt-keys">
                    <div className="kr fn">
                      <span style={st({flexGrow: "1.5"})}>esc</span>
                      <span style={st({flexGrow: "1"})}>F1</span>
                      <span style={st({flexGrow: "1"})}>F2</span>
                      <span style={st({flexGrow: "1"})}>F3</span>
                      <span style={st({flexGrow: "1"})}>F4</span>
                      <span style={st({flexGrow: "1"})}>F5</span>
                      <span style={st({flexGrow: "1"})}>F6</span>
                      <span style={st({flexGrow: "1"})}>F7</span>
                      <span style={st({flexGrow: "1"})}>F8</span>
                      <span style={st({flexGrow: "1"})}>F9</span>
                      <span style={st({flexGrow: "1"})}>F10</span>
                      <span style={st({flexGrow: "1"})}>F11</span>
                      <span style={st({flexGrow: "1"})}>F12</span>
                      <span className="tid" style={st({flexGrow: "1"})} />
                    </div>
                    <div className="kr">
                      <span style={st({flexGrow: "1"})}>`</span>
                      <span style={st({flexGrow: "1"})}>1</span>
                      <span style={st({flexGrow: "1"})}>2</span>
                      <span style={st({flexGrow: "1"})}>3</span>
                      <span style={st({flexGrow: "1"})}>4</span>
                      <span style={st({flexGrow: "1"})}>5</span>
                      <span style={st({flexGrow: "1"})}>6</span>
                      <span style={st({flexGrow: "1"})}>7</span>
                      <span style={st({flexGrow: "1"})}>8</span>
                      <span style={st({flexGrow: "1"})}>9</span>
                      <span style={st({flexGrow: "1"})}>0</span>
                      <span style={st({flexGrow: "1"})}>-</span>
                      <span style={st({flexGrow: "1"})}>=</span>
                      <span style={st({flexGrow: "1.5"})}>delete</span>
                    </div>
                    <div className="kr">
                      <span style={st({flexGrow: "1.5"})}>tab</span>
                      <span style={st({flexGrow: "1"})}>Q</span>
                      <span style={st({flexGrow: "1"})}>W</span>
                      <span style={st({flexGrow: "1"})}>E</span>
                      <span style={st({flexGrow: "1"})}>R</span>
                      <span style={st({flexGrow: "1"})}>T</span>
                      <span style={st({flexGrow: "1"})}>Y</span>
                      <span style={st({flexGrow: "1"})}>U</span>
                      <span style={st({flexGrow: "1"})}>I</span>
                      <span style={st({flexGrow: "1"})}>O</span>
                      <span style={st({flexGrow: "1"})}>P</span>
                      <span style={st({flexGrow: "1"})}>[</span>
                      <span style={st({flexGrow: "1"})}>]</span>
                      <span style={st({flexGrow: "1"})}>\</span>
                    </div>
                    <div className="kr">
                      <span style={st({flexGrow: "1.8"})}>caps</span>
                      <span style={st({flexGrow: "1"})}>A</span>
                      <span style={st({flexGrow: "1"})}>S</span>
                      <span style={st({flexGrow: "1"})}>D</span>
                      <span style={st({flexGrow: "1"})}>F</span>
                      <span style={st({flexGrow: "1"})}>G</span>
                      <span style={st({flexGrow: "1"})}>H</span>
                      <span style={st({flexGrow: "1"})}>J</span>
                      <span style={st({flexGrow: "1"})}>K</span>
                      <span style={st({flexGrow: "1"})}>L</span>
                      <span style={st({flexGrow: "1"})}>;</span>
                      <span style={st({flexGrow: "1"})}>'</span>
                      <span style={st({flexGrow: "1.7"})}>return</span>
                    </div>
                    <div className="kr">
                      <span style={st({flexGrow: "2.3"})}>shift</span>
                      <span style={st({flexGrow: "1"})}>Z</span>
                      <span style={st({flexGrow: "1"})}>X</span>
                      <span style={st({flexGrow: "1"})}>C</span>
                      <span style={st({flexGrow: "1"})}>V</span>
                      <span style={st({flexGrow: "1"})}>B</span>
                      <span style={st({flexGrow: "1"})}>N</span>
                      <span style={st({flexGrow: "1"})}>M</span>
                      <span style={st({flexGrow: "1"})}>,</span>
                      <span style={st({flexGrow: "1"})}>.</span>
                      <span style={st({flexGrow: "1"})}>/</span>
                      <span style={st({flexGrow: "2.2"})}>shift</span>
                    </div>
                    <div className="kr">
                      <span style={st({flexGrow: "1"})}>fn</span>
                      <span style={st({flexGrow: "1"})}>ctrl</span>
                      <span style={st({flexGrow: "1"})}>opt</span>
                      <span style={st({flexGrow: "1.25"})}>cmd</span>
                      <span style={st({flexGrow: "5"})} />
                      <span style={st({flexGrow: "1.25"})}>cmd</span>
                      <span style={st({flexGrow: "1"})}>opt</span>
                      <span style={st({flexGrow: "1"})}>◀</span>
                      <span style={st({flexGrow: "1"})}>▲</span>
                      <span style={st({flexGrow: "1"})}>▶</span>
                    </div>
                  </div>
                  <div className="lt-pad" />
                </div>
                <div className="lt-notch" />
              </div>
              <div className="lt-lid" data-lid="">
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#3E4659", transform: "translateZ(calc(var(--t) * -0.0514))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#40485C", transform: "translateZ(calc(var(--t) * -0.1029))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#424A5E", transform: "translateZ(calc(var(--t) * -0.1543))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#444D61", transform: "translateZ(calc(var(--t) * -0.2057))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#464F64", transform: "translateZ(calc(var(--t) * -0.2571))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#485167", transform: "translateZ(calc(var(--t) * -0.3086))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#4A546A", transform: "translateZ(calc(var(--t) * -0.36))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#4C566C", transform: "translateZ(calc(var(--t) * -0.4114))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#4E586F", transform: "translateZ(calc(var(--t) * -0.4629))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#505A72", transform: "translateZ(calc(var(--t) * -0.5143))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#525C74", transform: "translateZ(calc(var(--t) * -0.5657))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#545F77", transform: "translateZ(calc(var(--t) * -0.6171))"})} />
                <div className="lt-layer" style={st({borderRadius: "var(--rad)", background: "#56617A", transform: "translateZ(calc(var(--t) * -0.6686))"})} />
                <div className="lt-face lt-back">
                  <svg width="0" height="0" style={st({position: "absolute"})} aria-hidden="true">
                    <defs>
                      <linearGradient id="stkgloss" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#fff" stopOpacity=".5" />
                        <stop offset=".38" stopColor="#fff" stopOpacity=".1" />
                        <stop offset=".42" stopColor="#fff" stopOpacity="0" />
                        <stop offset=".85" stopColor="#000" stopOpacity="0" />
                        <stop offset="1" stopColor="#000" stopOpacity=".12" />
                      </linearGradient>
                      <radialGradient id="visor" cx=".35" cy=".3" r=".8">
                        <stop offset="0" stopColor="#6366F1" stopOpacity=".55" />
                        <stop offset="1" stopColor="#111827" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#F8FAFC" />
                        <stop offset=".35" stopColor="#9AA5BB" />
                        <stop offset=".5" stopColor="#E2E8F0" />
                        <stop offset=".7" stopColor="#7C879E" />
                        <stop offset="1" stopColor="#CBD5E1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {" "}
                  <span className="lt-logo">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M3.5 18V6.5l8.5 7 8.5-7V18" stroke="url(#chrome)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "5%", top: "7%", width: "15%", transform: "rotate(-9deg)"})}>
                    <svg viewBox="0 0 100 80">
                      <rect x="5" y="5" width="90" height="70" rx="18" fill="#0A0A0C" stroke="#fff" strokeWidth="7" />
                      <text x="50" y="54" textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="900" fontSize="38" fill="#fff" letterSpacing="-2">MT</text>
                      <path d="M68 22h12" stroke={v.accent} strokeWidth="6" strokeLinecap="round" />
                      <rect fill="url(#stkgloss)" style={st({pointerEvents: "none"})} x="5" y="5" width="90" height="70" rx="18" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "24%", top: "5%", width: "10%", transform: "rotate(10deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <path d="M50 5L89 27v46L50 95 11 73V27z" fill="#7C3AED" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
                      <g fill="none" stroke="#C4B5FD" strokeWidth="3" strokeLinejoin="round">
                        <path d="M50 22L76 66H24z" />
                        <path d="M50 5v17M89 27L76 66M11 27l13 39M50 95l26-29M50 95L24 66M89 73L76 66M11 73l13-7M11 27l39-5 39 5" />
                      </g>
                      <text x="50" y="56" textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="900" fontSize="20" fill="#fff">20</text>
                      <path fill="url(#stkgloss)" style={st({pointerEvents: "none"})} d="M50 5L89 27v46L50 95 11 73V27z" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "40%", top: "8%", width: "9%", transform: "rotate(-8deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="#20232A" stroke="#fff" strokeWidth="7" />
                      <g fill="none" stroke="#61DAFB" strokeWidth="4.5">
                        <ellipse cx="50" cy="50" rx="31" ry="12" />
                        <ellipse cx="50" cy="50" rx="31" ry="12" transform="rotate(60 50 50)" />
                        <ellipse cx="50" cy="50" rx="31" ry="12" transform="rotate(120 50 50)" />
                      </g>
                      <circle cx="50" cy="50" r="6" fill="#61DAFB" />
                      <circle fill="url(#stkgloss)" style={st({pointerEvents: "none"})} cx="50" cy="50" r="45" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({right: "5%", top: "8%", width: "20%", transform: "rotate(-4deg)"})}>
                    <svg viewBox="0 0 160 56">
                      <rect x="4" y="4" width="152" height="48" rx="12" fill="#0A0A0C" stroke="#C9CED8" strokeWidth="6" />
                      <circle cx="20" cy="18" r="3.4" fill="#FF5F57" />
                      <circle cx="31" cy="18" r="3.4" fill="#FEBC2E" />
                      <circle cx="42" cy="18" r="3.4" fill="#28C840" />
                      <text x="74" y="40" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="15" fill="#E4E4E7">hello world</text>
                      <rect x="131" y="28" width="7" height="14" fill={v.accent} />
                      <rect fill="url(#stkgloss)" style={st({pointerEvents: "none"})} x="4" y="4" width="152" height="48" rx="12" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({right: "29%", top: "24%", width: "8%", transform: "rotate(-10deg)"})}>
                    <svg viewBox="0 0 104 92">
                      <rect x="16" y="4" width="24" height="24" fill="#fff" />
                      <rect x="28" y="4" width="24" height="24" fill="#fff" />
                      <rect x="52" y="4" width="24" height="24" fill="#fff" />
                      <rect x="64" y="4" width="24" height="24" fill="#fff" />
                      <rect x="4" y="16" width="24" height="24" fill="#fff" />
                      <rect x="16" y="16" width="24" height="24" fill="#fff" />
                      <rect x="28" y="16" width="24" height="24" fill="#fff" />
                      <rect x="40" y="16" width="24" height="24" fill="#fff" />
                      <rect x="52" y="16" width="24" height="24" fill="#fff" />
                      <rect x="64" y="16" width="24" height="24" fill="#fff" />
                      <rect x="76" y="16" width="24" height="24" fill="#fff" />
                      <rect x="4" y="28" width="24" height="24" fill="#fff" />
                      <rect x="16" y="28" width="24" height="24" fill="#fff" />
                      <rect x="28" y="28" width="24" height="24" fill="#fff" />
                      <rect x="40" y="28" width="24" height="24" fill="#fff" />
                      <rect x="52" y="28" width="24" height="24" fill="#fff" />
                      <rect x="64" y="28" width="24" height="24" fill="#fff" />
                      <rect x="76" y="28" width="24" height="24" fill="#fff" />
                      <rect x="16" y="40" width="24" height="24" fill="#fff" />
                      <rect x="28" y="40" width="24" height="24" fill="#fff" />
                      <rect x="40" y="40" width="24" height="24" fill="#fff" />
                      <rect x="52" y="40" width="24" height="24" fill="#fff" />
                      <rect x="64" y="40" width="24" height="24" fill="#fff" />
                      <rect x="28" y="52" width="24" height="24" fill="#fff" />
                      <rect x="40" y="52" width="24" height="24" fill="#fff" />
                      <rect x="52" y="52" width="24" height="24" fill="#fff" />
                      <rect x="40" y="64" width="24" height="24" fill="#fff" />
                      <rect x="22" y="10" width="12" height="12" fill="#E11D48" />
                      <rect x="34" y="10" width="12" height="12" fill="#E11D48" />
                      <rect x="58" y="10" width="12" height="12" fill="#E11D48" />
                      <rect x="70" y="10" width="12" height="12" fill="#E11D48" />
                      <rect x="10" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="22" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="34" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="46" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="58" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="70" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="82" y="22" width="12" height="12" fill="#E11D48" />
                      <rect x="10" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="22" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="34" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="46" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="58" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="70" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="82" y="34" width="12" height="12" fill="#E11D48" />
                      <rect x="22" y="46" width="12" height="12" fill="#E11D48" />
                      <rect x="34" y="46" width="12" height="12" fill="#E11D48" />
                      <rect x="46" y="46" width="12" height="12" fill="#E11D48" />
                      <rect x="58" y="46" width="12" height="12" fill="#E11D48" />
                      <rect x="70" y="46" width="12" height="12" fill="#E11D48" />
                      <rect x="34" y="58" width="12" height="12" fill="#E11D48" />
                      <rect x="46" y="58" width="12" height="12" fill="#E11D48" />
                      <rect x="58" y="58" width="12" height="12" fill="#E11D48" />
                      <rect x="46" y="70" width="12" height="12" fill="#E11D48" />
                      <rect x="22" y="22" width="12" height="12" fill="#FB7185" />
                      <rect fill="url(#stkgloss)" style={st({pointerEvents: "none"})} x="16" y="4" width="24" height="24" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "5%", top: "38%", width: "16%", transform: "rotate(9deg)"})}>
                    <svg viewBox="0 0 140 80">
                      <path d="M38 8h64c20 0 32 14 34 34l2 14c2 12-6 20-16 20-8 0-12-5-17-12l-5-6H40l-5 6c-5 7-9 12-17 12C8 76 0 68 2 56l2-14C6 22 18 8 38 8z" fill="#3F3F46" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
                      <path d="M30 30h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#E4E4E7" />
                      <circle cx="100" cy="34" r="6" fill="#EF4444" />
                      <circle cx="114" cy="46" r="6" fill="#3B82F6" />
                      <circle cx="88" cy="46" r="6" fill="#22C55E" />
                      <circle cx="100" cy="58" r="6" fill="#EAB308" />
                      <rect x="60" y="30" width="20" height="5" rx="2.5" fill="#71717A" />
                      <path fill="url(#stkgloss)" style={st({pointerEvents: "none"})} d="M38 8h64c20 0 32 14 34 34l2 14c2 12-6 20-16 20-8 0-12-5-17-12l-5-6H40l-5 6c-5 7-9 12-17 12C8 76 0 68 2 56l2-14C6 22 18 8 38 8z" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "25%", top: "35%", width: "10%", transform: "rotate(-6deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="#0B1026" stroke="#fff" strokeWidth="7" />
                      <circle cx="22" cy="30" r="1.6" fill="#fff" />
                      <circle cx="78" cy="24" r="1.4" fill="#fff" />
                      <circle cx="82" cy="62" r="1.8" fill="#fff" />
                      <circle cx="50" cy="52" r="27" fill="#F1F5F9" />
                      <path d="M27 66h46v14H27z" fill="#E2E8F0" />
                      <rect x="44" y="70" width="12" height="7" rx="2" fill="#F97316" />
                      <ellipse cx="50" cy="50" rx="19" ry="16" fill="#111827" />
                      <ellipse cx="50" cy="50" rx="19" ry="16" fill="url(#visor)" />
                      <circle cx="57" cy="45" r="5" fill="#F59E0B" />
                      <ellipse cx="57" cy="45" rx="9" ry="2" fill="none" stroke="#FDE68A" strokeWidth="1.4" transform="rotate(-20 57 45)" />
                      <circle cx="42" cy="54" r="1.2" fill="#fff" />
                      <circle cx="47" cy="40" r="1" fill="#fff" />
                      <path d="M37 42c3-5 8-7 12-7" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />
                      <circle fill="url(#stkgloss)" style={st({pointerEvents: "none"})} cx="50" cy="50" r="45" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({right: "5%", top: "37%", width: "14%", transform: "rotate(6deg)"})}>
                    <svg viewBox="0 0 120 80">
                      <rect x="4" y="4" width="112" height="72" rx="12" fill="#0A0A0C" stroke="#fff" strokeWidth="7" />
                      <text x="60" y="46" textAnchor="middle" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="32" fill={v.accent}>404</text>
                      <text x="60" y="64" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#A1A1AA">sleep not found</text>
                      <rect fill="url(#stkgloss)" style={st({pointerEvents: "none"})} x="4" y="4" width="112" height="72" rx="12" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "46%", top: "66%", width: "10%", transform: "rotate(-6deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <path d="M14 82c-6 0-8-6-4-10C14 40 30 18 50 18s36 22 40 54c4 4 2 10-4 10z" fill="#fff" stroke="#fff" strokeWidth="12" strokeLinejoin="round" />
                      <path d="M14 82c-6 0-8-6-4-10C14 40 30 18 50 18s36 22 40 54c4 4 2 10-4 10z" fill="#8B5CF6" />
                      <path d="M24 78c-3 0-4-3-2-5C26 48 36 30 50 28" fill="none" stroke="#C4B5FD" strokeWidth="5" strokeLinecap="round" opacity=".7" />
                      <path d="M70 82v6c0 4 6 4 6 0v-6" fill="#8B5CF6" />
                      <ellipse cx="38" cy="54" rx="8" ry="10" fill="#fff" />
                      <ellipse cx="62" cy="54" rx="8" ry="10" fill="#fff" />
                      <circle cx="40" cy="56" r="5" fill="#1E1B4B" />
                      <circle cx="64" cy="56" r="5" fill="#1E1B4B" />
                      <circle cx="42" cy="53" r="1.8" fill="#fff" />
                      <circle cx="66" cy="53" r="1.8" fill="#fff" />
                      <path d="M45 68q5 4 10 0" fill="none" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="30" cy="66" r="3.5" fill="#F0ABFC" opacity=".8" />
                      <circle cx="70" cy="66" r="3.5" fill="#F0ABFC" opacity=".8" />
                      <path fill="url(#stkgloss)" style={st({pointerEvents: "none"})} d="M14 82c-6 0-8-6-4-10C14 40 30 18 50 18s36 22 40 54c4 4 2 10-4 10z" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "6%", bottom: "8%", width: "11%", transform: "rotate(-8deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="#FEF3C7" stroke="#fff" strokeWidth="7" />
                      <g fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round">
                        <path d="M38 20c-4 5 4 8 0 13M50 18c-4 5 4 8 0 13M62 20c-4 5 4 8 0 13" />
                      </g>
                      <path d="M28 40h40v20c0 11-9 18-20 18s-20-7-20-18z" fill="#78350F" />
                      <path d="M68 46h4c6 0 9 4 9 8s-3 8-9 8h-5" fill="none" stroke="#78350F" strokeWidth="5" />
                      <text x="48" y="64" textAnchor="middle" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11" fill="#FEF3C7">café.js</text>
                      <circle fill="url(#stkgloss)" style={st({pointerEvents: "none"})} cx="50" cy="50" r="45" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({left: "22%", bottom: "13%", width: "19%", transform: "rotate(4deg)"})}>
                    <svg viewBox="0 0 160 50">
                      <rect x="4" y="4" width="152" height="42" rx="21" fill="#DB2777" stroke="#fff" strokeWidth="6" />
                      <path d="M22 17l10 8-10 8z" fill="#fff" />
                      <text x="92" y="31" textAnchor="middle" fontFamily="Geist Mono, monospace" fontWeight="800" fontSize="13" fill="#fff" letterSpacing="1">PRESS START</text>
                      <rect fill="url(#stkgloss)" style={st({pointerEvents: "none"})} x="4" y="4" width="152" height="42" rx="21" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({right: "23%", bottom: "7%", width: "13%", transform: "rotate(-6deg)"})}>
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="#FACC15" stroke="#fff" strokeWidth="7" />
                      <circle cx="50" cy="50" r="36" fill="none" stroke="#0A0A0C" strokeWidth="2" strokeDasharray="3 3" />
                      <text x="50" y="38" textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="900" fontSize="8.5" fill="#0A0A0C">IT WORKS ON</text>
                      <path d="M38 50l8 8 16-16" fill="none" stroke="#0A0A0C" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <text x="50" y="74" textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="900" fontSize="8.5" fill="#0A0A0C">MY MACHINE</text>
                      <circle fill="url(#stkgloss)" style={st({pointerEvents: "none"})} cx="50" cy="50" r="45" />
                    </svg>
                  </span>
                  {" "}
                  <span className="stk" style={st({right: "5%", bottom: "9%", width: "11%", transform: "rotate(9deg)"})}>
                    <svg viewBox="0 0 100 104">
                      <path d="M50 6v12" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
                      <path d="M50 8v12" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
                      <circle cx="50" cy="8" r="6" fill={v.accent} stroke="#fff" strokeWidth="3" />
                      <rect x="12" y="22" width="76" height="66" rx="20" fill="#2DD4BF" stroke="#fff" strokeWidth="7" />
                      <rect x="22" y="36" width="56" height="30" rx="12" fill="#0F172A" />
                      <circle cx="37" cy="51" r="6" fill="#5EEAD4" />
                      <circle cx="63" cy="51" r="6" fill="#5EEAD4" />
                      <path d="M40 76h20" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
                      <path fill="url(#stkgloss)" style={st({pointerEvents: "none"})} d="M50 6v12" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                <div className="lt-face lt-front">
                  <span className="lt-notch-cam">
                    <span className="lt-cam" />
                  </span>
                  <div className="lt-screen" data-screen="">
                    <span className="lt-prompt">~/mateus $ node hello.js</span>
                    {" "}
                    <span className="hello">
                      <span data-ch="">h</span>
                      <span data-ch="">e</span>
                      <span data-ch="">l</span>
                      <span data-ch="">l</span>
                      <span data-ch="">o</span>
                      <span data-ch="">{" "}</span>
                      <span data-ch="">w</span>
                      <span data-ch="">o</span>
                      <span data-ch="">r</span>
                      <span data-ch="">l</span>
                      <span data-ch="">d</span>
                      <span className="cur" />
                    </span>
                  </div>
                  <span className="lt-chin">MacBook do Mateus</span>
                </div>
              </div>
            </div>
            <div className="tools">
              <span className="tool" data-tool="0" style={st({left: "2%", top: "22%"})}>
                <i style={st({background: "#61DAFB", color: "#09090B"})}>R</i>
                React
              </span>
              {" "}
              <span className="tool" data-tool="1" style={st({left: "18%", top: "0%"})}>
                <i style={st({background: "#09090B"})}>N</i>
                Next.js
              </span>
              {" "}
              <span className="tool" data-tool="2" style={st({left: "44%", top: "-6%"})}>
                <i style={st({background: "#3178C6"})}>TS</i>
                TypeScript
              </span>
              {" "}
              <span className="tool" data-tool="3" style={st({right: "14%", top: "0%"})}>
                <i style={st({background: "#2B7FFF"})}>VS</i>
                VS Code
              </span>
              {" "}
              <span className="tool" data-tool="4" style={st({right: "0%", top: "24%"})}>
                <i style={st({background: "#38BDF8"})}>tw</i>
                Tailwind
              </span>
              {" "}
              <span className="tool" data-tool="5" style={st({right: "0%", top: "52%"})}>
                <i style={st({background: "#5FA04E"})}>N</i>
                Node.js
              </span>
              {" "}
              <span className="tool" data-tool="6" style={st({right: "6%", top: "82%"})}>
                <i style={st({background: "#764ABC"})}>R</i>
                Redux
              </span>
              {" "}
              <span className="tool" data-tool="7" style={st({left: "0%", top: "52%"})}>
                <i style={st({background: "#F24E1E"})}>F</i>
                Figma
              </span>
              {" "}
              <span className="tool" data-tool="8" style={st({left: "6%", top: "82%"})}>
                <i style={st({background: "#C21325"})}>J</i>
                Jest
              </span>
            </div>
          </div>
          <div className="scroll-hint" data-hint="" aria-hidden="true">
            <span className="sh-mouse">
              <span className="sh-wheel" />
            </span>
            {" "}
            <span className="sh-text">Role para abrir o notebook</span>
            {" "}
            <svg className="sh-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          <div className="blackout" data-blackout="" />
        </div>
      </section>
      {/* 01 / SOBRE */}
      <section id="about" style={st({position: "relative", background: "#0A0A0B"})}>
        <div style={st({maxWidth: "1240px", margin: "0 auto", padding: "140px 24px 120px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "64px"})}>
          <div className="reveal" style={st({flex: "1 1 520px", minWidth: "0"})}>
            <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>01 / Sobre mim</div>
            <h2 style={st({margin: "18px 0 0", fontSize: "clamp(40px, 5vw, 72px)", lineHeight: "1", letterSpacing: "-0.045em", fontWeight: "600"})}>
              Desenvolvedor Front‑end
              <br />
              <span style={st({color: "#71717A"})}>do estágio ao remoto.</span>
            </h2>
            <p style={st({margin: "24px 0 0", fontSize: "18px", fontWeight: "500", color: "#E4E4E7"})}>Interfaces rápidas, do Figma à produção.</p>
            <p style={st({margin: "16px 0 0", maxWidth: "560px", fontSize: "15px", lineHeight: "1.75", color: "#A1A1AA"})}>
              Sou formado em{" "}
              <b style={st({color: "#FAFAFA", fontWeight: "600"})}>Análise e Desenvolvimento de Sistemas pelo IFPB</b>
              . Comecei como estagiário na Agenus, onde participei da criação de{" "}
              <b style={st({color: "#FAFAFA", fontWeight: "600"})}>3 sistemas do zero</b>
              {" "}e fui efetivado como júnior. Hoje atuo remotamente na{" "}
              <b style={st({color: "#FAFAFA", fontWeight: "600"})}>{"H&W Publishing (EUA)"}</b>
              , construindo uma plataforma de afiliados e um{" "}
              <b style={st({color: "#FAFAFA", fontWeight: "600"})}>dashboard em tempo real</b>
              , sempre com foco em performance, acessibilidade e código bem estruturado.
            </p>
            <a href="#contact" className="ulink" style={st({marginTop: "28px", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", fontWeight: "500", color: "#FAFAFA", paddingBottom: "3px"})}>
              Vamos conversar{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div style={st({flex: "0 1 380px", minWidth: "260px", margin: "0 auto", padding: "24px"})}>
            <div data-photo="" className="sel" style={st({background: "#FFFFFF", padding: "10px", transform: "rotate(-3deg)", willChange: "transform"})}>
              <span className="h h1" />
              <span className="h h2" />
              <span className="h h3" />
              <span className="h h4" />
              <span className="h h5" />
              <span className="h h6" />
              <span className="h h7" />
              <span className="h h8" />
              <div style={st({position: "relative", aspectRatio: "4 / 4.6", overflow: "hidden", background: "#E4E4E7"})}>
                <img src="/images/mateus.jpg" alt="Mateus Tomaz sorrindo de braços cruzados, de camisa preta" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", transform: "scale(-1.25, 1.25)", transformOrigin: "50% 6%"})} />
              </div>
              <div style={st({position: "absolute", left: "0", top: "-30px", fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#A1A1AA"})}>mateus.jpg</div>
              <div style={st({position: "absolute", right: "-6px", bottom: "-32px", padding: "3px 7px", borderRadius: "4px", background: v.accent, color: "#09090B", fontFamily: "'Geist Mono', monospace", fontSize: "10px", fontWeight: "500"})}>380 × 437</div>
            </div>
          </div>
        </div>
      </section>
      {/* 02 / PROJETOS */}
      <section id="work" style={st({background: "#0A0A0B"})}>
        <div style={st({maxWidth: "1240px", margin: "0 auto", padding: "60px 24px 80px"})}>
          <div className="reveal">
            <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>02 / Projetos</div>
            <h2 style={st({margin: "16px 0 0", fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: "1", letterSpacing: "-0.045em", fontWeight: "600"})}>Projetos</h2>
            <p style={st({margin: "14px 0 0", maxWidth: "520px", fontSize: "15px", lineHeight: "1.6", color: "#A1A1AA"})}>Projeto pessoal em destaque: o site no ar e a identidade visual que criei para ele.</p>
            {v.showTabs ? (
              <>
                <div role="group" aria-label="Filtrar projetos" style={st({marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "8px"})}>
                  {(v.tabs as any[]).map((t: any, t_i: number) => (
                    <Fragment key={t_i}>
                      <button type="button" className="tab" onClick={t.pick} aria-pressed={t.active} style={st({background: t.bg, color: t.fg, borderColor: t.line})}>
                        {t.label}{" "}
                        <span style={st({fontFamily: "'Geist Mono', monospace", fontSize: "11px", opacity: ".6"})}>{t.count}</span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
          {/* Projeto 01 */}
          {v.show1 ? (
            <>
              <article className="reveal" style={st({marginTop: "72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px"})}>
                <div style={st({flex: "1 1 560px", minWidth: "0"})}>
                  <div style={st({display: "flex", justifyContent: "space-between", marginBottom: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#71717A"})}>
                    <span># Frame — Dashboard em tempo real</span>
                    <span>1440 × 900</span>
                  </div>
                  <div className="sel frame-hover" style={st({borderRadius: "2px"})}>
                    <span className="h h1" />
                    <span className="h h3" />
                    <span className="h h6" />
                    <span className="h h8" />
                    <div style={st({overflow: "hidden", background: "#67b25f", aspectRatio: "16 / 10"})}>
                      <div className="shot" style={st({width: "100%", height: "100%", padding: "6% 6% 0", boxSizing: "border-box"})}>
                        <div style={st({height: "100%", borderRadius: "10px 10px 0 0", background: "#0F1012", padding: "4%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "5%"})}>
                          <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center"})}>
                            <span style={st({width: "22%", height: "8px", borderRadius: "4px", background: "#3F3F46"})} />
                            <span style={st({width: "10%", height: "8px", borderRadius: "4px", background: "#67b25f"})} />
                          </div>
                          <div style={st({display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "4%"})}>
                            <span style={st({height: "34px", borderRadius: "6px", background: "#1C1D21", borderTop: "2px solid #67b25f"})} />
                            <span style={st({height: "34px", borderRadius: "6px", background: "#1C1D21"})} />
                            <span style={st({height: "34px", borderRadius: "6px", background: "#1C1D21"})} />
                            <span style={st({height: "34px", borderRadius: "6px", background: "#1C1D21"})} />
                          </div>
                          <div style={st({flex: "1 1 auto", display: "flex", gap: "4%"})}>
                            <div style={st({flex: "2 1 0", borderRadius: "6px", background: "#1C1D21", display: "flex", alignItems: "flex-end", gap: "5%", padding: "4%", boxSizing: "border-box"})}>
                              <span style={st({flex: "1", height: "35%", background: "#3F3F46", borderRadius: "3px"})} />
                              <span style={st({flex: "1", height: "55%", background: "#3F3F46", borderRadius: "3px"})} />
                              <span style={st({flex: "1", height: "45%", background: "#3F3F46", borderRadius: "3px"})} />
                              <span style={st({flex: "1", height: "80%", background: "#67b25f", borderRadius: "3px"})} />
                              <span style={st({flex: "1", height: "60%", background: "#3F3F46", borderRadius: "3px"})} />
                              <span style={st({flex: "1", height: "70%", background: "#3F3F46", borderRadius: "3px"})} />
                            </div>
                            <div style={st({flex: "1 1 0", borderRadius: "6px", background: "#1C1D21", display: "flex", alignItems: "center", justifyContent: "center"})}>
                              <span style={st({width: "56%", aspectRatio: "1", borderRadius: "50%", border: "8px solid #3F3F46", borderTopColor: "#67b25f", boxSizing: "border-box"})} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={st({marginTop: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "10px", color: "#52525B"})}>prévia ilustrativa · troque pelo print real</div>
                </div>
                <div style={st({flex: "1 1 340px"})}>
                  <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>
                    01 / 04 ·{" "}
                    <span style={st({color: v.accent})}>● Em produção</span>
                  </div>
                  <h3 style={st({margin: "12px 0 0", fontSize: "34px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "600"})}>Dashboard em tempo real</h3>
                  <p style={st({margin: "14px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#A1A1AA"})}>{"Parte da plataforma de afiliados da H&W Publishing: KPIs de faturamento, pedidos e conversão atualizando ao vivo via WebSocket, funil, vendas por hora e mapa de visitantes no checkout. Com i18n em todo o sistema."}</p>
                  <div style={st({marginTop: "16px", fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>#react #typescript #websocket #i18n</div>
                  <div style={st({marginTop: "22px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center"})}>
                    <a href="#" className="pillbtn" style={st({height: "40px", padding: "0 18px", borderRadius: "999px", background: "#FAFAFA", color: "#09090B", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"})}>
                      Ver projeto{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                    {" "}
                    <span style={st({height: "40px", padding: "0 14px", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#71717A"})}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                      Código privado
                    </span>
                  </div>
                </div>
              </article>
            </>
          ) : null}
          {/* Projeto 02 */}
          {v.show2 ? (
            <>
              <article className="reveal" style={st({marginTop: "96px", display: "flex", flexWrap: "wrap-reverse", alignItems: "center", gap: "48px"})}>
                <div style={st({flex: "1 1 340px"})}>
                  <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>
                    02 / 04 ·{" "}
                    <span style={st({color: v.accent})}>● Em produção</span>
                  </div>
                  <h3 style={st({margin: "12px 0 0", fontSize: "34px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "600"})}>3 sistemas do zero na Agenus</h3>
                  <p style={st({margin: "14px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#A1A1AA"})}>Do estágio ao júnior: componentes reutilizáveis e novos fluxos com React, TypeScript, Node.js e Tailwind, Redux no estado global, APIs REST e telas reformuladas com PageSpeed acima de 90.</p>
                  <div style={st({marginTop: "16px", fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>#react #redux #nodejs #jest</div>
                  <div style={st({marginTop: "22px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center"})}>
                    <a href="#" className="pillbtn" style={st({height: "40px", padding: "0 18px", borderRadius: "999px", background: "#FAFAFA", color: "#09090B", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"})}>
                      Ver projeto{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                    {" "}
                    <span style={st({height: "40px", padding: "0 14px", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#71717A"})}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                      Código privado
                    </span>
                  </div>
                </div>
                <div style={st({flex: "1 1 560px", minWidth: "0"})}>
                  <div style={st({display: "flex", justifyContent: "space-between", marginBottom: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#71717A"})}>
                    <span># Frame — Agenus · sistemas</span>
                    <span>1440 × 900</span>
                  </div>
                  <div className="sel frame-hover" style={st({borderRadius: "2px"})}>
                    <span className="h h1" />
                    <span className="h h3" />
                    <span className="h h6" />
                    <span className="h h8" />
                    <div style={st({overflow: "hidden", background: "#2A2D35", aspectRatio: "16 / 10"})}>
                      <div className="shot" style={st({width: "100%", height: "100%", padding: "6% 6% 0", boxSizing: "border-box"})}>
                        <div style={st({height: "100%", borderRadius: "10px 10px 0 0", background: "#F4F4F5", display: "flex", overflow: "hidden"})}>
                          <div style={st({width: "20%", background: "#FFFFFF", borderRight: "1px solid #E4E4E7", padding: "5% 4%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px"})}>
                            <span style={st({height: "10px", width: "70%", borderRadius: "4px", background: "#18181B"})} />
                            <span style={st({height: "7px", width: "85%", borderRadius: "4px", background: "#D4D4D8"})} />
                            <span style={st({height: "7px", width: "60%", borderRadius: "4px", background: "#67b25f"})} />
                            <span style={st({height: "7px", width: "75%", borderRadius: "4px", background: "#D4D4D8"})} />
                            <span style={st({height: "7px", width: "55%", borderRadius: "4px", background: "#D4D4D8"})} />
                          </div>
                          <div style={st({flex: "1", padding: "4%", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gridAutoRows: "minmax(0, 1fr)", gap: "10px"})}>
                            <span style={st({gridColumn: "span 3", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E4E7"})} />
                            {" "}
                            <span style={st({borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E4E7"})} />
                            <span style={st({borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E4E7"})} />
                            <span style={st({borderRadius: "8px", background: "#18181B"})} />
                            {" "}
                            <span style={st({gridColumn: "span 2", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E4E7"})} />
                            <span style={st({borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E4E7"})} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={st({marginTop: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "10px", color: "#52525B"})}>prévia ilustrativa · troque pelo print real</div>
                </div>
              </article>
            </>
          ) : null}
          {/* Projeto 03 */}
          {v.show3 ? (
            <>
              <article className="reveal" style={st({marginTop: "96px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px"})}>
                <div style={st({flex: "1 1 560px", minWidth: "0"})}>
                  <div style={st({display: "flex", justifyContent: "space-between", marginBottom: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#71717A"})}>
                    <span># Frame — APAE Esperança</span>
                    <span>1440 × 900</span>
                  </div>
                  <div className="sel frame-hover" style={st({borderRadius: "2px"})}>
                    <span className="h h1" />
                    <span className="h h3" />
                    <span className="h h6" />
                    <span className="h h8" />
                    <div style={st({overflow: "hidden", background: "#F2F1EC", aspectRatio: "16 / 10"})}>
                      <div className="shot" style={st({width: "100%", height: "100%", padding: "6% 6% 0", boxSizing: "border-box"})}>
                        <div style={st({height: "100%", borderRadius: "10px 10px 0 0", background: "#FFFFFF", boxShadow: "0 10px 30px rgba(0,0,0,.08)", overflow: "hidden", display: "flex", flexDirection: "column"})}>
                          <div style={st({height: "22%", background: "#2F6128", padding: "0 5%", display: "flex", alignItems: "center", justifyContent: "space-between"})}>
                            <span style={st({width: "24%", height: "10px", borderRadius: "4px", background: "#FFFFFF"})} />
                            <span style={st({width: "12%", height: "22px", borderRadius: "999px", background: "#67b25f"})} />
                          </div>
                          <div style={st({flex: "1", padding: "4% 5%", display: "flex", flexDirection: "column", gap: "9px"})}>
                            <span style={st({height: "18%", borderRadius: "6px", background: "#F4F4F5", borderLeft: "4px solid #67b25f"})} />
                            <span style={st({height: "18%", borderRadius: "6px", background: "#F4F4F5"})} />
                            <span style={st({height: "18%", borderRadius: "6px", background: "#F4F4F5"})} />
                            <span style={st({height: "18%", borderRadius: "6px", background: "#F4F4F5"})} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={st({marginTop: "8px", fontFamily: "'Geist Mono', monospace", fontSize: "10px", color: "#52525B"})}>prévia ilustrativa · troque pelo print real</div>
                </div>
                <div style={st({flex: "1 1 340px"})}>
                  <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>03 / 04 · Impacto social</div>
                  <h3 style={st({margin: "12px 0 0", fontSize: "34px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "600"})}>Gestão de pacientes da APAE</h3>
                  <p style={st({margin: "14px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#A1A1AA"})}>Sistema de gerenciamento de pacientes para a APAE Esperança, desenvolvido em parceria com o IFPB, em equipe, com Kanban e fluxo de branches no GitHub.</p>
                  <div style={st({marginTop: "16px", fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>#react #typescript #prisma</div>
                  <div style={st({marginTop: "22px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center"})}>
                    <a href="https://github.com/mateustomaz1/apae-site-comemorativo" className="pillbtn" style={st({height: "40px", padding: "0 18px", borderRadius: "999px", background: "#FAFAFA", color: "#09090B", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"})}>
                      Ver no GitHub{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            </>
          ) : null}
          {/* Projeto 04 */}
          {v.show4 ? (
            <>
              <article className="reveal" style={st({marginTop: "64px", display: "flex", flexWrap: "wrap-reverse", alignItems: "center", gap: "48px"})}>
                <div style={st({flex: "1 1 340px"})}>
                  <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>
                    Projeto pessoal ·{" "}
                    <span style={st({color: v.accent})}>● No ar</span>
                  </div>
                  <h3 style={st({margin: "12px 0 0", fontSize: "34px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "600"})}>Evoluir — engenharia estrutural</h3>
                  <p style={st({margin: "14px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#A1A1AA"})}>Landing page e identidade visual para um escritório de projeto estrutural de Campina Grande. O destaque é um modelo 3D interativo da estrutura: dá para girar, ver em vista explodida, fazer corte e acompanhar o caminho das cargas da laje até a fundação. Cada projeto alterna entre o render e o esqueleto estrutural, e a obra entregue aparece em vídeo. Antes do site, criei o manual de marca: logotipo, paleta, tipografia e elementos gráficos.</p>
                  <div style={st({marginTop: "16px", fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>#3d #landing-page #identidade-visual #ux</div>
                  <div style={st({marginTop: "22px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center"})}>
                    <a href="https://evoluir-ruddy.vercel.app/" target="_blank" rel="noopener" className="pillbtn" style={st({height: "40px", padding: "0 18px", borderRadius: "999px", background: "#FAFAFA", color: "#09090B", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"})}>
                      Ver site no ar{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <div style={st({flex: "1 1 560px", minWidth: "0"})}>
                  <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "10px"})}>
                    <div role="group" aria-label="O que mostrar do projeto" className="evo-tabs">
                      <button type="button" onClick={v.evoSite} aria-pressed={v.evoSiteOn}>Site</button>
                      <button type="button" onClick={v.evoId} aria-pressed={v.evoIdOn}>Identidade visual</button>
                    </div>
                    <span style={st({fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#71717A"})}>{v.evoMeta}</span>
                  </div>
                  <div className="sel frame-hover evo" style={st({borderRadius: "2px"})}>
                    <span className="h h1" />
                    <span className="h h3" />
                    <span className="h h6" />
                    <span className="h h8" />
                    {v.evoShowSite ? (
                      <>
                        <div className="site-win">
                          <div className="site-bar" aria-hidden="true">
                            <span className="site-dots">
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="site-url">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                              </svg>
                              evoluir · engenharia
                            </span>
                          </div>
                          <div className="site-view" data-siteview="">
                            <div className="site-stage" data-sitestage="" aria-hidden="true">
                              <div style={st({position: "relative", zIndex: "2", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #E6E7EB", padding: "18px 56px", display: "flex", alignItems: "center", justifyContent: "space-between"})}>
                                <span style={st({fontSize: "30px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2", lineHeight: "1"})}>evoluir</span>
                                <span style={st({display: "flex", gap: "36px", fontSize: "15px", fontWeight: "500", color: "#14161F"})}>
                                  <span>Diferenciais</span>
                                  <span>Serviços</span>
                                  <span>Etapas</span>
                                  <span>Projetos</span>
                                  <span>Modelo 3D</span>
                                  <span>Equipe</span>
                                  <span>Contato</span>
                                </span>
                                <span style={st({width: "44px", height: "44px", borderRadius: "999px", border: "1px solid #E6E7EB", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px"})}>
                                  <i style={st({width: "16px", height: "2px", borderRadius: "2px", background: "#14161F"})} />
                                  <i style={st({width: "16px", height: "2px", borderRadius: "2px", background: "#14161F"})} />
                                </span>
                                <span style={st({position: "absolute", left: "0", bottom: "-1px", height: "2px", width: "6%", background: "#1F2EF2"})} />
                              </div>
                              <div style={st({position: "relative", overflow: "hidden", height: "760px", background: "#14161F", color: "#FFFFFF"})}>
                                <img src="/images/evoluir-obra.jpg" alt="" style={st({position: "absolute", top: "0", right: "0", width: "72%", height: "100%", objectFit: "cover", objectPosition: "55% 40%"})} />
                                <div style={st({position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(14,15,22,0.92) 0%, rgba(14,15,22,0.7) 34%, rgba(14,15,22,0.1) 62%)"})} />
                                <div style={st({position: "relative", height: "100%", boxSizing: "border-box", padding: "96px 56px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                  <div style={st({maxWidth: "660px"})}>
                                    <div style={st({display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#D3D5DD"})}>
                                      <span style={st({width: "24px", height: "1.5px", background: "#1F2EF2"})} />
                                      Engenharia · Projeto estrutural · Modelagem 3D
                                    </div>
                                    <div style={st({marginTop: "24px", fontSize: "80px", lineHeight: "1.04", fontWeight: "500", letterSpacing: "-0.045em"})}>Engenharia que sai do papel sem surpresas.</div>
                                    <div style={st({marginTop: "24px", maxWidth: "470px", fontSize: "17px", lineHeight: "1.6", color: "#D3D5DD"})}>Projeto estrutural, complementares e modelagem 3D — com quem acompanha a sua obra do primeiro estudo à entrega.</div>
                                    <div style={st({marginTop: "36px", display: "flex", alignItems: "center", gap: "20px"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px", padding: "6px 6px 6px 26px", height: "56px", boxSizing: "border-box", borderRadius: "999px", background: "#FFFFFF", color: "#14161F", fontSize: "15px", fontWeight: "600"})}>
                                        Solicitar orçamento
                                        <span style={st({width: "44px", height: "44px", borderRadius: "999px", background: "#14161F", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                          </svg>
                                        </span>
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "14px", fontSize: "14px", fontWeight: "600"})}>
                                        <span style={st({width: "54px", height: "54px", boxSizing: "border-box", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,0.45)", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 2l9 5v10l-9 5-9-5V7z" />
                                            <path d="M12 22V12M21 7l-9 5-9-5" />
                                          </svg>
                                        </span>
                                        Ver projetos
                                      </span>
                                    </div>
                                  </div>
                                  <div style={st({display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", maxWidth: "560px", borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: "20px"})}>
                                    <div style={st({paddingRight: "16px"})}>
                                      <div style={st({fontSize: "12px", color: "#A7AAB5"})}>Experiência</div>
                                      <div style={st({marginTop: "4px", fontSize: "20px", fontWeight: "500"})}>10+ anos</div>
                                    </div>
                                    <div style={st({padding: "0 16px", borderLeft: "1px solid rgba(255,255,255,0.18)"})}>
                                      <div style={st({fontSize: "12px", color: "#A7AAB5"})}>Especialidade</div>
                                      <div style={st({marginTop: "4px", fontSize: "20px", fontWeight: "500"})}>Estrutural</div>
                                    </div>
                                    <div style={st({paddingLeft: "16px", borderLeft: "1px solid rgba(255,255,255,0.18)"})}>
                                      <div style={st({fontSize: "12px", color: "#A7AAB5"})}>Entrega</div>
                                      <div style={st({marginTop: "4px", fontSize: "20px", fontWeight: "500"})}>Modelo 3D</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div style={st({overflow: "hidden", background: "#FFFFFF", borderBottom: "1px solid #E6E7EB", padding: "26px 56px", display: "flex", alignItems: "center", gap: "40px", fontSize: "34px", fontWeight: "500", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#14161F"})}>
                                Engenharia civil
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="#1F2EF2" aria-hidden="true">
                                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                                </svg>
                                Projeto estrutural
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="#1F2EF2" aria-hidden="true">
                                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                                </svg>
                                <span style={st({color: "#9A9DAA"})}>Modelagem 3D</span>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="#1F2EF2" aria-hidden="true">
                                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                                </svg>
                                Compatibilização
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="#1F2EF2" aria-hidden="true">
                                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                                </svg>
                                <span style={st({color: "#9A9DAA"})}>Planejamento</span>
                              </div>
                              <div style={st({padding: "104px 56px", background: "#F4F4F6", color: "#14161F"})}>
                                <div style={st({display: "flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                  <span style={st({color: "#1F2EF2"})}>01</span>
                                  <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                  Por que a Evoluir
                                </div>
                                <div style={st({marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "48px"})}>
                                  <div style={st({flex: "1 1 480px", fontSize: "46px", lineHeight: "1.12", fontWeight: "500", letterSpacing: "-0.035em"})}>Precisão, experiência e atenção a cada detalhe.</div>
                                  <div style={st({flex: "0 1 440px", fontSize: "16px", lineHeight: "1.65", color: "#5B5F6B"})}>Projetamos para que a obra aconteça como foi planejada. Do estudo inicial ao acompanhamento da execução — cuidamos de tudo.</div>
                                </div>
                                <div style={st({marginTop: "56px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px"})}>
                                  <div style={st({background: "#14161F", color: "#FFFFFF", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", minHeight: "300px", boxSizing: "border-box"})}>
                                    <span style={st({width: "48px", height: "48px", borderRadius: "999px", background: "#1F2EF2", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                                        <path d="M9 12l2 2 4-4" />
                                      </svg>
                                    </span>
                                    <div style={st({marginTop: "24px", fontSize: "18px", fontWeight: "600"})}>Precisão técnica</div>
                                    <div style={st({marginTop: "10px", fontSize: "14px", lineHeight: "1.6", color: "#A7AAB5"})}>Cálculo e detalhamento feitos para a obra funcionar de primeira.</div>
                                    <div style={st({marginTop: "auto", paddingTop: "32px", fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1"})}>10+</div>
                                    <div style={st({marginTop: "8px", fontSize: "13px", color: "#A7AAB5"})}>anos de experiência</div>
                                  </div>
                                  <div style={st({background: "#FFFFFF", border: "1px solid #E6E7EB", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", minHeight: "300px", boxSizing: "border-box"})}>
                                    <span style={st({width: "48px", height: "48px", borderRadius: "999px", background: "#F2F2F4", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 21l3-1 12-12-2-2L4 18z" />
                                        <path d="M14 6l2 2M15 3l6 6" />
                                      </svg>
                                    </span>
                                    <div style={st({marginTop: "24px", fontSize: "18px", fontWeight: "600"})}>Projetos sob medida</div>
                                    <div style={st({marginTop: "10px", fontSize: "14px", lineHeight: "1.6", color: "#5B5F6B"})}>Cada projeto pensado para o terreno, o uso e o orçamento do cliente.</div>
                                    <div style={st({marginTop: "auto", paddingTop: "32px", fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1"})}>80+</div>
                                    <div style={st({marginTop: "8px", fontSize: "13px", color: "#5B5F6B"})}>projetos entregues</div>
                                  </div>
                                  <div style={st({background: "#FFFFFF", border: "1px solid #E6E7EB", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", minHeight: "300px", boxSizing: "border-box"})}>
                                    <span style={st({width: "48px", height: "48px", borderRadius: "999px", background: "#F2F2F4", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 2l9 5v10l-9 5-9-5V7z" />
                                        <path d="M12 22V12M21 7l-9 5-9-5" />
                                      </svg>
                                    </span>
                                    <div style={st({marginTop: "24px", fontSize: "18px", fontWeight: "600"})}>Modelagem 3D</div>
                                    <div style={st({marginTop: "10px", fontSize: "14px", lineHeight: "1.6", color: "#5B5F6B"})}>Estrutura e complementares compatibilizados antes de chegar ao canteiro.</div>
                                    <div style={st({marginTop: "auto", paddingTop: "32px", fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1"})}>3D</div>
                                    <div style={st({marginTop: "8px", fontSize: "13px", color: "#5B5F6B"})}>modelo estrutural completo</div>
                                  </div>
                                  <div style={st({background: "#FFFFFF", border: "1px solid #E6E7EB", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", minHeight: "300px", boxSizing: "border-box"})}>
                                    <span style={st({width: "48px", height: "48px", borderRadius: "999px", background: "#F2F2F4", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 20h16M6 20V9l6-5 6 5v11" />
                                        <path d="M10 20v-6h4v6" />
                                      </svg>
                                    </span>
                                    <div style={st({marginTop: "24px", fontSize: "18px", fontWeight: "600"})}>Presença na obra</div>
                                    <div style={st({marginTop: "10px", fontSize: "14px", lineHeight: "1.6", color: "#5B5F6B"})}>Quem projeta acompanha a execução e confere cada etapa.</div>
                                    <div style={st({marginTop: "auto", paddingTop: "32px", fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1"})}>1</div>
                                    <div style={st({marginTop: "8px", fontSize: "13px", color: "#5B5F6B"})}>time, do estudo à entrega</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.evoShowId ? (
                      <>
                        <div className="site-win">
                          <div className="site-bar" aria-hidden="true">
                            <span className="site-dots">
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="site-url">manual de identidade ·{" "}{v.idvLabel}</span>
                          </div>
                          <div className="site-view" data-siteview="" style={st({background: "#FFFFFF"})}>
                            <div className="site-stage idv-stage" data-sitestage="" data-w="1440" aria-hidden="true">
                              <div className="idv-strip" style={st({transform: `translateX(${v.idvX})`})}>
                                <div className="idv-page">
                                  <div style={st({position: "relative", width: "1440px", height: "900px", boxSizing: "border-box", overflow: "hidden", background: "#14161F", color: "#FFFFFF", fontFamily: "Manrope, system-ui, sans-serif", display: "flex"})}>
                                    <div style={st({position: "relative", flex: "0 0 820px", boxSizing: "border-box", padding: "64px 72px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                      <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A7AAB5"})}>
                                        <span style={st({display: "inline-flex", alignItems: "center", gap: "12px"})}>
                                          <span style={st({color: "#8F98FF"})}>00</span>
                                          <span style={st({width: "24px", height: "1px", background: "rgba(255,255,255,0.3)"})} />
                                          Manual de identidade visual
                                        </span>
                                        {" "}
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontWeight: "400", letterSpacing: "0.04em", textTransform: "none"})}>v1.0 · 2026</span>
                                      </div>
                                      <div style={st({display: "flex", flexDirection: "column", gap: "28px"})}>
                                        <div style={st({fontSize: "200px", fontWeight: "800", letterSpacing: "-0.06em", lineHeight: "0.82", color: "#FFFFFF"})}>evoluir</div>
                                        <p style={st({margin: "0", maxWidth: "520px", fontSize: "22px", lineHeight: "1.45", fontWeight: "400", color: "#D3D5DD"})}>Engenharia que sai do papel sem surpresas. Regras de uso da marca, das cores, da tipografia e das aplicações.</p>
                                      </div>
                                      <div style={st({display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px", borderTop: "1px solid rgba(255,255,255,0.16)", paddingTop: "22px"})}>
                                        <div>
                                          <div style={st({fontSize: "12px", color: "#8A8E9B"})}>Empresa</div>
                                          <div style={st({marginTop: "4px", fontSize: "15px", fontWeight: "600"})}>Evoluir</div>
                                        </div>
                                        <div>
                                          <div style={st({fontSize: "12px", color: "#8A8E9B"})}>Atuação</div>
                                          <div style={st({marginTop: "4px", fontSize: "15px", fontWeight: "600"})}>Projeto estrutural · 3D</div>
                                        </div>
                                        <div>
                                          <div style={st({fontSize: "12px", color: "#8A8E9B"})}>Base</div>
                                          <div style={st({marginTop: "4px", fontSize: "15px", fontWeight: "600"})}>Campina Grande — PB</div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={st({position: "relative", flex: "1 1 auto", overflow: "hidden"})}>
                                      <div style={st({position: "absolute", inset: "0", backgroundColor: "#191C27", backgroundImage: "linear-gradient(rgba(143,152,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,152,255,0.07) 1px, transparent 1px)", backgroundSize: "32px 32px"})} />
                                      <svg aria-hidden="true" viewBox="0 0 320 190" style={st({position: "absolute", left: "8%", right: "8%", top: "50%", width: "84%", height: "auto", transform: "translateY(-50%)"})}>
                                        <g fill="none" strokeLinecap="round">
                                          <g stroke="#3A3F52" strokeWidth="1">
                                            <path d="M20 150 L150 120 L300 150 L170 182 Z" />
                                          </g>
                                          <g stroke="#E9EAF0" strokeWidth="3">
                                            <path d="M40 146 V66" />
                                            <path d="M150 121 V41" />
                                            <path d="M280 146 V66" />
                                            <path d="M170 175 V95" />
                                            <path d="M95 133 V53" />
                                            <path d="M225 133 V53" />
                                          </g>
                                          <g stroke="#6B78FF" strokeWidth="2.4">
                                            <path d="M40 66 L150 41 L280 66 L170 95 Z" />
                                            <path d="M95 53 L225 81" />
                                            <path d="M225 53 L105 82" />
                                          </g>
                                          <g stroke="#6B78FF" strokeWidth="2.4" opacity="0.55">
                                            <path d="M40 106 L150 81 L280 106 L170 135 Z" />
                                          </g>
                                          <g stroke="#4ADE9B" strokeWidth="2">
                                            <path d="M40 146 L150 121 L280 146 L170 175 Z" />
                                          </g>
                                        </g>
                                        <path d="M40 66 L150 41 L280 66 L170 95 Z" fill="#8F98FF" opacity="0.16" />
                                      </svg>
                                      <div style={st({position: "absolute", left: "0", top: "0", bottom: "0", width: "6px", background: "#1F2EF2"})} />
                                      <div style={st({position: "absolute", right: "32px", bottom: "32px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", borderRadius: "999px", background: "rgba(20,22,31,0.7)", border: "1px solid rgba(255,255,255,0.14)", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#D3D5DD"})}>
                                        <span style={st({width: "7px", height: "7px", borderRadius: "50%", background: "#4ADE9B"})} />
                                        Pilar · viga · laje · fundação{" "}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#FFFFFF", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "40px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #E6E7EB"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                        <span style={st({color: "#1F2EF2"})}>01</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Logotipo
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#6B6F7B"})}>Manual de identidade · 01/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "56px"})}>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                        <div>
                                          <div style={st({margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "500", letterSpacing: "-0.04em"})}>Uma palavra, escrita com precisão.</div>
                                          <p style={st({margin: "20px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#5B5F6B"})}>O logotipo é a palavra evoluir em Manrope ExtraBold, sempre em minúsculas e com o espaçamento entre letras fechado. Não tem símbolo: a força vem da forma limpa e da cor.</p>
                                        </div>
                                        <div style={st({display: "flex", flexDirection: "column", gap: "14px"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Tamanho mínimo</div>
                                          <div style={st({display: "flex", alignItems: "flex-end", gap: "28px"})}>
                                            <div>
                                              <div style={st({fontSize: "18px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2", lineHeight: "1"})}>evoluir</div>
                                              <div style={st({marginTop: "8px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Digital · 72 px</div>
                                            </div>
                                            <div>
                                              <div style={st({fontSize: "14px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2", lineHeight: "1"})}>evoluir</div>
                                              <div style={st({marginTop: "8px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Impresso · 18 mm</div>
                                            </div>
                                          </div>
                                          <div style={st({marginTop: "6px", padding: "14px 16px", borderRadius: "12px", background: "#F4F4F6", fontSize: "13px", lineHeight: "1.55", color: "#3B3F4C"})}>Fonte Manrope 800 · espaçamento −5% · minúsculas · sem ponto final.</div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px"})}>
                                        <div style={st({position: "relative", flex: "0 0 300px", borderRadius: "16px", background: "#F4F4F6", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"})}>
                                          <div style={st({position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(31,46,242,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(31,46,242,0.06) 1px, transparent 1px)", backgroundSize: "24px 24px"})} />
                                          <div style={st({position: "relative", padding: "48px", border: "1px dashed #8F98FF"})}>
                                            <div style={st({position: "relative", fontSize: "150px", fontWeight: "800", letterSpacing: "-0.05em", lineHeight: "0.8", color: "#1F2EF2", outline: "1px solid rgba(31,46,242,0.25)"})}>evoluir</div>
                                            <span style={st({position: "absolute", left: "0", top: "0", width: "48px", height: "48px", background: "rgba(143,152,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", color: "#1F2EF2"})}>x</span>
                                            {" "}
                                            <span style={st({position: "absolute", right: "0", bottom: "0", width: "48px", height: "48px", background: "rgba(143,152,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", color: "#1F2EF2"})}>x</span>
                                          </div>
                                          <div style={st({position: "absolute", left: "20px", bottom: "16px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Área de proteção: x = altura da letra “e”, em todos os lados</div>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px"})}>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                            <div style={st({height: "120px", borderRadius: "12px", border: "1px solid #E6E7EB", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</div>
                                            <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Principal · azul sobre claro</span>
                                          </div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                            <div style={st({height: "120px", borderRadius: "12px", background: "#14161F", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "800", letterSpacing: "-0.05em", color: "#FFFFFF"})}>evoluir</div>
                                            <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Negativa · branco sobre grafite</span>
                                          </div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                            <div style={st({height: "120px", borderRadius: "12px", background: "#1F2EF2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "800", letterSpacing: "-0.05em", color: "#FFFFFF"})}>evoluir</div>
                                            <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Sobre azul · branco</span>
                                          </div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                            <div style={st({height: "120px", borderRadius: "12px", background: "#F4F4F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "800", letterSpacing: "-0.05em", color: "#14161F"})}>evoluir</div>
                                            <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Monocromática · grafite</span>
                                          </div>
                                        </div>
                                        <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Não fazer</div>
                                          <div style={st({display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px"})}>
                                            <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                              <div style={st({position: "relative", height: "84px", borderRadius: "12px", border: "1px solid #E6E7EB", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"})}>
                                                <span style={st({display: "inline-block", fontSize: "30px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2", transform: "scaleX(1.55)"})}>evoluir</span>
                                                <span style={st({position: "absolute", inset: "0", background: "linear-gradient(to top right, transparent calc(50% - 1px), #C8302C calc(50% - 1px), #C8302C calc(50% + 1px), transparent calc(50% + 1px))"})} />
                                              </div>
                                              <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Distorcer ou esticar</span>
                                            </div>
                                            <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                              <div style={st({position: "relative", height: "84px", borderRadius: "12px", border: "1px solid #E6E7EB", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"})}>
                                                <span style={st({fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "32px", fontStyle: "italic", color: "#1F2EF2"})}>Evoluir</span>
                                                <span style={st({position: "absolute", inset: "0", background: "linear-gradient(to top right, transparent calc(50% - 1px), #C8302C calc(50% - 1px), #C8302C calc(50% + 1px), transparent calc(50% + 1px))"})} />
                                              </div>
                                              <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Trocar a fonte ou usar maiúscula</span>
                                            </div>
                                            <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                              <div style={st({position: "relative", height: "84px", borderRadius: "12px", border: "1px solid #E6E7EB", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"})}>
                                                <span style={st({fontSize: "30px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2", textShadow: "3px 3px 0 #8F98FF, 6px 6px 8px rgba(0,0,0,0.35)"})}>evoluir</span>
                                                <span style={st({position: "absolute", inset: "0", background: "linear-gradient(to top right, transparent calc(50% - 1px), #C8302C calc(50% - 1px), #C8302C calc(50% + 1px), transparent calc(50% + 1px))"})} />
                                              </div>
                                              <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Aplicar sombra ou efeitos</span>
                                            </div>
                                            <div style={st({display: "flex", flexDirection: "column", gap: "8px"})}>
                                              <div style={st({position: "relative", height: "84px", borderRadius: "12px", border: "1px solid #E6E7EB", background: "#F2B33D", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"})}>
                                                <span style={st({fontSize: "30px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                                <span style={st({position: "absolute", inset: "0", background: "linear-gradient(to top right, transparent calc(50% - 1px), #C8302C calc(50% - 1px), #C8302C calc(50% + 1px), transparent calc(50% + 1px))"})} />
                                              </div>
                                              <span style={st({fontSize: "12px", color: "#5B5F6B"})}>Cores fora da paleta ou pouco contraste</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#FFFFFF", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "40px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #E6E7EB"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                        <span style={st({color: "#1F2EF2"})}>02</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Cores
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#6B6F7B"})}>Manual de identidade · 02/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "56px"})}>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                        <div>
                                          <div style={st({margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "500", letterSpacing: "-0.04em"})}>Azul de prancha, grafite de obra.</div>
                                          <p style={st({margin: "20px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#5B5F6B"})}>A base é clara e neutra. O grafite dá peso às seções de destaque e o azul aparece pouco: no logotipo, nos números de seção e nos detalhes que pedem atenção.</p>
                                        </div>
                                        <div style={st({display: "flex", flexDirection: "column", gap: "12px"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Proporção de uso</div>
                                          <div style={st({display: "flex", height: "44px", borderRadius: "10px", overflow: "hidden", border: "1px solid #E6E7EB"})}>
                                            <span style={st({flex: "60", background: "#F4F4F6"})} />
                                            {" "}
                                            <span style={st({flex: "25", background: "#14161F"})} />
                                            {" "}
                                            <span style={st({flex: "10", background: "#1F2EF2"})} />
                                            {" "}
                                            <span style={st({flex: "5", background: "#8F98FF"})} />
                                          </div>
                                          <div style={st({display: "flex", justifyContent: "space-between", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>
                                            <span>Claros 60%</span>
                                            <span>Grafite 25%</span>
                                            <span>Azul 10%</span>
                                            <span>5%</span>
                                          </div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px"})}>
                                        <div style={st({display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", flex: "0 0 300px"})}>
                                          <div style={st({gridColumn: "span 2", borderRadius: "16px", background: "#1F2EF2", color: "#FFFFFF", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                            <div style={st({display: "flex", justifyContent: "space-between", alignItems: "flex-start"})}>
                                              <span style={st({fontSize: "22px", fontWeight: "600", letterSpacing: "-0.02em"})}>Azul Evoluir</span>
                                              <span style={st({padding: "6px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.16)", fontSize: "12px", fontWeight: "600"})}>Primária</span>
                                            </div>
                                            <div style={st({display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", lineHeight: "1.6"})}>
                                              <span>
                                                <span style={st({display: "block", opacity: "0.7", fontSize: "11px"})}>HEX</span>
                                                #1F2EF2
                                              </span>
                                              {" "}
                                              <span>
                                                <span style={st({display: "block", opacity: "0.7", fontSize: "11px"})}>RGB</span>
                                                31 46 242
                                              </span>
                                              {" "}
                                              <span>
                                                <span style={st({display: "block", opacity: "0.7", fontSize: "11px"})}>CMYK</span>
                                                87 81 0 5
                                              </span>
                                            </div>
                                          </div>
                                          <div style={st({borderRadius: "16px", background: "#14161F", color: "#FFFFFF", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                            <div style={st({display: "flex", justifyContent: "space-between", alignItems: "flex-start"})}>
                                              <span style={st({fontSize: "22px", fontWeight: "600", letterSpacing: "-0.02em"})}>Grafite</span>
                                              <span style={st({padding: "6px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.12)", fontSize: "12px", fontWeight: "600"})}>Base</span>
                                            </div>
                                            <div style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", lineHeight: "1.6"})}>
                                              <span style={st({display: "block"})}>#14161F</span>
                                              <span style={st({display: "block", color: "#A7AAB5"})}>20 22 31 · 35 29 0 88</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px"})}>
                                          <div style={st({borderRadius: "14px", border: "1px solid #E6E7EB", overflow: "hidden"})}>
                                            <div style={st({height: "96px", background: "#8F98FF"})} />
                                            <div style={st({padding: "14px 16px"})}>
                                              <div style={st({fontSize: "15px", fontWeight: "600"})}>Lavanda</div>
                                              <div style={st({marginTop: "4px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>#8F98FF · 143 152 255</div>
                                              <div style={st({marginTop: "6px", fontSize: "12px", color: "#6B6F7B"})}>Detalhe sobre fundo escuro</div>
                                            </div>
                                          </div>
                                          <div style={st({borderRadius: "14px", border: "1px solid #E6E7EB", overflow: "hidden"})}>
                                            <div style={st({height: "96px", background: "#5B5F6B"})} />
                                            <div style={st({padding: "14px 16px"})}>
                                              <div style={st({fontSize: "15px", fontWeight: "600"})}>Cinza texto</div>
                                              <div style={st({marginTop: "4px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>#5B5F6B · 91 95 107</div>
                                              <div style={st({marginTop: "6px", fontSize: "12px", color: "#6B6F7B"})}>Textos de apoio</div>
                                            </div>
                                          </div>
                                          <div style={st({borderRadius: "14px", border: "1px solid #E6E7EB", overflow: "hidden"})}>
                                            <div style={st({height: "96px", background: "#F4F4F6", borderBottom: "1px solid #E6E7EB"})} />
                                            <div style={st({padding: "14px 16px"})}>
                                              <div style={st({fontSize: "15px", fontWeight: "600"})}>Névoa</div>
                                              <div style={st({marginTop: "4px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>#F4F4F6 · 244 244 246</div>
                                              <div style={st({marginTop: "6px", fontSize: "12px", color: "#6B6F7B"})}>Fundo de seções e cards</div>
                                            </div>
                                          </div>
                                          <div style={st({borderRadius: "14px", border: "1px solid #E6E7EB", overflow: "hidden"})}>
                                            <div style={st({height: "96px", background: "#E6E7EB"})} />
                                            <div style={st({padding: "14px 16px"})}>
                                              <div style={st({fontSize: "15px", fontWeight: "600"})}>Linha</div>
                                              <div style={st({marginTop: "4px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>#E6E7EB · 230 231 235</div>
                                              <div style={st({marginTop: "6px", fontSize: "12px", color: "#6B6F7B"})}>Bordas e divisões</div>
                                            </div>
                                          </div>
                                        </div>
                                        <div style={st({flex: "1", minHeight: "0", borderRadius: "16px", background: "#14161F", color: "#FFFFFF", padding: "20px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px"})}>
                                          <div style={st({display: "flex", justifyContent: "space-between", alignItems: "baseline"})}>
                                            <span style={st({fontSize: "15px", fontWeight: "600"})}>Cores técnicas</span>
                                            <span style={st({fontSize: "12px", color: "#A7AAB5"})}>Só no modelo 3D e em diagramas de projeto</span>
                                          </div>
                                          <div style={st({display: "flex", flexWrap: "wrap", gap: "8px"})}>
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#4ADE9B"})} />
                                              Fundações{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#4ADE9B</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#E9EAF0"})} />
                                              Pilares{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#E9EAF0</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#6B78FF"})} />
                                              Vigas{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#6B78FF</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#8F98FF"})} />
                                              Lajes{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#8F98FF</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#38BDF8"})} />
                                              Água fria{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#38BDF8</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "10px", height: "10px", borderRadius: "3px", background: "#F59E0B"})} />
                                              Esgoto{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#F59E0B</span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "13px"})}>
                                              <span style={st({width: "28px", height: "10px", borderRadius: "3px", background: "linear-gradient(90deg, #FDE078, #EF4444)"})} />
                                              Cargas{" "}
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: "#A7AAB5", fontSize: "11px"})}>#FDE078 → #EF4444</span>
                                            </span>
                                          </div>
                                          <div style={st({display: "flex", gap: "24px", fontSize: "12px", color: "#A7AAB5"})}>
                                            <span>Contraste: branco sobre azul 7,7:1 · grafite sobre branco 18:1 · cinza texto sobre branco 6,4:1</span>
                                            <span style={st({marginLeft: "auto"})}>CMYK aproximado: confirmar prova de cor com a gráfica</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#FFFFFF", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "40px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #E6E7EB"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                        <span style={st({color: "#1F2EF2"})}>03</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Tipografia
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#6B6F7B"})}>Manual de identidade · 03/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "56px"})}>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", gap: "28px"})}>
                                        <div>
                                          <div style={st({margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "500", letterSpacing: "-0.04em"})}>Manrope para tudo. Mono para medidas.</div>
                                          <p style={st({margin: "20px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#5B5F6B"})}>Uma família só, com títulos em peso médio e espaçamento fechado. A JetBrains Mono entra apenas em cotas, códigos de cor e dados técnicos, como numa prancha.</p>
                                        </div>
                                        <div style={st({position: "relative", flex: "1", borderRadius: "16px", background: "#14161F", color: "#FFFFFF", padding: "24px", boxSizing: "border-box", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                          <div style={st({fontSize: "160px", fontWeight: "500", letterSpacing: "-0.06em", lineHeight: "0.85"})}>Aa</div>
                                          <div>
                                            <div style={st({fontSize: "18px", fontWeight: "600"})}>Manrope</div>
                                            <div style={st({marginTop: "4px", fontSize: "13px", color: "#A7AAB5"})}>Google Fonts · licença livre (OFL)</div>
                                            <div style={st({marginTop: "14px", display: "flex", flexWrap: "wrap", gap: "6px 14px", fontSize: "14px", color: "#D3D5DD"})}>
                                              <span style={st({fontWeight: "300"})}>Light</span>
                                              <span style={st({fontWeight: "400"})}>Regular</span>
                                              <span style={st({fontWeight: "500"})}>Medium</span>
                                              <span style={st({fontWeight: "600"})}>Semibold</span>
                                              <span style={st({fontWeight: "700"})}>Bold</span>
                                              <span style={st({fontWeight: "800"})}>ExtraBold</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column"})}>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "0 0 12px", borderBottom: "1px solid #14161F", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                          <span>Estilo</span>
                                          <span>Exemplo</span>
                                          <span>Especificação</span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E6E7EB"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Display</span>
                                          {" "}
                                          <span style={st({fontSize: "84px", fontWeight: "500", letterSpacing: "-0.045em", lineHeight: "1"})}>Sem surpresas.</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            84 / 1,04 · Medium
                                            <br />
                                            espaço −4,5%
                                          </span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E6E7EB"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Título de seção</span>
                                          {" "}
                                          <span style={st({fontSize: "46px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1.12"})}>Explore o projeto em 3D.</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            46 / 1,12 · Medium
                                            <br />
                                            espaço −3,5%
                                          </span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E6E7EB"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Subtítulo</span>
                                          {" "}
                                          <span style={st({fontSize: "28px", fontWeight: "600", letterSpacing: "-0.025em", lineHeight: "1.2"})}>Projeto estrutural e complementares</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            28 / 1,2 · Semibold
                                            <br />
                                            espaço −2,5%
                                          </span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E6E7EB"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Texto</span>
                                          {" "}
                                          <span style={st({maxWidth: "560px", fontSize: "17px", lineHeight: "1.6", color: "#5B5F6B"})}>Projetamos para que a obra aconteça como foi planejada, do estudo inicial ao acompanhamento da execução.</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            17 / 1,6 · Regular
                                            <br />
                                            cinza texto
                                          </span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E6E7EB"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Rótulo</span>
                                          {" "}
                                          <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                            <span style={st({color: "#1F2EF2"})}>05</span>
                                            <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                            Modelo 3D
                                          </span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            12 · Semibold
                                            <br />
                                            maiúsculas · +14%
                                          </span>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) 190px", gap: "24px", alignItems: "center", padding: "18px 0"})}>
                                          <span style={st({fontSize: "14px", fontWeight: "600"})}>Técnico</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "15px", color: "#14161F"})}>Laje +6,00 · vão 4,50 m · P12 20×40 cm</span>
                                          {" "}
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", lineHeight: "1.6", color: "#5B5F6B"})}>
                                            JetBrains Mono 12–15
                                            <br />
                                            Regular
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#FFFFFF", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "40px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #E6E7EB"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                        <span style={st({color: "#1F2EF2"})}>04</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Elementos gráficos
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#6B6F7B"})}>Manual de identidade · 04/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "56px"})}>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                        <div>
                                          <div style={st({margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "500", letterSpacing: "-0.04em"})}>Peças que se repetem em tudo.</div>
                                          <p style={st({margin: "20px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#5B5F6B"})}>Botões em pílula com a seta num círculo, numeração de seção com traço e ícones de linha fina. Os blocos são retos e ocupam a largura toda; o arredondado fica para cards e botões.</p>
                                        </div>
                                        <div style={st({display: "flex", flexDirection: "column", gap: "12px"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Raios e espaçamento</div>
                                          <div style={st({display: "flex", gap: "12px", alignItems: "flex-end"})}>
                                            <div style={st({display: "flex", flexDirection: "column", alignItems: "center", gap: "6px"})}>
                                              <span style={st({width: "56px", height: "56px", border: "1.5px solid #14161F", borderRadius: "12px"})} />
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>12</span>
                                            </div>
                                            <div style={st({display: "flex", flexDirection: "column", alignItems: "center", gap: "6px"})}>
                                              <span style={st({width: "56px", height: "56px", border: "1.5px solid #14161F", borderRadius: "16px"})} />
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>16</span>
                                            </div>
                                            <div style={st({display: "flex", flexDirection: "column", alignItems: "center", gap: "6px"})}>
                                              <span style={st({width: "96px", height: "56px", border: "1.5px solid #14161F", borderRadius: "999px"})} />
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>pílula</span>
                                            </div>
                                          </div>
                                          <div style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>Espaçamento em múltiplos de 4: 8 · 12 · 24 · 56 · 104</div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "1", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gridTemplateRows: "repeat(2, minmax(0, 1fr))", gap: "12px"})}>
                                        <div style={st({borderRadius: "16px", background: "#F4F4F6", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Botões</div>
                                          <div style={st({display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px"})}>
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "16px", padding: "6px 6px 6px 26px", borderRadius: "999px", background: "#14161F", color: "#FFFFFF", fontSize: "15px", fontWeight: "600", textDecoration: "none"})}>
                                              Solicitar orçamento
                                              <span style={st({width: "44px", height: "44px", borderRadius: "999px", background: "#FFFFFF", color: "#14161F", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                  <path d="M5 12h14M13 6l6 6-6 6" />
                                                </svg>
                                              </span>
                                            </span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "16px", padding: "6px 6px 6px 26px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #E6E7EB", color: "#14161F", fontSize: "15px", fontWeight: "600", textDecoration: "none"})}>
                                              Ver projetos
                                              <span style={st({width: "44px", height: "44px", borderRadius: "999px", background: "#14161F", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                  <path d="M5 12h14M13 6l6 6-6 6" />
                                                </svg>
                                              </span>
                                            </span>
                                          </div>
                                          <div style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Altura 56–60 · texto Semibold 15–17 · seta sempre à direita</div>
                                        </div>
                                        <div style={st({borderRadius: "16px", background: "#14161F", color: "#FFFFFF", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A7AAB5"})}>Numeração e etiquetas</div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "18px"})}>
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A7AAB5"})}>
                                              <span style={st({color: "#8F98FF"})}>03</span>
                                              <span style={st({width: "24px", height: "1px", background: "rgba(255,255,255,0.3)"})} />
                                              Etapas
                                            </span>
                                            <div style={st({display: "flex", flexWrap: "wrap", gap: "8px"})}>
                                              <span style={st({padding: "8px 14px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", fontSize: "13px", fontWeight: "500"})}>Estrutural</span>
                                              {" "}
                                              <span style={st({padding: "8px 14px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", fontSize: "13px", fontWeight: "500"})}>Complementares</span>
                                              {" "}
                                              <span style={st({padding: "8px 14px", borderRadius: "999px", background: "#FFFFFF", color: "#14161F", fontSize: "13px", fontWeight: "600"})}>Modelagem 3D</span>
                                            </div>
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", fontSize: "12px", fontWeight: "600", color: "#D3D5DD"})}>
                                              <span style={st({width: "7px", height: "7px", borderRadius: "50%", background: "#4ADE9B"})} />
                                              Estrutural + hidrossanitário · 3 pavimentos
                                            </span>
                                          </div>
                                          <div style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#A7AAB5"})}>Número em azul ou lavanda · traço de 24 px · rótulo em maiúsculas</div>
                                        </div>
                                        <div style={st({borderRadius: "16px", border: "1px solid #E6E7EB", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                          <div style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Ícones</div>
                                          <div style={st({display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "10px"})}>
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#F2F2F4", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                                                <path d="M9 12l2 2 4-4" />
                                              </svg>
                                            </span>
                                            {" "}
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#F2F2F4", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 21l3-1 12-12-2-2L4 18z" />
                                                <path d="M14 6l2 2M15 3l6 6" />
                                              </svg>
                                            </span>
                                            {" "}
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#1F2EF2", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                                                <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                                              </svg>
                                            </span>
                                            {" "}
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#F2F2F4", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M4 20h16M6 20V9l6-5 6 5v11" />
                                                <path d="M10 20v-6h4v6" />
                                              </svg>
                                            </span>
                                            {" "}
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#F2F2F4", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.2-4.6A9 9 0 1 1 21 12z" />
                                              </svg>
                                            </span>
                                            {" "}
                                            <span style={st({aspectRatio: "1", borderRadius: "999px", background: "#F2F2F4", display: "flex", alignItems: "center", justifyContent: "center"})}>
                                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14161F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 3v14" />
                                                <path d="M6 11l6 6 6-6" />
                                                <path d="M4 21h16" />
                                              </svg>
                                            </span>
                                          </div>
                                          <div style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Linha 1,6 px · grade 24 · pontas arredondadas · dentro de um círculo</div>
                                        </div>
                                        <div style={st({position: "relative", borderRadius: "16px", background: "#F4F4F6", padding: "24px", boxSizing: "border-box", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                          <div style={st({position: "relative", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Motivo estrutural</div>
                                          <svg aria-hidden="true" viewBox="0 0 320 170" style={st({position: "absolute", right: "12px", bottom: "6px", width: "74%", height: "auto"})}>
                                            <g fill="none" strokeLinecap="round">
                                              <g stroke="#B9BBC4" strokeWidth="1">
                                                <path d="M20 150 L150 120 L300 150 L170 182 Z" opacity="0.5" />
                                              </g>
                                              <g stroke="#14161F" strokeWidth="3">
                                                <path d="M40 146 V66" />
                                                <path d="M150 121 V41" />
                                                <path d="M280 146 V66" />
                                                <path d="M170 175 V95" />
                                                <path d="M95 133 V53" />
                                                <path d="M225 133 V53" />
                                              </g>
                                              <g stroke="#6B78FF" strokeWidth="2.4">
                                                <path d="M40 66 L150 41 L280 66 L170 95 Z" />
                                                <path d="M95 53 L225 81" />
                                                <path d="M225 53 L105 82" />
                                              </g>
                                              <g stroke="#6B78FF" strokeWidth="2.4" opacity="0.55">
                                                <path d="M40 106 L150 81 L280 106 L170 135 Z" />
                                              </g>
                                              <g stroke="#4ADE9B" strokeWidth="2">
                                                <path d="M40 146 L150 121 L280 146 L170 175 Z" />
                                              </g>
                                            </g>
                                            <path d="M40 66 L150 41 L280 66 L170 95 Z" fill="#8F98FF" opacity="0.14" />
                                          </svg>
                                          <div style={st({position: "relative", maxWidth: "230px", fontSize: "13px", lineHeight: "1.55", color: "#5B5F6B"})}>Pilar, viga e laje em linha. Usado em capas, fundos de post e no modelo 3D. Nunca como textura repetida.</div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#FFFFFF", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "40px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #E6E7EB"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>
                                        <span style={st({color: "#1F2EF2"})}>05</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Imagem
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#6B6F7B"})}>Manual de identidade · 05/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "56px"})}>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                        <div>
                                          <div style={st({margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "500", letterSpacing: "-0.04em"})}>Obra real, render e estrutura.</div>
                                          <p style={st({margin: "20px 0 0", fontSize: "15px", lineHeight: "1.65", color: "#5B5F6B"})}>Três tipos de imagem contam a história da Evoluir: quem está na obra, como o projeto fica e o que existe por dentro dele. Sempre que possível, mostre o render ao lado da estrutura.</p>
                                        </div>
                                        <div style={st({display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px"})}>
                                          <div>
                                            <div style={st({display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "700", color: "#0E7C66"})}>
                                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 12l5 5L20 7" />
                                              </svg>
                                              Faça
                                            </div>
                                            <div style={st({margin: "10px 0 0", padding: "0 0 0 16px", fontSize: "13px", lineHeight: "1.6", color: "#3B3F4C"})}>
                                              <div>• Luz natural e tons frios</div>
                                              <div>• Escuro à esquerda para o texto</div>
                                              <div>• Pessoas reais da equipe</div>
                                              <div>• Render e estrutura lado a lado</div>
                                            </div>
                                          </div>
                                          <div>
                                            <div style={st({display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "700", color: "#B42318"})}>
                                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M6 6l12 12M18 6L6 18" />
                                              </svg>
                                              Evite
                                            </div>
                                            <div style={st({margin: "10px 0 0", padding: "0 0 0 16px", fontSize: "13px", lineHeight: "1.6", color: "#3B3F4C"})}>
                                              <div>• Banco de imagens genérico</div>
                                              <div>• Filtros quentes ou saturados</div>
                                              <div>• Fotos dos sócios em excesso</div>
                                              <div>• Texto sobre área clara da foto</div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px"})}>
                                        <div style={st({flex: "1", minHeight: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px"})}>
                                          <div style={st({margin: "0", position: "relative", borderRadius: "16px", overflow: "hidden", background: "#14161F"})}>
                                            <img src="/images/evoluir-obra.jpg" alt="Sócios da Evoluir de capacete, em silhueta, olhando a obra" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%"})} />
                                            {" "}
                                            <span style={st({position: "absolute", left: "12px", bottom: "12px", padding: "8px 12px", borderRadius: "999px", background: "rgba(20,22,31,0.75)", color: "#FFFFFF", fontSize: "12px", fontWeight: "600"})}>01 · Obra real</span>
                                          </div>
                                          <div style={st({margin: "0", position: "relative", borderRadius: "16px", overflow: "hidden", background: "#F4F4F6"})}>
                                            <img src="/images/evoluir-render.jpg" alt="Render de residência moderna com fachada em madeira" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"})} />
                                            {" "}
                                            <span style={st({position: "absolute", left: "12px", bottom: "12px", padding: "8px 12px", borderRadius: "999px", background: "rgba(20,22,31,0.75)", color: "#FFFFFF", fontSize: "12px", fontWeight: "600"})}>02 · Render</span>
                                          </div>
                                          <div style={st({margin: "0", position: "relative", borderRadius: "16px", overflow: "hidden", background: "#F4F4F6"})}>
                                            <img src="/images/evoluir-estrutura.jpg" alt="Modelo estrutural 3D da mesma residência" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"})} />
                                            {" "}
                                            <span style={st({position: "absolute", left: "12px", bottom: "12px", padding: "8px 12px", borderRadius: "999px", background: "rgba(20,22,31,0.75)", color: "#FFFFFF", fontSize: "12px", fontWeight: "600"})}>03 · Estrutura</span>
                                          </div>
                                        </div>
                                        <div style={st({flex: "0 0 230px", display: "flex", borderRadius: "16px", overflow: "hidden", background: "#14161F"})}>
                                          <div style={st({position: "relative", flex: "1"})}>
                                            <img src="/images/evoluir-je-render.jpg" alt="Render do Residencial JE" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"})} />
                                            {" "}
                                            <span style={st({position: "absolute", left: "14px", top: "14px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#FFFFFF", background: "rgba(20,22,31,0.6)", padding: "6px 10px", borderRadius: "999px"})}>Por fora</span>
                                          </div>
                                          <div style={st({width: "4px", background: "#1F2EF2"})} />
                                          <div style={st({position: "relative", flex: "1"})}>
                                            <img src="/images/evoluir-je-estrutura.jpg" alt="Estrutura 3D do Residencial JE" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"})} />
                                            {" "}
                                            <span style={st({position: "absolute", left: "14px", top: "14px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#FFFFFF", background: "rgba(20,22,31,0.6)", padding: "6px 10px", borderRadius: "999px"})}>Por dentro</span>
                                          </div>
                                          <div style={st({flex: "0 0 240px", boxSizing: "border-box", padding: "22px", color: "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                            <span style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A7AAB5"})}>Par assinatura</span>
                                            {" "}
                                            <span style={st({fontSize: "22px", fontWeight: "500", letterSpacing: "-0.03em", lineHeight: "1.2"})}>Por fora, o projeto. Por dentro, a engenharia.</span>
                                            {" "}
                                            <span style={st({fontSize: "12px", color: "#A7AAB5"})}>Residencial JE · 300 m²</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#ECEDF0", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "32px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #D5D7DD"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5B5F6B"})}>
                                        <span style={st({color: "#1F2EF2"})}>06</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Aplicações impressas
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>Manual de identidade · 06/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "48px"})}>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px"})}>
                                        <div style={st({display: "flex", gap: "24px"})}>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                            <div style={st({width: "390px", height: "252px", boxSizing: "border-box", borderRadius: "8px", background: "#14161F", color: "#FFFFFF", padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 40px -24px rgba(20,22,31,0.5)"})}>
                                              <span style={st({fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F98FF"})}>Projeto estrutural · 3D</span>
                                              <div style={st({display: "flex", alignItems: "flex-end", justifyContent: "space-between"})}>
                                                <span style={st({fontSize: "64px", fontWeight: "800", letterSpacing: "-0.055em", lineHeight: "0.8"})}>evoluir</span>
                                                {" "}
                                                <span style={st({width: "10px", height: "10px", background: "#1F2EF2"})} />
                                              </div>
                                            </div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Cartão de visita · frente · 85 × 55 mm</span>
                                          </div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                            <div style={st({width: "390px", height: "252px", boxSizing: "border-box", borderRadius: "8px", background: "#FFFFFF", padding: "26px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 40px -24px rgba(20,22,31,0.35)"})}>
                                              <div style={st({display: "flex", justifyContent: "space-between", alignItems: "flex-start"})}>
                                                <div>
                                                  <div style={st({fontSize: "20px", fontWeight: "600", letterSpacing: "-0.02em"})}>Allan Kewen</div>
                                                  <div style={st({marginTop: "3px", fontSize: "12px", color: "#5B5F6B"})}>Engenheiro civil · Sócio</div>
                                                </div>
                                                <span style={st({fontSize: "18px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                              </div>
                                              <div style={st({display: "grid", gridTemplateColumns: "70px minmax(0, 1fr)", gap: "5px 10px", fontSize: "12px", lineHeight: "1.35"})}>
                                                <span style={st({color: "#6B6F7B"})}>WhatsApp</span>
                                                <span style={st({fontWeight: "600"})}>(83) 9961-4815</span>
                                                {" "}
                                                <span style={st({color: "#6B6F7B"})}>E-mail</span>
                                                <span style={st({fontWeight: "600"})}>evoluir.pb@gmail.com</span>
                                                {" "}
                                                <span style={st({color: "#6B6F7B"})}>Instagram</span>
                                                <span style={st({fontWeight: "600"})}>@evoluir.pb</span>
                                                {" "}
                                                <span style={st({color: "#6B6F7B"})}>Base</span>
                                                <span style={st({fontWeight: "600"})}>Campina Grande — PB</span>
                                              </div>
                                            </div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Cartão de visita · verso</span>
                                          </div>
                                        </div>
                                        <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                          <div style={st({width: "804px", boxSizing: "border-box", background: "#FFFFFF", border: "1.5px solid #14161F", display: "grid", gridTemplateColumns: "200px minmax(0, 1fr) 190px", fontSize: "12px", boxShadow: "0 24px 40px -28px rgba(20,22,31,0.35)"})}>
                                            <div style={st({gridRow: "span 3", borderRight: "1.5px solid #14161F", padding: "18px", display: "flex", flexDirection: "column", justifyContent: "space-between"})}>
                                              <span style={st({fontSize: "36px", fontWeight: "800", letterSpacing: "-0.055em", lineHeight: "0.85", color: "#1F2EF2"})}>evoluir</span>
                                              {" "}
                                              <span style={st({fontSize: "10px", lineHeight: "1.5", color: "#5B5F6B"})}>
                                                Projeto estrutural e complementares
                                                <br />
                                                Campina Grande — PB
                                              </span>
                                            </div>
                                            <div style={st({borderRight: "1px solid #14161F", borderBottom: "1px solid #14161F", padding: "10px 14px"})}>
                                              <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Obra</span>
                                              <span style={st({display: "block", marginTop: "3px", fontWeight: "600"})}>Residência unifamiliar · 100 m²</span>
                                            </div>
                                            <div style={st({borderBottom: "1px solid #14161F", padding: "10px 14px"})}>
                                              <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Prancha</span>
                                              <span style={st({display: "block", marginTop: "3px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontWeight: "500"})}>EST-01 / 12</span>
                                            </div>
                                            <div style={st({borderRight: "1px solid #14161F", borderBottom: "1px solid #14161F", padding: "10px 14px"})}>
                                              <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Conteúdo</span>
                                              <span style={st({display: "block", marginTop: "3px", fontWeight: "600"})}>Planta de formas · pavimento térreo</span>
                                            </div>
                                            <div style={st({borderBottom: "1px solid #14161F", padding: "10px 14px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"})}>
                                              <span>
                                                <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Escala</span>
                                                <span style={st({display: "block", marginTop: "3px", fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>1:50</span>
                                              </span>
                                              <span>
                                                <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Revisão</span>
                                                <span style={st({display: "block", marginTop: "3px", fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>R00</span>
                                              </span>
                                            </div>
                                            <div style={st({borderRight: "1px solid #14161F", padding: "10px 14px"})}>
                                              <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Responsável técnico</span>
                                              <span style={st({display: "block", marginTop: "3px", fontWeight: "600"})}>Allan Kewen · CREA [Nº DO REGISTRO]</span>
                                            </div>
                                            <div style={st({padding: "10px 14px"})}>
                                              <span style={st({display: "block", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6F7B"})}>Data</span>
                                              <span style={st({display: "block", marginTop: "3px", fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>[DD/MM/AAAA]</span>
                                            </div>
                                          </div>
                                          <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Carimbo de prancha técnica · canto inferior direito · 180 × 55 mm</span>
                                        </div>
                                      </div>
                                      <div style={st({flex: "0 0 440px", display: "flex", flexDirection: "column", gap: "10px"})}>
                                        <div style={st({width: "440px", height: "622px", boxSizing: "border-box", background: "#FFFFFF", padding: "40px 40px 32px", display: "flex", flexDirection: "column", boxShadow: "0 30px 50px -30px rgba(20,22,31,0.4)"})}>
                                          <div style={st({display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "18px", borderBottom: "1px solid #E6E7EB"})}>
                                            <span style={st({fontSize: "26px", fontWeight: "800", letterSpacing: "-0.055em", lineHeight: "0.85", color: "#1F2EF2"})}>evoluir</span>
                                            {" "}
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "9px", lineHeight: "1.6", color: "#5B5F6B", textAlign: "right"})}>
                                              PROPOSTA Nº [000]/2026
                                              <br />
                                              [DD/MM/AAAA]
                                            </span>
                                          </div>
                                          <div style={st({marginTop: "26px", fontSize: "9px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Proposta técnica</div>
                                          <div style={st({marginTop: "8px", fontSize: "20px", fontWeight: "500", letterSpacing: "-0.03em", lineHeight: "1.2"})}>Projeto estrutural · Residência unifamiliar</div>
                                          <div style={st({marginTop: "16px", display: "flex", flexDirection: "column", gap: "7px"})}>
                                            <span style={st({display: "block", height: "5px", width: "100%", background: "#ECEDF0", borderRadius: "3px"})} />
                                            {" "}
                                            <span style={st({display: "block", height: "5px", width: "94%", background: "#ECEDF0", borderRadius: "3px"})} />
                                            {" "}
                                            <span style={st({display: "block", height: "5px", width: "97%", background: "#ECEDF0", borderRadius: "3px"})} />
                                            {" "}
                                            <span style={st({display: "block", height: "5px", width: "62%", background: "#ECEDF0", borderRadius: "3px"})} />
                                          </div>
                                          <div style={st({marginTop: "22px", display: "flex", flexDirection: "column", gap: "7px"})}>
                                            <span style={st({display: "block", height: "5px", width: "100%", background: "#ECEDF0", borderRadius: "3px"})} />
                                            {" "}
                                            <span style={st({display: "block", height: "5px", width: "88%", background: "#ECEDF0", borderRadius: "3px"})} />
                                            {" "}
                                            <span style={st({display: "block", height: "5px", width: "92%", background: "#ECEDF0", borderRadius: "3px"})} />
                                          </div>
                                          <div style={st({marginTop: "22px", borderTop: "1px solid #14161F"})}>
                                            <div style={st({display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E6E7EB", fontSize: "10px"})}>
                                              <span>Projeto estrutural</span>
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>[R$ 0,00]</span>
                                            </div>
                                            <div style={st({display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E6E7EB", fontSize: "10px"})}>
                                              <span>Hidrossanitário</span>
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>[R$ 0,00]</span>
                                            </div>
                                            <div style={st({display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: "10px", fontWeight: "700"})}>
                                              <span>Total</span>
                                              <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace"})}>[R$ 0,00]</span>
                                            </div>
                                          </div>
                                          <div style={st({marginTop: "auto", paddingTop: "14px", borderTop: "1px solid #E6E7EB", display: "flex", justifyContent: "space-between", fontSize: "8.5px", color: "#5B5F6B"})}>
                                            <span>(83) 9961-4815 · evoluir.pb@gmail.com</span>
                                            <span>@evoluir.pb · Campina Grande — PB</span>
                                          </div>
                                          <div style={st({margin: "14px -40px -32px", height: "6px", background: "#1F2EF2"})} />
                                        </div>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Papel timbrado · proposta · A4</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="idv-page">
                                  <div style={st({width: "1440px", height: "900px", boxSizing: "border-box", padding: "52px 72px 56px", background: "#ECEDF0", color: "#14161F", fontFamily: "Manrope, system-ui, sans-serif", display: "flex", flexDirection: "column", gap: "32px"})}>
                                    <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "20px", borderBottom: "1px solid #D5D7DD"})}>
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5B5F6B"})}>
                                        <span style={st({color: "#1F2EF2"})}>07</span>
                                        <span style={st({width: "24px", height: "1px", background: "#B9BBC4"})} />
                                        Aplicações digitais
                                      </span>
                                      {" "}
                                      <span style={st({display: "inline-flex", alignItems: "center", gap: "16px"})}>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", color: "#5B5F6B"})}>Manual de identidade · 07/07</span>
                                        <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                      </span>
                                    </div>
                                    <div style={st({flex: "1", minHeight: "0", display: "flex", gap: "32px"})}>
                                      <div style={st({flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px"})}>
                                        <div style={st({display: "flex", gap: "24px"})}>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                            <div style={st({position: "relative", width: "380px", height: "380px", overflow: "hidden", background: "#14161F", color: "#FFFFFF", boxShadow: "0 24px 40px -24px rgba(20,22,31,0.45)"})}>
                                              <img src="/images/evoluir-italinea.jpg" alt="Render da loja Italínea" style={st({position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"})} />
                                              <div style={st({position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,22,31,0.1) 30%, rgba(20,22,31,0.92) 100%)"})} />
                                              <div style={st({position: "absolute", left: "26px", right: "26px", top: "24px", display: "flex", justifyContent: "space-between", alignItems: "center"})}>
                                                <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em"})}>evoluir</span>
                                                {" "}
                                                <span style={st({fontSize: "10px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#D3D5DD"})}>Comercial · 200 m²</span>
                                              </div>
                                              <div style={st({position: "absolute", left: "26px", right: "26px", bottom: "24px"})}>
                                                <div style={st({display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "10px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A7AAB5"})}>
                                                  <span style={st({color: "#8F98FF"})}>Projeto</span>
                                                  <span style={st({width: "18px", height: "1px", background: "rgba(255,255,255,0.3)"})} />
                                                  Loja Italínea
                                                </div>
                                                <div style={st({marginTop: "10px", fontSize: "30px", fontWeight: "500", letterSpacing: "-0.04em", lineHeight: "1.08"})}>Estrutura pensada para a vitrine ficar livre.</div>
                                              </div>
                                            </div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Post de projeto · 1080 × 1080</span>
                                          </div>
                                          <div style={st({display: "flex", flexDirection: "column", gap: "10px"})}>
                                            <div style={st({position: "relative", width: "380px", height: "380px", overflow: "hidden", boxSizing: "border-box", background: "#F4F4F6", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 40px -24px rgba(20,22,31,0.3)"})}>
                                              <div style={st({display: "flex", justifyContent: "space-between", alignItems: "center"})}>
                                                <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</span>
                                                {" "}
                                                <span style={st({fontSize: "10px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6B6F7B"})}>Dica de obra</span>
                                              </div>
                                              <svg aria-hidden="true" viewBox="0 0 320 120" style={st({position: "absolute", right: "-10px", top: "70px", width: "260px", height: "auto", opacity: "0.9"})}>
                                                <g fill="none" strokeLinecap="round">
                                                  <g stroke="#14161F" strokeWidth="2.4">
                                                    <path d="M30 110 V40" />
                                                    <path d="M130 88 V18" />
                                                    <path d="M230 110 V40" />
                                                  </g>
                                                  <g stroke="#6B78FF" strokeWidth="2">
                                                    <path d="M30 40 L130 18 L230 40" />
                                                  </g>
                                                  <g stroke="#4ADE9B" strokeWidth="1.6">
                                                    <path d="M30 110 L130 88 L230 110" />
                                                  </g>
                                                </g>
                                              </svg>
                                              <div>
                                                <div style={st({fontSize: "30px", fontWeight: "500", letterSpacing: "-0.04em", lineHeight: "1.08"})}>Antes de concretar, confira as armaduras.</div>
                                                <div style={st({marginTop: "12px", fontSize: "13px", lineHeight: "1.5", color: "#5B5F6B"})}>Quem projeta acompanha a obra e confere as etapas críticas.</div>
                                              </div>
                                            </div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Post educativo · 1080 × 1080</span>
                                          </div>
                                        </div>
                                        <div style={st({display: "flex", gap: "24px", alignItems: "flex-start"})}>
                                          <div style={st({display: "flex", flexDirection: "column", alignItems: "center", gap: "10px"})}>
                                            <div style={st({width: "120px", height: "120px", borderRadius: "50%", background: "#1F2EF2", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontSize: "28px", fontWeight: "800", letterSpacing: "-0.05em", boxShadow: "0 16px 30px -18px rgba(31,46,242,0.7)"})}>evoluir</div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Foto de perfil</span>
                                          </div>
                                          <div style={st({flex: "1", display: "flex", flexDirection: "column", gap: "10px"})}>
                                            <div style={st({boxSizing: "border-box", background: "#FFFFFF", borderRadius: "12px", padding: "22px 24px", display: "flex", gap: "20px", alignItems: "center", boxShadow: "0 20px 30px -24px rgba(20,22,31,0.3)"})}>
                                              <img src="/images/evoluir-allan.jpg" alt="Allan Kewen" style={st({width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 20%"})} />
                                              <div style={st({flex: "1", minWidth: "0"})}>
                                                <div style={st({fontSize: "16px", fontWeight: "700"})}>Allan Kewen</div>
                                                <div style={st({marginTop: "2px", fontSize: "12px", color: "#5B5F6B"})}>Engenheiro civil · Sócio · Mestre em Engenharia Civil (UFCG)</div>
                                                <div style={st({marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "4px 14px", fontSize: "12px", fontWeight: "600"})}>
                                                  <span>(83) 9961-4815</span>
                                                  <span>evoluir.pb@gmail.com</span>
                                                  <span>@evoluir.pb</span>
                                                </div>
                                              </div>
                                              <div style={st({paddingLeft: "20px", borderLeft: "1px solid #E6E7EB", fontSize: "22px", fontWeight: "800", letterSpacing: "-0.05em", color: "#1F2EF2"})}>evoluir</div>
                                            </div>
                                            <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Assinatura de e-mail · 600 px de largura</span>
                                          </div>
                                        </div>
                                      </div>
                                      <div style={st({flex: "0 0 340px", display: "flex", flexDirection: "column", gap: "10px"})}>
                                        <div style={st({position: "relative", width: "340px", height: "604px", overflow: "hidden", borderRadius: "18px", background: "#14161F", color: "#FFFFFF", boxShadow: "0 30px 50px -30px rgba(20,22,31,0.55)"})}>
                                          <img src="/images/evoluir-je-estrutura.jpg" alt="Modelo estrutural 3D do Residencial JE" style={st({position: "absolute", left: "0", right: "0", top: "120px", width: "100%", height: "300px", objectFit: "cover", opacity: "0.95"})} />
                                          <div style={st({position: "absolute", inset: "0", background: "linear-gradient(180deg, #14161F 0%, rgba(20,22,31,0) 26%, rgba(20,22,31,0) 58%, #14161F 76%)"})} />
                                          <div style={st({position: "absolute", left: "24px", right: "24px", top: "26px", display: "flex", justifyContent: "space-between", alignItems: "center"})}>
                                            <span style={st({fontSize: "20px", fontWeight: "800", letterSpacing: "-0.05em"})}>evoluir</span>
                                            {" "}
                                            <span style={st({display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 10px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.18)", fontSize: "10px", fontWeight: "600", color: "#D3D5DD"})}>
                                              <span style={st({width: "6px", height: "6px", borderRadius: "50%", background: "#4ADE9B"})} />
                                              Modelo 3D
                                            </span>
                                          </div>
                                          <div style={st({position: "absolute", left: "24px", right: "24px", bottom: "28px"})}>
                                            <div style={st({fontSize: "10px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F98FF"})}>Residencial JE · 300 m²</div>
                                            <div style={st({marginTop: "10px", fontSize: "30px", fontWeight: "500", letterSpacing: "-0.04em", lineHeight: "1.08"})}>Cada pilar no lugar antes da obra começar.</div>
                                            <div style={st({marginTop: "20px", display: "inline-flex", alignItems: "center", gap: "12px", padding: "5px 5px 5px 18px", borderRadius: "999px", background: "#FFFFFF", color: "#14161F", fontSize: "13px", fontWeight: "600"})}>
                                              Explore no site
                                              <span style={st({width: "34px", height: "34px", borderRadius: "999px", background: "#14161F", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center"})}>
                                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                  <path d="M5 12h14M13 6l6 6-6 6" />
                                                </svg>
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                        <span style={st({fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "#5B5F6B"})}>Story · 1080 × 1920</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <button type="button" className="idv-nav" style={st({left: "10px"})} onClick={v.idvPrev} aria-label="Prancha anterior">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M15 6l-6 6 6 6" />
                              </svg>
                            </button>
                            {" "}
                            <button type="button" className="idv-nav" style={st({right: "10px"})} onClick={v.idvNext} aria-label="Próxima prancha">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 6l6 6-6 6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="idv-dots" role="group" aria-label="Pranchas do manual">
                          {(v.idvDots as any[]).map((d: any, d_i: number) => (
                            <Fragment key={d_i}>
                              <button type="button" onClick={d.pick} aria-label={d.label} aria-pressed={d.on} />
                            </Fragment>
                          ))}
                        </div>
                        <p className="idv-sr" aria-live="polite">{v.idvLabel}</p>
                      </>
                    ) : null}
                  </div>
                </div>
              </article>
            </>
          ) : null}
        </div>
      </section>
      {/* 03 / CERTIFICADOS — carrossel 3D */}
      <section id="certs" style={st({background: "#0A0A0B", padding: "120px 0 120px", overflow: "hidden"})}>
        <div className="reveal" style={st({maxWidth: "760px", margin: "0 auto", padding: "0 24px", textAlign: "center"})}>
          <div style={st({fontFamily: "'Geist Mono', monospace", fontSize: "12px", color: "#71717A"})}>03 / Certificados</div>
          <h2 style={st({margin: "16px 0 0", fontSize: "clamp(34px, 4vw, 56px)", lineHeight: "1.08", letterSpacing: "-0.04em", fontWeight: "600"})}>
            Cada certificado, um degrau
            <br />
            da minha evolução.
          </h2>
        </div>
        <div style={st({position: "relative", height: "360px", marginTop: "56px", perspective: "1500px"})}>
          {(v.certs as any[]).map((c: any, c_i: number) => (
            <Fragment key={c_i}>
              <button type="button" onClick={c.pick} aria-label={c.aria} aria-pressed={c.active} style={st({position: "absolute", left: "50%", top: "10px", width: "380px", maxWidth: "78vw", height: "auto", aspectRatio: c.ar, marginLeft: "max(-190px, -39vw)", boxSizing: "border-box", borderRadius: "16px", border: "0", padding: "0", background: c.bg, color: c.fg, transform: c.tf, opacity: c.op, zIndex: c.z, transition: "transform .8s cubic-bezier(.16,1,.3,1), opacity .5s", cursor: "pointer", fontFamily: "inherit", textAlign: "left", boxShadow: "0 30px 70px rgba(0,0,0,.55)", overflow: "hidden"})}>
                <span style={st({position: "absolute", inset: "12px", border: `1px solid ${c.line}`, borderRadius: "10px"})} />
                {" "}
                <span style={st({position: "absolute", left: "28px", right: "28px", top: "26px", display: "flex", justifyContent: "space-between", alignItems: "center"})}>
                  <span style={st({width: "40px", height: "40px", borderRadius: "50%", border: `2px solid ${c.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800"})}>{c.mono}</span>
                  {" "}
                  <span style={st({fontFamily: "'Geist Mono', monospace", fontSize: "10px", letterSpacing: ".12em", textTransform: "uppercase", opacity: ".7"})}>{c.kind}</span>
                </span>
                {" "}
                <span style={st({position: "absolute", left: "28px", right: "28px", top: "92px", display: "block"})}>
                  <span style={st({display: "block", fontSize: "11px", letterSpacing: ".14em", textTransform: "uppercase", opacity: ".6"})}>certificado de conclusão</span>
                  {" "}
                  <span style={st({display: "block", marginTop: "8px", fontSize: "26px", lineHeight: "1.08", fontWeight: "700", letterSpacing: "-0.03em"})}>{c.title}</span>
                </span>
                {" "}
                <span style={st({position: "absolute", left: "28px", right: "28px", bottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: "12px", opacity: ".75"})}>
                  <span>Mateus Tomaz Ribeiro</span>
                  <span>{c.issuer}{" "}·{" "}{c.year}</span>
                </span>
                {c.hasImg ? (
                  <>
                    <span className="cert-img">
                      <img src={c.img} alt={c.alt} />
                      <span className="cert-zoom" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </span>
                    </span>
                  </>
                ) : null}
              </button>
            </Fragment>
          ))}
          <button type="button" onClick={v.certPrev} aria-label="Certificado anterior" style={st({position: "absolute", zIndex: "20", left: "calc(50% - min(300px, 44vw))", top: "120px", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #3F3F46", background: "rgba(24,24,27,.85)", color: "#FAFAFA", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"})}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          {" "}
          <button type="button" onClick={v.certNext} aria-label="Próximo certificado" style={st({position: "absolute", zIndex: "20", right: "calc(50% - min(300px, 44vw))", top: "120px", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #3F3F46", background: "rgba(24,24,27,.85)", color: "#FAFAFA", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"})}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <div style={st({marginTop: "4px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center", padding: "0 24px"})}>
          <span style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "7px 14px 7px 8px", borderRadius: "999px", background: "#18181B", border: "1px solid #27272A", fontSize: "13px", fontWeight: "500"})}>
            <span style={st({width: "22px", height: "22px", borderRadius: "50%", background: v.certDot, color: "#09090B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: "800"})}>{v.certMono}</span>
            {v.certActive}
          </span>
          {" "}
          <span style={st({fontFamily: "'Geist Mono', monospace", fontSize: "11px", color: "#71717A"})}>{v.certMeta}</span>
          {" "}
          <button type="button" className="pillbtn" onClick={v.certOpen} style={st({height: "34px", padding: "0 14px", borderRadius: "999px", background: "#FAFAFA", color: "#09090B", fontSize: "12px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "6px", border: "0", cursor: "pointer", fontFamily: "inherit"})}>
            Ver certificado{" "}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
      {/* 04 / CONTATO */}
      <section id="contact" style={st({position: "relative", overflow: "hidden", background: "#0A0A0B"})}>
        <div aria-hidden="true" style={st({position: "absolute", inset: "0", backgroundImage: "linear-gradient(#141416 1px, transparent 1px), linear-gradient(90deg, #141416 1px, transparent 1px)", backgroundSize: "56px 56px", WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 45%, #000 0%, transparent 75%)", maskImage: "radial-gradient(ellipse 60% 70% at 50% 45%, #000 0%, transparent 75%)"})} />
        <div aria-hidden="true" style={st({position: "absolute", left: "50%", top: "58%", width: "560px", height: "300px", marginLeft: "-280px", borderRadius: "50%", background: v.accent, opacity: ".14", filter: "blur(110px)"})} />
        <div className="reveal" style={st({position: "relative", maxWidth: "860px", margin: "0 auto", padding: "140px 24px 120px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"})}>
          <div style={st({display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px 6px 10px", borderRadius: "999px", border: "1px solid #27272A", background: "#121214", fontSize: "12px", fontWeight: "500", color: "#D4D4D8"})}>
            <span className="pulse" style={st({width: "7px", height: "7px", borderRadius: "50%", background: v.accent})} />
            Disponível para novas oportunidades
          </div>
          <h2 style={st({margin: "28px 0 0", fontSize: "clamp(44px, 7vw, 96px)", lineHeight: ".98", letterSpacing: "-0.05em", fontWeight: "600", textWrap: "balance"})}>Vamos tirar sua ideia do papel?</h2>
          <p style={st({margin: "22px 0 0", maxWidth: "460px", fontSize: "16px", lineHeight: "1.6", color: "#A1A1AA", textWrap: "pretty"})}>Aberto a vagas, freelas e projetos. É só me mandar um e‑mail que eu respondo rapidinho.</p>
          <a href="mailto:mateustomaz147@gmail.com?subject=Contato%20pelo%20portf%C3%B3lio" className="mailbtn" style={st({marginTop: "44px"})} aria-label="Enviar e-mail para mateustomaz147@gmail.com">
            <span className="mb-fill" aria-hidden="true" />
            {" "}
            <span className="mb-text">
              <span className="mb-label">Enviar e-mail</span>
              <span className="mb-addr">mateustomaz147@gmail.com</span>
            </span>
            {" "}
            <span className="mb-ico" aria-hidden="true">
              <svg className="mb-env" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <svg className="mb-arr" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
        <div style={st({position: "relative", maxWidth: "1240px", margin: "0 auto", padding: "0 24px 96px", fontSize: "12px", color: "#71717A", textAlign: "center"})}>© 2026 Mateus Tomaz</div>
      </section>
    </div>
  );
}
