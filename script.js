// ── ELEMENTOS DA PÁGINA ───────────────────────────────────────
const campoBusca = document.getElementById('busca');
const filtroDia  = document.getElementById('filtroDia');
const btnLocal   = document.getElementById('btnLocal');
const statusEl   = document.getElementById('status');
const listaEl    = document.getElementById('lista');
const moldeCard  = document.getElementById('moldeCard');
const moldeBalao = document.getElementById('moldeBalao');
const tiposEl    = document.getElementById('tipos');
const btnTipos   = document.getElementById('btnTipos');
const avisoEl    = document.getElementById('aviso');

// ── ESTADO ────────────────────────────────────────────────────
let posicaoUsuario = null;  // { lat, lng } depois que a pessoa permite
let marcadorUsuario = null;
let tipoAtivo = '';         // '' mostra todos; 'favoritos' mostra só os salvos
let voltarFoco = null;      // quem recebe o foco quando o balão fecha
let pgAtivo = null;         // id do PG selecionado
const marcadores = {};      // guarda o marcador de cada PG pelo id

// O endereço com ?totem no final liga o modo totem (bloco 9)
const modoTotem = new URLSearchParams(location.search).has('totem');

// ── MEMÓRIA DO NAVEGADOR ──────────────────────────────────────
// O prefixo evita misturar com outros projetos do mesmo github.io.
// O try/catch cobre navegadores que bloqueiam o localStorage.
function salvar(chave, valor) {
  if (modoTotem) return; // o totem é de todos, então não guarda nada
  try { localStorage.setItem(`mapaPgs:${chave}`, JSON.stringify(valor)); } catch {}
}

function ler(chave, padrao) {
  if (modoTotem) return padrao;
  try { return JSON.parse(localStorage.getItem(`mapaPgs:${chave}`)) ?? padrao; } catch { return padrao; }
}

// Ignora favoritos de PGs que não existem mais
const favoritos = new Set(ler('favoritos', []).filter(id => pgs.some(pg => pg.id === id)));

// Respeita quem pediu menos movimento nas configurações do aparelho
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── 1. MAPA ───────────────────────────────────────────────────
const mapa = L.map('mapa', {
  zoomControl: false,
  zoomAnimation: !menosMovimento,
  fadeAnimation: !menosMovimento
});
L.control.zoom({ zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(mapa);

// Fornecedor das imagens do mapa. O tema escuro é aplicado no style.css
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  maxZoom: 19
}).addTo(mapa);

// Enquadra todos os PGs na tela
function enquadrarTodos() {
  mapa.fitBounds(pgs.map(pg => [pg.lat, pg.lng]), { padding: [50, 50], maxZoom: 15, animate: false });
}
enquadrarTodos();

// Ponto colorido: a cor vem do tipo do PG
function iconePG(pg, ativo) {
  return L.divIcon({
    className: `ponto${ativo ? ' ativo' : ''}${favoritos.has(pg.id) ? ' favorito' : ''}`,
    html: `<span aria-hidden="true" style="--cor: ${corDe(pg)}">${letraDe(tipoDe(pg))}</span>`,
    iconSize: [36, 36],  // área de toque, maior que o ponto visível
    popupAnchor: [0, -10]
  });
}

// ── 2. FUNÇÕES DE APOIO ───────────────────────────────────────
// Número do responsável ou, na falta dele, o da igreja
function numeroDe(pg) {
  return pg.whatsapp || whatsappIgreja;
}

function linkWhatsApp(pg) {
  // O número da igreja pode ser atendido por qualquer pessoa, então vai sem nome
  const saudacao = pg.whatsapp ? `Olá, ${pg.responsavel}!` : 'Olá!';
  const msg = `${saudacao} Vi o ${pg.nome} no mapa e gostaria de participar.`;
  return `https://wa.me/${numeroDe(pg)}?text=${encodeURIComponent(msg)}`;
}

