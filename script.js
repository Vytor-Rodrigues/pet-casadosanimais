/* =========================================================
   Casa dos Animais — comportamento da página
   (modelo para clínicas veterinárias e pet shops)
   ========================================================= */

/* ---------- DADOS DA CLÍNICA: edite aqui ----------
   Enquanto um campo estiver vazio, a página esconde o que depende dele
   (mapa, "aberta agora") e os botões de contato levam para a seção Contato. */
const LOJA = {
  // Só há telefone fixo no Google: os botões ligam para a clínica.
  // WhatsApp com DDI + DDD, só dígitos (ex.: '5551999998888')
  whatsapp: '5551998083493',
  // Telefone para ligar, com DDI (ex.: '+555133334444'). Usado se não houver WhatsApp.
  telefone: '+5551998083493',
  // Endereço completo, usado no mapa e no link "Como chegar"
  // (só o endereço: com o nome junto, o Google às vezes não acha o lugar)
  mapa: 'Rua Washington Luiz, 700 - Centro Histórico, Porto Alegre - RS, 90010-460',
  // Horário por dia da semana (0 = domingo). Cada dia é uma lista de períodos [abre, fecha]
  // em horas decimais (13.5 = 13h30); null = fechado.
  horario: [
    null,                                        // domingo: fechado
    [[8, 18]], [[8, 18]], [[8, 18]], [[8, 18]], [[8, 18]],   // segunda a sexta
    [[8, 12]],                                   // sábado
  ],
};

/* ---------- SERVIÇOS ----------
   area: 'banho', 'tosa' ou 'cuidados' (são os filtros da página).
   destaque: aparece na faixa escura do topo (use 3). */
const AREAS = { banho: 'Banho', tosa: 'Tosa', cuidados: 'Cuidados' };
const SERVICOS = [
  { id: 'banho', nome: 'Banho', area: 'banho', destaque: true,
    desc: 'Banho com shampoo próprio para o tipo de pelo, secagem e escovação.',
    img: 'photo-1583534778255-5d67d3dcf95d', alt: 'Cachorro marrom molhado dentro da banheira' },
  { id: 'tosa-tesoura', nome: 'Tosa na tesoura', area: 'tosa', destaque: true,
    desc: 'Acabamento feito à mão, no formato que você combinar com a gente.',
    img: 'photo-1719464454959-9cf304ef4774', alt: 'Cachorrinho branco sendo tosado com tesoura' },
  { id: 'unhas', nome: 'Corte de unhas', area: 'cuidados', destaque: true,
    desc: 'Unhas aparadas no tamanho certo, com calma e sem sustos.',
    img: 'photo-1611173622933-91942d394b04', alt: 'Lulu da pomerânia enrolado numa toalha rosa' },
  { id: 'banho-escova', nome: 'Banho e escova', area: 'banho',
    desc: 'Banho completo com escovação caprichada, para tirar os pelos soltos.',
    img: 'photo-1528846104175-4fd300ee59da', alt: 'Homem escovando o pelo de um cachorro branco' },
  { id: 'hidratacao', nome: 'Hidratação', area: 'banho',
    desc: 'Tratamento para deixar o pelo macio, brilhante e mais fácil de pentear.',
    img: 'photo-1733964659477-35534815c626', alt: 'Cachorrinho branco enrolado numa toalha' },
  { id: 'secagem', nome: 'Secagem com toalha e secador', area: 'banho',
    desc: 'Secagem com calma, sem barulho demais, para o pet não se assustar.',
    img: 'photo-1592887302112-b87aca16ad2c', alt: 'Cachorro peludo enrolado numa toalha azul' },
  { id: 'tosa-maquina', nome: 'Tosa na máquina', area: 'tosa',
    desc: 'Pelo mais curto e fresquinho, ótimo para os dias quentes.',
    img: 'photo-1625277743460-43716b93507a', alt: 'Poodle preto tosado, de coleira amarela' },
  { id: 'tosa-higienica', nome: 'Tosa higiênica', area: 'tosa',
    desc: 'Aparo nas patinhas, barriga e partes íntimas, para manter tudo limpo.',
    img: 'photo-1652342516868-50eac8c9af0d', alt: 'Cachorrinho de pelo cacheado olhando para a câmera' },
  { id: 'tosa-raca', nome: 'Tosa da raça', area: 'tosa',
    desc: 'O corte característico da raça do seu pet, feito com capricho.',
    img: 'photo-1597603413826-cd1c06b05222', alt: 'Cachorrinho de pelo longo, recém-penteado' },
  { id: 'ouvidos', nome: 'Limpeza de ouvidos', area: 'cuidados',
    desc: 'Ouvidos limpinhos, com produto próprio e cuidado.',
    img: 'photo-1675430426271-d74b542f21e4', alt: 'Mulher segurando um cachorrinho branco embaixo de uma manta' },
  { id: 'dentes', nome: 'Escovação dos dentes', area: 'cuidados',
    desc: 'Escovação para ajudar a evitar o tártaro e o mau hálito.',
    img: 'photo-1581887936036-3f4f7f0b6679', alt: 'Cachorro de pelo longo deitado numa toalha azul' },
  { id: 'lacinho', nome: 'Perfume e lacinho', area: 'cuidados',
    desc: 'O toque final: perfuminho e lacinho ou gravatinha para sair bonito.',
    img: 'photo-1709777571247-39ad71a2d86e', alt: 'Cachorrinho branco de lacinho num fundo rosa' },
];

