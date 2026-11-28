/*
 * Lógica do portfólio: estado da página e efeitos de rolagem.
 * Os efeitos mexem direto no DOM (transform, opacity) a cada frame de rolagem,
 * sem re-renderizar o React, para ficar leve.
 */

export type Props = { accent?: string };

export type Cert = { title: string; issuer: string; year: string; kind: string; mono: string; theme: string; img?: string; ar?: string };

export type State = {
  heroWord: string;
  filter: string;
  certIdx: number;
  copyLabel: string;
  subject: string;
  a11yOpen: boolean;
  evoTab: 'site' | 'id';
  certView: number;
  idvPage: number;
  reduce: boolean;
  plainCursor: boolean;
  bigText: boolean;
  contrast: boolean;
};

export class PortfolioController {
  // a lógica guarda referências de DOM, timers e dados em campos livres
  [key: string]: any;
  props: Props;
  state: State;
  /** chamado pelo React para redesenhar quando o estado muda */
  onChange?: () => void;
  root: HTMLElement | null = null;
  nav: HTMLElement | null = null;
  cur: HTMLElement | null = null;
  cleanups: (() => void)[] = [];
  /** deslocamento do notebook aplicado no último quadro (mobile) */
  lapShift = { x: 0, y: 0 };
  words: string[];
  a11yData: { key: string; name: string; desc: string }[];
  tabData: { id: string; label: string; count: string }[];
  projTags: string[][];
  certData: Cert[];
  idvNames: string[];
  subjectList: string[];