// Acha o tipo (nome e cor) de um PG
function tipoDe(pg) {
  return tipos.find(tipo => tipo.id === pg.tipo);
}

// Cor do ponto no mapa: a do tipo ou, com os tipos escondidos, uma só para todos
function corDe(pg) {
  return mostrarTipos ? tipoDe(pg).cor : '#f7566e';
}

// Primeira letra do tipo. Ajuda quem não distingue bem as cores
function letraDe(tipo) {
  return tipo.nome[0];
}

// "Quarta-feira" vira "Toda quarta"; "Sábado" vira "Todo sábado"
function diaPorExtenso(pg) {
  const dia = pg.dia.replace('-feira', '').toLowerCase();
  const masculino = dia === 'sábado' || dia === 'domingo';
  return `${masculino ? 'Todo' : 'Toda'} ${dia}`;
}

// "19:30" vira "19h30"; "20:00" vira "20h"
function horaPorExtenso(pg) {
  return pg.horario.replace(':', 'h').replace('h00', 'h');
}

function preencherEtiqueta(el, pg) {
  el.textContent = tipoDe(pg).nome;
  el.style.setProperty('--cor', tipoDe(pg).cor);
}

let relogioAviso;
function avisar(texto) {
  avisoEl.textContent = texto;
  avisoEl.classList.add('visivel');
  clearTimeout(relogioAviso);
  relogioAviso = setTimeout(() => avisoEl.classList.remove('visivel'), 3500);
}

// "São Pedro" vira "sao pedro": a busca funciona com ou sem acento
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function distanciaAte(pg) {
  return mapa.distance(posicaoUsuario, [pg.lat, pg.lng]); // em metros
}

function formatarDistancia(metros) {
  return metros < 1000
    ? `${Math.round(metros)} m`
    : `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
}

// ── 3. MARCADORES E BALÕES ────────────────────────────────────
// Abre a rota no Google Maps, saindo de onde a pessoa está
function linkRota(pg) {
  const destino = `${pg.endereco}, ${pg.bairro}, Teresópolis - RJ`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`;
}

// O aria-label diz ao leitor de tela qual é o PG: sem ele, seriam
// vários links iguais, todos "Quero conhecer"
function prepararWhats(el, pg) {
  const link = el.querySelector('.btn-whats');
  link.hidden = !numeroDe(pg);
  if (link.hidden) return;
  link.href = linkWhatsApp(pg);
  link.setAttribute('aria-label', `Quero conhecer: ${pg.nome}, abre o WhatsApp`);
}

// Mensagem mais curta: quanto menos texto, mais fácil de ler o QR code
function criarQR(pg) {
  const msg = encodeURIComponent(`Olá! Quero conhecer o ${pg.nome}.`);
  const qr = qrcode(0, 'M'); // 0 = tamanho automático, M = correção média
  qr.addData(`https://wa.me/${numeroDe(pg)}?text=${msg}`);
  qr.make();
  return qr.createSvgTag({ scalable: true, margin: 8, alt: { text: `QR code do WhatsApp do ${pg.nome}` } });
}