const temWhats = Boolean(LOJA.whatsapp);
const linkContato = (msg) => temWhats
  ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`
  : LOJA.telefone ? `tel:${LOJA.telefone}` : '#contato';
const alvoLink = temWhats ? ' target="_blank" rel="noopener"' : '';
const acaoAgendar = temWhats ? 'Agendar no WhatsApp' : LOJA.telefone ? 'Ligar e agendar' : 'Agendar na loja';

/* ---------- Cards ---------- */
const urlFoto = (s, w) => `https://images.unsplash.com/${s.img}?w=${w}&q=80&auto=format&fit=crop`;
const msgServico = (s) => `Olá! Gostaria de agendar ${s.nome.toLowerCase()} na Casa dos Animais.`;

function cardDestaque(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span></header>
      <img src="${urlFoto(s, 600)}" alt="${s.alt}" loading="lazy">
      <footer><span class="ref">${AREAS[s.area]}</span>
        <a class="mini" href="${linkContato(msgServico(s))}"${alvoLink}>Agendar ↗</a></footer>
    </article>`;
}

function cardGrade(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span><span class="ref">${AREAS[s.area]}</span></header>
      <img src="${urlFoto(s, 800)}" alt="${s.alt}" loading="lazy">
      <p class="desc">${s.desc}</p>
      <a class="zap" href="${linkContato(msgServico(s))}"${alvoLink}>
        ${acaoAgendar} <span aria-hidden="true">↗</span>
      </a>
    </article>`;
}

document.getElementById('destaques')
  .insertAdjacentHTML('afterbegin', SERVICOS.filter((s) => s.destaque).slice(0, 3).map(cardDestaque).join(''));

/* ---------- Grade de serviços ---------- */
const grade = document.getElementById('grade');
let filtroAtual = 'todos';

function renderGrade() {
  const lista = SERVICOS.filter((s) => filtroAtual === 'todos' || s.area === filtroAtual);
  grade.innerHTML = lista.map(cardGrade).join('');
}

function aplicarFiltro(f) {
  filtroAtual = f;
  document.querySelectorAll('[data-filtro]').forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.filtro === f));
  renderGrade();
}

document.querySelectorAll('[data-filtro]').forEach((b) =>
  b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));
document.querySelectorAll('[data-filtro-link]').forEach((a) =>
  a.addEventListener('click', () => aplicarFiltro(a.dataset.filtroLink)));