  constructor(props: Props) {
    this.props = props;
    this.state = { heroWord: 'código.', filter: 'todos', certIdx: 0, copyLabel: 'Copiar', subject: 'Vaga', a11yOpen: false, evoTab: 'site', certView: -1, idvPage: 0, reduce: false, plainCursor: false, bigText: false, contrast: false };
    this.a11yData = [
      { key: 'reduce', name: 'Reduzir animações', desc: 'Notebook parado, sem rolagem animada e sem texto trocando.' },
      { key: 'plainCursor', name: 'Cursor padrão', desc: 'Usa o cursor do seu sistema, no tamanho que você configurou.' },
      { key: 'bigText', name: 'Aumentar texto', desc: 'Deixa legendas e parágrafos maiores.' },
      { key: 'contrast', name: 'Alto contraste', desc: 'Texto mais forte e fundos sólidos no lugar do vidro.' }
    ];
    this.toggleA11y = () => this.setState({ a11yOpen: !this.state.a11yOpen });
    this.resetA11y = () => this.setState({ reduce: false, plainCursor: false, bigText: false, contrast: false });
    this.setCur = (el: HTMLElement | null) => { this.cur = el; };
    this.words = ['código.', 'React.', 'TypeScript.', 'Node.js.'];
    this.cleanups = [];
    this.setRoot = (el: HTMLElement | null) => { this.root = el; };
    this.setNav = (el: HTMLElement | null) => { this.nav = el; };
    this.tabData = [
      { id: 'todos', label: 'Todos', count: '4' },
      { id: 'sistemas', label: 'Sistemas web', count: '2' },
      { id: 'dash', label: 'Dashboards', count: '1' },
      { id: 'landing', label: 'Landing pages', count: '1' },
      { id: 'social', label: 'Impacto social', count: '1' }
    ];
    this.projTags = [['todos', 'sistemas', 'dash'], ['todos', 'sistemas'], ['todos', 'social'], ['todos', 'landing']];
    this.certData = [
      { title: 'Tecnólogo em Análise e Desenv. de Sistemas', issuer: 'IFPB', year: '2026', kind: 'Diploma de graduação', mono: 'IF', theme: 'dark', img: '/images/cert-diploma.jpg', ar: '1200 / 848' },
      { title: 'Java Completo: POO + Projetos', issuer: 'Udemy', year: '2025', kind: 'Curso · 54,5 h', mono: 'JV', theme: 'accent', img: '/images/cert-java.jpg', ar: '1200 / 883' },
      { title: 'Scrum Fundamentals Certified', issuer: 'SCRUMstudy', year: '2025', kind: 'Certificação', mono: 'SFC', theme: 'paper', img: '/images/cert-scrum.jpg', ar: '1200 / 927' },
      { title: 'Git básico e Git workflow', issuer: 'IFPB Esperança', year: '2023', kind: 'Minicurso · 3,5 h', mono: 'GIT', theme: 'dark', img: '/images/cert-git.jpg', ar: '1200 / 845' }
    ];
    this.idvNames = ["00 · Capa", "01 · Logotipo", "02 · Cores", "03 · Tipografia", "04 · Elementos gráficos", "05 · Imagem", "06 · Aplicações impressas", "07 · Aplicações digitais"];
    this.subjectList = ['Vaga', 'Freelance', 'Projeto', 'Outro'];
    this.certPrev = () => this.goCert(-1, true);
    this.certNext = () => this.goCert(1, true);
    this.copyEmail = () => {
      const done = () => {
        this.setState({ copyLabel: 'Copiado!' });
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => this.setState({ copyLabel: 'Copiar' }), 2000);
      };
      try {
        if (navigator.clipboard) navigator.clipboard.writeText('mateustomaz147@gmail.com').then(done, done);
        else done();
      } catch (err) { done(); }
    };
    this.sendMail = (ev: any) => {
      ev.preventDefault();
      const f = ev.currentTarget || ev.target;
      const nome = f.elements && f.elements.nome ? f.elements.nome.value.trim() : '';
      const msg = f.elements && f.elements.mensagem ? f.elements.mensagem.value.trim() : '';
      const subject = '[' + this.state.subject + '] Contato pelo portfólio' + (nome ? ' — ' + nome : '');
      const body = (msg || 'Olá, Mateus!') + (nome ? '\n\n' + nome : '');
      const url = 'mailto:mateustomaz147@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      try { window.open(url, '_self'); } catch (err) { window.location.href = url; }
    };
  }

  setState(patch: Partial<State>) {
    this.state = { ...this.state, ...patch };
    if (this.onChange) this.onChange();
  }

  // preferências de acessibilidade ficam salvas neste navegador
  loadPrefs() {
    try {
      const saved = JSON.parse(window.localStorage.getItem('mt-a11y') || '{}');
      const patch: Partial<State> = {};
      (['reduce', 'plainCursor', 'bigText', 'contrast'] as const).forEach((k) => { if (typeof saved[k] === 'boolean') patch[k] = saved[k]; });
      this.state = { ...this.state, ...patch };
    } catch (err) {}
  }

  on(t: EventTarget, type: string, fn: (e: any) => void, o?: AddEventListenerOptions | boolean) { t.addEventListener(type, fn, o); this.cleanups.push(() => t.removeEventListener(type, fn, o)); }

  goCert(dir: number, user: boolean) {
    const n = this.certData.length;
    this.setState({ certIdx: (this.state.certIdx + dir + n) % n });
    if (user) clearInterval(this.certTimer);
  }

  componentDidMount() {
    const root = this.root;
    if (!root) return;
    this.loadPrefs();
    this.sysReduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const reduce = this.isReduced();
    this.lastReduce = reduce;
    root.setAttribute('data-ready', '');
    this.applyA11y();
    this.initCursor();
    this.on(document, 'keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (this.state.certView >= 0) this.setState({ certView: -1 });
      else if (this.state.a11yOpen) this.setState({ a11yOpen: false });
    });

    if ('IntersectionObserver' in window && !reduce) {
      const io: IntersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      this.io = io;
      root.querySelectorAll<HTMLElement>('.reveal').forEach((el) => io.observe(el));
      this.cleanups.push(() => io.disconnect());
    } else {
      root.querySelectorAll<HTMLElement>('.reveal').forEach((el) => el.setAttribute('data-in', ''));
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; this.scrollFx(this.isReduced()); });
    };
    this.on(document, 'scroll', onScroll, { capture: true, passive: true });
    this.on(window, 'resize', () => this.scrollFx(this.isReduced()));
    this.scrollFx(reduce);

    if (!reduce) this.startLoops();
  }

  isReduced() { return !!(this.sysReduce || this.state.reduce); }

  startLoops() {
    this.stopLoops();
    this.runTypewriter();
    this.certTimer = setInterval(() => this.goCert(1, false), 4500);
  }

  stopLoops() {
    clearTimeout(this.typeTimer);
    clearInterval(this.certTimer);
  }

  // aplica as escolhas do painel de acessibilidade na página
  applyA11y() {
    const root = this.root;
    if (!root) return;
    const st = this.state;
    const flag = (name: string, on: boolean) => { if (on) root.setAttribute(name, ''); else root.removeAttribute(name); };
    flag('data-reduce', st.reduce);
    flag('data-big', st.bigText);
    flag('data-contrast', st.contrast);
    flag('data-ccur', this.fine && !st.plainCursor);
    try { window.localStorage.setItem('mt-a11y', JSON.stringify({ reduce: st.reduce, plainCursor: st.plainCursor, bigText: st.bigText, contrast: st.contrast })); } catch (err) {}
    const reduce = this.isReduced();
    document.documentElement.style.scrollBehavior = reduce ? 'auto' : '';
    if (reduce !== this.lastReduce) {
      this.lastReduce = reduce;
      if (reduce) {
        this.stopLoops();
        root.querySelectorAll<HTMLElement>('.reveal').forEach((el) => el.setAttribute('data-in', ''));
        if (this.state.heroWord !== this.words[0]) this.setState({ heroWord: this.words[0] });
      } else this.startLoops();
      this.scrollFx(reduce);
    }
  }

  // cursor em seta, maior que o do sistema, que cresce em links e botões
  initCursor() {
    this.fine = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);
    const cur = this.cur;
    if (!this.fine || !cur) return;
    this.applyA11y();
    this.on(window, 'mousemove', (e) => {
      cur.style.transform = 'translate3d(' + (e.clientX - 4) + 'px,' + (e.clientY - 3) + 'px,0)';
      cur.setAttribute('data-show', '');
      const hit = e.target && (e.target as HTMLElement).closest ? (e.target as HTMLElement).closest('a,button,[role="switch"],label') : null;
      if (hit) cur.setAttribute('data-hover', ''); else cur.removeAttribute('data-hover');
    }, { passive: true });
    this.on(document, 'mouseleave', () => cur.removeAttribute('data-show'));
  }

  componentDidUpdate() {
    this.applyA11y();
    this.scrollFx(this.isReduced());
    // projetos que voltam a aparecer pelo filtro também precisam ser observados
    if (this.io && this.root) this.root.querySelectorAll<HTMLElement>('.reveal:not([data-in])').forEach((el) => this.io.observe(el));
  }

  runTypewriter() {
    let w = 0, n = this.words[0].length, deleting = true;
    const tick = () => {
      if (this.isReduced()) return;
      if (deleting) {
        n -= 1;
        if (n <= 0) { deleting = false; w = (w + 1) % this.words.length; n = 0; }
      } else n += 1;
      const cur = this.words[w];
      this.setState({ heroWord: cur.slice(0, Math.max(0, n)) || '​' });
      let delay = deleting ? 45 : 90;
      if (!deleting && n >= cur.length) { deleting = true; delay = 2000; }
      this.typeTimer = setTimeout(tick, delay);
    };
    this.typeTimer = setTimeout(tick, 3400);
  }

  scrollFx(reduce: boolean) {
    const root = this.root;
    if (!root) return;
    // miniatura do site da Evoluir: escala a página de 1440px para caber na moldura
    root.querySelectorAll<HTMLElement>('[data-siteview]').forEach((view) => {
      const stage = view.querySelector<HTMLElement>('[data-sitestage]');
      if (!stage) return;
      const k = view.clientWidth / (parseFloat(stage.getAttribute('data-w') || '') || 1440);
      const room = Math.max(0, stage.offsetHeight * k - view.clientHeight);
      stage.style.setProperty('--k', String(k));
      stage.style.setProperty('--room', room + 'px');
    });
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1280;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const pinOn = !reduce && vh < 1400;
    const mobile = vw < 860;

    // HERO — notebook abre, ferramentas aparecem, câmera mergulha na tela
    const hero = root.querySelector<HTMLElement>('[data-hero]');
    if (hero) {
      if (pinOn) hero.setAttribute('data-pin', ''); else hero.removeAttribute('data-pin');
      const r = hero.getBoundingClientRect();
      const pr = pinOn ? clamp(-r.top / Math.max(1, r.height - vh)) : 0;
      const open = pinOn ? ease(clamp(pr / 0.28)) : 1;
      const move = pinOn ? ease(clamp((pr - 0.32) / 0.16)) : 0;
      const zoom = pinOn ? ease(clamp((pr - 0.46) / 0.38)) : 0;
      const lid = hero.querySelector<HTMLElement>('[data-lid]');
      if (lid) lid.style.transform = 'rotateX(' + (-90 + open * 106) + 'deg)';
      // ângulo 3/4 de foto de produto, que vira de frente antes do mergulho
      const lap = hero.querySelector<HTMLElement>('[data-laptop]');
      // no celular o giro lateral é menor para o notebook não sair pela borda da tela
      const yaw = mobile ? -10 * (1 - open) : -22 * (1 - move);
      if (lap) lap.style.transform = 'rotateX(' + (-30 + 14 * open) + 'deg) rotateY(' + yaw + 'deg)';
      if (lap) lap.style.setProperty('--sheen', (18 + open * 40 + move * 25).toFixed(1) + '%');
      // "hello world" digitado letra a letra enquanto a tampa abre
      const chars = hero.querySelectorAll<HTMLElement>('[data-ch]');
      const typed = pinOn ? Math.round(clamp((pr - 0.1) / 0.16) * chars.length) : chars.length;
      chars.forEach((c: HTMLElement, i: number) => { c.style.visibility = i < typed ? 'visible' : 'hidden'; });
      // ferramentas surgem uma a uma enquanto a tampa abre
      hero.querySelectorAll<HTMLElement>('[data-tool]').forEach((t) => {
        const i = parseFloat(t.getAttribute('data-tool') || '0');
        const on = !pinOn || pr > 0.04 + i * 0.028;
        if (on) t.setAttribute('data-in', ''); else t.removeAttribute('data-in');
      });
      const text = hero.querySelector<HTMLElement>('[data-htext]');
      // no celular o texto fica em cima do notebook: some enquanto a tampa abre
      const textOut = mobile ? open : move;
      if (text) {
        text.style.opacity = String(1 - textOut);
        text.style.marginLeft = mobile ? '0px' : (-60 * move) + 'px';
        text.style.pointerEvents = textOut > 0.5 ? 'none' : '';
      }
      const hint = hero.querySelector<HTMLElement>('[data-hint]');
      const wrap = hero.querySelector<HTMLElement>('[data-lapwrap]');
      const laptop = hero.querySelector<HTMLElement>('[data-laptop]');
      if (wrap && laptop) {
        const sMax = Math.max(vw / laptop.offsetWidth, vh / laptop.offsetHeight) * 1.12;
        const s = 1 + zoom * (sMax - 1);
        let tx = vw * 0.23 * (1 - move);
        let ty = 0;
        const base = laptop.querySelector<HTMLElement>('.lt-base');
        const stage = wrap.parentElement;
        if (mobile && text && base && stage) {
          // a parte visível do notebook fechado é a base girada em 3D, que fica abaixo
          // e meio de lado da caixa do elemento: mede o que aparece na tela e centraliza
          // isso no espaço livre entre o texto e o aviso de rolar
          const sr = stage.getBoundingClientRect();
          const br = base.getBoundingClientRect();
          const cx = br.left + br.width / 2 - sr.left - this.lapShift.x;
          const cy = br.top + br.height / 2 - sr.top - this.lapShift.y;
          const top = text.offsetTop + text.offsetHeight;
          const bottom = hint ? hint.offsetTop : stage.clientHeight;
          const back = 1 - open;
          tx = (sr.width / 2 - cx) * back;
          ty = ((top + bottom) / 2 - cy) * back;
        }
        if (!mobile || zoom > 0) this.lapShift = { x: 0, y: 0 }; else this.lapShift = { x: tx, y: ty };
        wrap.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
      }
      // aviso de rolar some assim que a pessoa começa a rolar
      if (hint) {
        if ((pinOn ? pr : -r.top / vh) > 0.02) hint.setAttribute('data-hidden', ''); else hint.removeAttribute('data-hidden');
      }
      const black = hero.querySelector<HTMLElement>('[data-blackout]');
      if (black) black.style.opacity = String(pinOn ? clamp((pr - 0.8) / 0.1) : 0);
    }

    // Foto do Sobre "endireita" conforme entra
    const photo = root.querySelector<HTMLElement>('[data-photo]');
    if (photo) {
      const r = photo.getBoundingClientRect();
      const p = reduce ? 1 : clamp((vh - r.top) / (vh * 0.8));
      photo.style.transform = 'translateY(' + ((1 - p) * 70) + 'px) rotate(' + (8 - 11 * p) + 'deg)';
    }

    // Menu: desce para baixo depois do hero e acende a seção atual
    if (this.nav) {
      const about = root.querySelector<HTMLElement>('#about');
      const down = about ? about.getBoundingClientRect().top < vh * 0.6 : false;
      if (down) this.nav.setAttribute('data-bottom', ''); else this.nav.removeAttribute('data-bottom');
      let current = '';
      ['about', 'work', 'certs', 'contact'].forEach((id) => {
        const el = root.querySelector<HTMLElement>('#' + id);
        if (el && el.getBoundingClientRect().top < vh * 0.45) current = id;
      });
      this.nav.querySelectorAll<HTMLElement>('[data-nav]').forEach((a) => {
        if (a.getAttribute('data-nav') === current) a.setAttribute('data-on', ''); else a.removeAttribute('data-on');
      });
    }
  }

  componentWillUnmount() {
    this.stopLoops();
    clearTimeout(this.typeTimer);
    clearTimeout(this.copyTimer);
    clearInterval(this.certTimer);
    this.cleanups.forEach((fn: () => void) => fn());
    this.cleanups = [];
  }

  renderVals() {
    const a11yOpts = this.a11yData.map((o) => ({
      id: 'a11y-' + o.key,
      name: o.name,
      desc: o.desc,
      on: this.state[o.key as keyof State] ? 'true' : 'false',
      toggle: () => this.setState({ [o.key]: !this.state[o.key as keyof State] } as Partial<State>)
    }));
    const accent = this.props.accent ?? '#67b25f';
    const f = this.state.filter;
    const tabs = this.tabData.map((t) => {
      const on = t.id === f;
      return {
        label: t.label, count: t.count, active: on ? 'true' : 'false',
        bg: on ? '#FAFAFA' : '#141416', fg: on ? '#09090B' : '#A1A1AA', line: on ? '#FAFAFA' : '#27272A',
        pick: () => this.setState({ filter: t.id })
      };
    });

    const themes = {
      dark: { bg: '#1C1C1F', fg: '#FAFAFA', line: '#3F3F46', dot: '#FAFAFA' },
      paper: { bg: '#EDEDEB', fg: '#18181B', line: '#B4B4AE', dot: '#E4E4E7' },
      accent: { bg: accent, fg: '#09090B', line: 'rgba(9,9,11,.35)', dot: accent }
    };
    const n = this.certData.length;
    const idx = this.state.certIdx;
    const certs = this.certData.map((cd, i) => {
      let o = i - idx;
      if (o > n / 2) o -= n;
      if (o < -n / 2) o += n;
      const a = Math.abs(o);
      const th = themes[cd.theme as keyof typeof themes];
      return {
        title: cd.title, issuer: cd.issuer, year: cd.year, kind: cd.kind, mono: cd.mono,
        img: cd.img || '', hasImg: !!cd.img, ar: cd.ar || '380 / 268', alt: 'Certificado ' + cd.title + ', ' + cd.issuer + ', ' + cd.year,
        bg: th.bg, fg: th.fg, line: th.line,
        tf: 'translateX(' + (o * 58) + '%) translateZ(' + (-a * 180) + 'px) rotateY(' + (o * -28) + 'deg)',
        op: a > 2 ? 0 : 1 - a * 0.25,
        z: 10 - a,
        active: o === 0 ? 'true' : 'false',
        aria: cd.title + ', ' + cd.issuer + ', ' + cd.year + (cd.img && o === 0 ? '. Abrir certificado em tamanho maior' : ''),
        pick: () => { if (o !== 0) this.goCert(o, true); else if (cd.img) this.setState({ certView: i }); }
      };
    });
    const act = this.certData[idx];
    const lb = this.state.certView >= 0 ? this.certData[this.state.certView] : null;

    const subjects = this.subjectList.map((label) => {
      const on = this.state.subject === label;
      return {
        label: label, active: on ? 'true' : 'false',
        bg: on ? '#FAFAFA' : 'transparent', fg: on ? '#09090B' : '#D4D4D8', line: on ? '#FAFAFA' : '#3F3F46',
        pick: () => this.setState({ subject: label })
      };
    });

    return {
      accent: accent,
      heroWord: this.state.heroWord,
      a11yOpen: (this.state.a11yOpen ? 'true' : 'false') as 'true' | 'false',
      a11yShow: this.state.a11yOpen,
      a11yOpts,
      toggleA11y: this.toggleA11y,
      resetA11y: this.resetA11y,
      setCur: this.setCur,
      tabs: tabs,
      // por enquanto só o projeto da Evoluir aparece; troque para true para trazer os outros de volta
      showTabs: false,
      show1: false,
      show2: false,
      show3: false,
      show4: true,
      evoShowSite: this.state.evoTab === 'site',
      evoShowId: this.state.evoTab === 'id',
      evoSiteOn: (this.state.evoTab === 'site' ? 'true' : 'false') as 'true' | 'false',
      evoIdOn: (this.state.evoTab === 'id' ? 'true' : 'false') as 'true' | 'false',
      evoMeta: this.state.evoTab === 'site' ? 'passe o mouse para rolar' : 'manual · 8 pranchas',
      evoSite: () => this.setState({ evoTab: 'site' }),
      idvX: (-1440 * this.state.idvPage) + 'px',
      idvLabel: this.idvNames[this.state.idvPage],
      idvPrev: () => this.setState({ idvPage: (this.state.idvPage + 7) % 8 }),
      idvNext: () => this.setState({ idvPage: (this.state.idvPage + 1) % 8 }),
      idvDots: this.idvNames.map((nm, i) => ({ label: 'Prancha ' + nm, on: i === this.state.idvPage ? 'true' : 'false', pick: () => this.setState({ idvPage: i }) })),
      evoId: () => this.setState({ evoTab: 'id' }),
      certs: certs,
      certActive: act.title + ' · ' + act.issuer,
      certMono: act.mono,
      certDot: themes[act.theme as keyof typeof themes].dot,
      certMeta: String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') + ' · ' + act.issuer + ' · ' + act.year + ' · ' + act.kind,
      lbOpen: this.state.certView >= 0,
      lbImg: lb ? lb.img : '',
      lbAlt: lb ? 'Certificado ' + lb.title + ', ' + lb.issuer + ', ' + lb.year : '',
      lbTitle: lb ? lb.title : '',
      lbMeta: lb ? lb.issuer + ' · ' + lb.year + ' · ' + lb.kind : '',
      lbClose: () => this.setState({ certView: -1 }),
      certOpen: () => { if (act.img) this.setState({ certView: idx }); },
      certPrev: this.certPrev,
      certNext: this.certNext,
      subjects: subjects,
      copyLabel: this.state.copyLabel,
      copyBg: this.state.copyLabel === 'Copiado!' ? accent : '#FAFAFA',
      copyEmail: this.copyEmail,
      sendMail: this.sendMail,
      setRoot: this.setRoot,
      setNav: this.setNav
    };
  }
}