function criarBalao(pg) {
  const balao = moldeBalao.content.cloneNode(true).querySelector('.balao');
  preencherEtiqueta(balao.querySelector('.etiqueta'), pg);
  balao.querySelector('.balao-bairro').textContent = pg.bairro;
  balao.querySelector('.balao-nome').textContent = pg.nome;
  balao.querySelector('.balao-dia').textContent = diaPorExtenso(pg);
  balao.querySelector('.balao-hora').textContent = `às ${horaPorExtenso(pg)}`;
  balao.setAttribute('aria-label', pg.nome);
  prepararWhats(balao, pg);
  prepararFavorito(balao, pg);

  const btnCompartilhar = balao.querySelector('.btn-compartilhar');
  btnCompartilhar.setAttribute('aria-label', `Compartilhar ${pg.nome}`);
  btnCompartilhar.title = 'Compartilhar';
  btnCompartilhar.addEventListener('click', () => compartilhar(pg));

  if (numeroDe(pg)) {
    balao.querySelector('.qr').innerHTML = criarQR(pg);
  } else {
    balao.querySelector('.balao-qr').hidden = true;
    balao.querySelector('.balao-aviso').textContent = 'Região aproximada. Contato em breve.';
  }

  if (pg.endereco) {
    balao.querySelector('.balao-aviso').textContent = `${pg.endereco}, ${pg.bairro}`;
    const rota = balao.querySelector('.btn-rota');
    rota.href = linkRota(pg);
    rota.setAttribute('aria-label', `Como chegar: ${pg.nome}, abre o Google Maps`);
    rota.hidden = false;
    // Sem WhatsApp, "Como chegar" ocupa o lugar do botão principal
    if (!numeroDe(pg)) balao.querySelector('.balao-acoes').prepend(rota);
  }
  return balao;
}

pgs.forEach(pg => {
  const marcador = L.marker([pg.lat, pg.lng], { icon: iconePG(pg, false), alt: pg.nome, title: pg.nome });
  marcador.bindPopup(() => criarBalao(pg), { minWidth: 240, maxWidth: Math.min(280, innerWidth - 60) });

  marcador.on('popupopen', evento => {
    destacar(pg.id);
    const el = evento.popup.getElement();
    el.querySelector('.leaflet-popup-close-button').setAttribute('aria-label', 'Fechar');
    // Leva o foco para o balão, para o leitor de tela anunciar o PG
    if (!voltarFoco) voltarFoco = marcador.getElement();
    el.querySelector('.balao').focus({ preventScroll: true });
  });

  marcador.on('popupclose', evento => {
    destacar(null);
    // Devolve o foco para onde a pessoa estava, se ela ainda estava no balão
    if (evento.popup.getElement().contains(document.activeElement)) {
      voltarFoco?.focus({ preventScroll: true });
    }
    voltarFoco = null;
  });

  marcadores[pg.id] = marcador;
});

// Esc fecha o balão e o menu de tipos, de qualquer lugar da página
document.addEventListener('keydown', evento => {
  if (evento.key !== 'Escape') return;
  mapa.closePopup();
  if (!tiposEl.hidden) {
    abrirTipos(false);
    btnTipos.focus();
  }
});

// Aumenta o ponto e contorna o card do PG selecionado
function destacar(id) {
  pgAtivo = id;
  pgs.forEach(pg => marcadores[pg.id].setIcon(iconePG(pg, pg.id === id)));
  document.querySelectorAll('.card').forEach(card => {
    card.classList.toggle('ativo', Number(card.dataset.id) === id);
  });
}

// ── 4. FAVORITOS E COMPARTILHAR ───────────────────────────────
function prepararFavorito(el, pg) {
  const botao = el.querySelector('.btn-fav');
  botao.dataset.id = pg.id;
  botao.setAttribute('aria-label', `Favoritar ${pg.nome}`);
  botao.title = 'Favoritar';
  botao.setAttribute('aria-pressed', favoritos.has(pg.id));
  botao.addEventListener('click', () => alternarFavorito(pg));
}

function alternarFavorito(pg) {
  const salvo = !favoritos.has(pg.id);
  if (salvo) favoritos.add(pg.id);
  else favoritos.delete(pg.id);
  salvar('favoritos', [...favoritos]);

  // Atualiza a estrela do card e a do balão sem redesenhar tudo
  document.querySelectorAll(`.btn-fav[data-id="${pg.id}"]`)
    .forEach(botao => botao.setAttribute('aria-pressed', salvo));
  marcadores[pg.id].setIcon(iconePG(pg, pg.id === pgAtivo));
  contarFavoritos();
  avisar(salvo ? `${pg.nome} salvo nos favoritos` : `${pg.nome} saiu dos favoritos`);

  // Na aba de favoritos, o PG desmarcado some da lista
  if (tipoAtivo === 'favoritos') {
    atualizar();
    btnTipos.focus({ preventScroll: true });
  }
}