/* ---------- Links de contato e mapa ---------- */
document.querySelectorAll('[data-contato]').forEach((a) => {
  a.href = linkContato(a.dataset.contato);
  if (temWhats) { a.target = '_blank'; a.rel = 'noopener'; }
});
if (temWhats) {
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Fale no WhatsApp'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Agendar no WhatsApp'; });
} else if (LOJA.telefone) {
  // sem WhatsApp: os botões ligam, então o ícone do topo vira um telefone
  document.querySelectorAll('.btn-whats svg').forEach((svg) => {
    svg.innerHTML = '<path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.8a1 1 0 0 1-.3 1.2L9.5 8.8a11 11 0 0 0 5.7 5.7l1.2-1.5a1 1 0 0 1 1.2-.3l2.8 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1.5 1.5 0 0 1-1.5 1.2C10.6 18.6 5.4 13.4 5.4 5a1.5 1.5 0 0 1 1.2-1.5z"/>';
  });
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Ligar para a Casa'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Ligar e agendar'; });
}
const comoChegar = document.getElementById('como-chegar');
if (LOJA.mapa) {
  comoChegar.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapa)}`;
  const mapa = document.querySelector('.mapa');
  mapa.querySelector('iframe').src = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapa)}&output=embed`;
  mapa.hidden = false;
} else {
  comoChegar.hidden = true;
}

/* ---------- Aberta agora? (no horário de Porto Alegre) ---------- */
const fmtHora = (h) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
};

// Devolve { aberta, texto } para um dia da semana (0 = domingo) e uma hora decimal.
function calcularStatus(dia, agora) {
  const hoje = LOJA.horario[dia] || [];
  const periodo = hoje.find(([abre, fecha]) => agora >= abre && agora < fecha);
  if (periodo) return { aberta: true, texto: `Aberta agora · até as ${fmtHora(periodo[1])}` };

  // ainda abre hoje? (antes de abrir ou na pausa do almoço)
  const proximoHoje = hoje.find(([abre]) => abre > agora);
  if (proximoHoje) {
    const jaAbriu = hoje.some(([abre]) => abre <= agora);
    return {
      aberta: false,
      texto: jaAbriu
        ? `Pausa para almoço · reabre às ${fmtHora(proximoHoje[0])}`
        : `Fechada · abre hoje às ${fmtHora(proximoHoje[0])}`,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const periodos = LOJA.horario[d];
    if (!periodos || !periodos.length) continue;
    const quando = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
    return { aberta: false, texto: `Fechada · abre ${quando} às ${fmtHora(periodos[0][0])}` };
  }
  return { aberta: false, texto: 'Fechada' };
}

// atualiza todos os selos de status (o do topo e o do contato)
function statusLoja() {
  const selos = document.querySelectorAll('[data-aberto]');
  if (!LOJA.horario.length) { document.querySelectorAll('[data-status]').forEach((el) => { el.hidden = true; }); return; }
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (t) => partes.find((p) => p.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  const agora = Number(pega('hour')) + Number(pega('minute')) / 60;
  const { aberta, texto } = calcularStatus(dia, agora);
  selos.forEach((el) => { el.classList.toggle('aberta', aberta); el.textContent = texto; });
}
statusLoja();
setInterval(statusLoja, 60000);

/* ---------- Cabeçalho: fundo ao rolar + item ativo ---------- */
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('rolado', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const linksMenu = [...document.querySelectorAll('.menu a')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${en.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- Menu no celular ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const aberto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !aberto);
  toggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('aberto');
  }
});

/* ---------- Parallax leve na foto do topo ---------- */
const fotoHero = document.querySelector('.hero-foto');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let agendado = false;
function parallax() {
  agendado = false;
  if (semMovimento.matches) return;
  const y = Math.min(window.scrollY, 900);
  fotoHero.style.setProperty('--parallax', `${(y * 0.12).toFixed(1)}px`);
}
window.addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(parallax); }
}, { passive: true });

/* ---------- Revelar ao rolar ---------- */
const obsReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visto'); obsReveal.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => obsReveal.observe(el));

/* ---------- Início ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
renderGrade();