function contarFavoritos() {
  tiposEl.querySelector('.tipo-favoritos strong').textContent =
    pgs.filter(pg => favoritos.has(pg.id)).length;
  mostrarTipoAtual();
}

async function compartilhar(pg) {
  const url = location.origin + location.pathname;
  const texto = `${pg.nome}${mostrarTipos ? ` (${tipoDe(pg).nome})` : ''}: ${diaPorExtenso(pg).toLowerCase()}, às ${horaPorExtenso(pg)}, bairro ${pg.bairro}. Veja no mapa:`;

  try {
    if (navigator.share) {
      await navigator.share({ title: pg.nome, text: texto, url }); // menu do aparelho
    } else {
      await navigator.clipboard.writeText(`${texto} ${url}`);
      avisar('Texto copiado. Agora é só colar na conversa.');
    }
  } catch (erro) {
    // AbortError é a pessoa fechando o menu, não um problema
    if (erro.name !== 'AbortError') avisar('Não consegui compartilhar. Copie o endereço do site.');
  }
}

// ── 5. LISTA ──────────────────────────────────────────────────
function criarCard(pg) {
  const card = moldeCard.content.cloneNode(true).querySelector('.card');
  card.dataset.id = pg.id;
  card.classList.toggle('ativo', pg.id === pgAtivo);

  preencherEtiqueta(card.querySelector('.etiqueta'), pg);
  card.querySelector('.card-nome').textContent = pg.nome;
  card.querySelector('.card-quando').textContent = `${diaPorExtenso(pg)}, às ${horaPorExtenso(pg)}`;
  card.querySelector('.card-info').textContent = `${pg.bairro}, com ${pg.responsavel}`;
  prepararWhats(card, pg);
  prepararFavorito(card, pg);

  if (posicaoUsuario) {
    card.querySelector('.card-distancia').textContent = formatarDistancia(distanciaAte(pg));
  }

  const btnMapa = card.querySelector('.btn-mapa');
  btnMapa.setAttribute('aria-label', `Ver no mapa: ${pg.nome}`);
  btnMapa.addEventListener('click', () => {
    mapa.closePopup();
    voltarFoco = btnMapa;
    mapa.setView([pg.lat, pg.lng], 15, { animate: false });
    marcadores[pg.id].openPopup();
    // No celular o mapa fica acima da lista, então rola até ele
    document.getElementById('mapa').scrollIntoView({ block: 'nearest' });
  });

  return card;
}

// ── 6. FILTRAR E DESENHAR ─────────────────────────────────────
function atualizar() {
  const termo = normalizar(campoBusca.value);
  const dia = filtroDia.value;

  const visiveis = pgs.filter(pg => {
    const texto = normalizar(`${pg.nome} ${pg.responsavel} ${pg.bairro}`);
    return texto.includes(termo)
      && (dia === '' || pg.dia === dia)
      && (tipoAtivo === '' || pg.tipo === tipoAtivo || (tipoAtivo === 'favoritos' && favoritos.has(pg.id)));
  });

  if (posicaoUsuario) {
    visiveis.sort((a, b) => distanciaAte(a) - distanciaAte(b));
  }

  listaEl.replaceChildren(...visiveis.map(criarCard));

  // Fecha o balão aberto se o PG dele saiu do filtro
  if (pgAtivo !== null && !visiveis.some(pg => pg.id === pgAtivo)) mapa.closePopup();

  // Mostra no mapa só os PGs que passaram no filtro
  pgs.forEach(pg => {
    if (visiveis.includes(pg)) marcadores[pg.id].addTo(mapa);
    else marcadores[pg.id].remove();
  });

  if (tipoAtivo === 'favoritos' && favoritos.size === 0) {
    statusEl.textContent = 'Você ainda não tem favoritos. Toque na estrela de um PG para salvar.';
  } else if (visiveis.length === 0) {
    statusEl.textContent = 'Nenhum PG encontrado. Tente outro tipo, outro dia ou limpe a busca.';
  } else {
    const total = visiveis.length === 1 ? '1 PG encontrado' : `${visiveis.length} PGs encontrados`;
    statusEl.textContent = posicaoUsuario ? `${total}, do mais perto ao mais longe` : total;
  }
}

// ── 7. LOCALIZAÇÃO DA PESSOA ──────────────────────────────────
function localizar() {
  if (!navigator.geolocation) {
    statusEl.textContent = 'Seu navegador não oferece localização.';
    return;
  }

  btnLocal.disabled = true;
  statusEl.textContent = 'Buscando sua localização…';

  navigator.geolocation.getCurrentPosition(
    pos => {
      btnLocal.disabled = false;
      posicaoUsuario = { lat: pos.coords.latitude, lng: pos.coords.longitude };

      if (marcadorUsuario) marcadorUsuario.remove();
      marcadorUsuario = L.circleMarker(posicaoUsuario, {
        radius: 9, color: '#ffffff', weight: 3, fillColor: '#2468d8', fillOpacity: 1
      }).addTo(mapa).bindTooltip('Você está aqui');

      atualizar();

      // Enquadra a pessoa e o PG mais próximo da lista atual
      const primeiro = listaEl.querySelector('.card');
      const pontos = [posicaoUsuario];
      if (primeiro) pontos.push(marcadores[primeiro.dataset.id].getLatLng());
      mapa.fitBounds(L.latLngBounds(pontos), { padding: [60, 60], maxZoom: 15, animate: !menosMovimento });
    },
    erro => {
      btnLocal.disabled = false;
      statusEl.textContent = erro.code === 1
        ? 'Localização bloqueada. Libere o acesso no navegador e tente de novo.'
        : 'Não consegui achar sua localização. Tente de novo.';
    },
    { timeout: 10000 }
  );
}

// ── 8. INÍCIO ─────────────────────────────────────────────────
// Cria só os dias que existem nos dados, na ordem da semana
const semana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
semana
  .filter(dia => pgs.some(pg => pg.dia === dia))
  .forEach(dia => filtroDia.add(new Option(dia, dia)));

// Números do topo. O Set elimina repetidos: 3 PGs no Alto contam como 1 bairro
document.getElementById('totalPgs').textContent = pgs.length;
document.getElementById('totalBairros').textContent = new Set(pgs.map(pg => pg.bairro)).size;
document.getElementById('totalDias').textContent = new Set(pgs.map(pg => pg.dia)).size;

// Botões de tipo, com a quantidade de PGs em cada um
function criarBotaoTipo(id, nome, cor, total) {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'tipo';
  botao.style.setProperty('--cor', cor);
  botao.setAttribute('aria-pressed', id === tipoAtivo);

  const rotulo = document.createElement('span');
  rotulo.textContent = nome;
  botao.dataset.letra = id === '' ? '' : nome[0]; // usada pelo CSS na opção "Letras nos pontos"
  const numero = document.createElement('strong');
  numero.textContent = total;
  botao.append(rotulo, numero);

  botao.addEventListener('click', () => {
    escolherTipo(botao, id);
    btnTipos.focus(); // a lista fechou, então o foco volta para o menu
  });

  tiposEl.append(botao);
  return botao;
}

function escolherTipo(botao, id) {
  tipoAtivo = id;
  tiposEl.querySelectorAll('.tipo').forEach(b => b.setAttribute('aria-pressed', b === botao));
  mostrarTipoAtual();
  abrirTipos(false);
  atualizar();
}

// Abre ou fecha a lista de tipos
function abrirTipos(aberto) {
  tiposEl.hidden = !aberto;
  btnTipos.setAttribute('aria-expanded', aberto);
}

// Copia o tipo escolhido (cor, nome e quantidade) para o botão do menu
function mostrarTipoAtual() {
  const atual = tiposEl.querySelector('[aria-pressed="true"]');
  btnTipos.replaceChildren(...atual.cloneNode(true).children);
  btnTipos.style.setProperty('--cor', atual.style.getPropertyValue('--cor'));
  btnTipos.dataset.letra = atual.dataset.letra;
  btnTipos.classList.toggle('tipo-favoritos', atual.classList.contains('tipo-favoritos'));
}

btnTipos.addEventListener('click', () => abrirTipos(tiposEl.hidden));

const botaoTodos = criarBotaoTipo('', 'Todos os PGs', '#ffffff', pgs.length);
criarBotaoTipo('favoritos', 'Meus favoritos', '#ffd24d', 0).classList.add('tipo-favoritos');
contarFavoritos();
if (mostrarTipos) tipos.forEach(tipo => {
  const total = pgs.filter(pg => pg.tipo === tipo.id).length;
  if (total > 0) criarBotaoTipo(tipo.id, tipo.nome, tipo.cor, total);
});

campoBusca.addEventListener('input', atualizar);
filtroDia.addEventListener('change', atualizar);
btnLocal.addEventListener('click', localizar);

atualizar();

// ── 9. ACESSIBILIDADE E MODO TOTEM ────────────────────────────
const btnAcesso    = document.getElementById('btnAcesso');
const opcoesAcesso = document.getElementById('opcoesAcesso');
const opContraste  = document.getElementById('opContraste');
const opLetras     = document.getElementById('opLetras');
const raiz         = document.documentElement; // a tag <html>

btnAcesso.addEventListener('click', () => {
  opcoesAcesso.hidden = !opcoesAcesso.hidden;
  btnAcesso.setAttribute('aria-expanded', !opcoesAcesso.hidden);
});

// O JS só liga as opções no <html>; quem muda o visual é o style.css
function aplicarAcesso({ texto, contraste, letras }) {
  raiz.dataset.texto = texto;
  raiz.classList.toggle('contraste', contraste);
  raiz.classList.toggle('letras', letras && mostrarTipos);
  raiz.classList.toggle('sem-tipos', !mostrarTipos);

  document.querySelector(`input[name="texto"][value="${texto}"]`).checked = true;
  opContraste.checked = contraste;
  opLetras.checked = letras;

  mapa.invalidateSize(); // avisa o Leaflet que o espaço do mapa pode ter mudado
}

opcoesAcesso.addEventListener('change', () => {
  const escolhas = {
    texto: document.querySelector('input[name="texto"]:checked').value,
    contraste: opContraste.checked,
    letras: opLetras.checked
  };
  aplicarAcesso(escolhas);
  salvar('acesso', escolhas);
});

const acessoPadrao = { texto: modoTotem ? 'grande' : 'normal', contraste: false, letras: false };
aplicarAcesso({ ...acessoPadrao, ...ler('acesso', {}) });

// No totem, volta ao início depois de 60 segundos sem ninguém mexer
if (modoTotem) {
  raiz.classList.add('totem');

  const voltarAoInicio = () => {
    mapa.closePopup();
    campoBusca.value = '';
    filtroDia.value = '';
    posicaoUsuario = null;
    marcadorUsuario?.remove();
    opcoesAcesso.hidden = true;
    btnAcesso.setAttribute('aria-expanded', false);
    aplicarAcesso(acessoPadrao);
    escolherTipo(botaoTodos, '');
    enquadrarTodos();
    scrollTo(0, 0);
  };

  let relogio;
  const reiniciarRelogio = () => {
    clearTimeout(relogio);
    relogio = setTimeout(voltarAoInicio, 60000);
  };
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'scroll'].forEach(evento => addEventListener(evento, reiniciarRelogio, { passive: true }));
  reiniciarRelogio();
}