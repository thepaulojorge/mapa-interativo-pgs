// ── ELEMENTOS DA PÁGINA ───────────────────────────────────────
const campoBusca = document.getElementById('busca');
const filtroDia  = document.getElementById('filtroDia');
const btnLocal   = document.getElementById('btnLocal');
const statusEl   = document.getElementById('status');
const listaEl    = document.getElementById('lista');
const moldeCard  = document.getElementById('moldeCard');
const moldeBalao = document.getElementById('moldeBalao');
const tiposEl    = document.getElementById('tipos');

// ── ESTADO ────────────────────────────────────────────────────
let posicaoUsuario = null;  // { lat, lng } depois que a pessoa permite
let marcadorUsuario = null;
let tipoAtivo = '';         // '' mostra todos os tipos
let pgAtivo = null;         // id do PG selecionado
const marcadores = {};      // guarda o marcador de cada PG pelo id

// ── 1. MAPA ───────────────────────────────────────────────────
const mapa = L.map('mapa');

// Fornecedor das imagens do mapa. O tema escuro é aplicado no style.css
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  maxZoom: 19
}).addTo(mapa);

// Enquadra todos os PGs na tela
mapa.fitBounds(pgs.map(pg => [pg.lat, pg.lng]), { padding: [50, 50], maxZoom: 15 });

// Ponto colorido: a cor vem do tipo do PG
function iconePG(pg, ativo) {
  return L.divIcon({
    className: ativo ? 'ponto ativo' : 'ponto',
    html: `<span style="--cor: ${tipoDe(pg).cor}"></span>`,
    iconSize: [36, 36],  // área de toque, maior que o ponto visível
    popupAnchor: [0, -10]
  });
}

// ── 2. FUNÇÕES DE APOIO ───────────────────────────────────────
function linkWhatsApp(pg) {
  const msg = `Olá, ${pg.responsavel}! Vi o ${pg.nome} no mapa e gostaria de participar.`;
  return `https://wa.me/${pg.whatsapp}?text=${encodeURIComponent(msg)}`;
}

// Acha o tipo (nome e cor) de um PG
function tipoDe(pg) {
  return tipos.find(tipo => tipo.id === pg.tipo);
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
function criarBalao(pg) {
  const balao = moldeBalao.content.cloneNode(true).querySelector('.balao');
  preencherEtiqueta(balao.querySelector('.etiqueta'), pg);
  balao.querySelector('.balao-bairro').textContent = pg.bairro;
  balao.querySelector('.balao-nome').textContent = pg.nome;
  balao.querySelector('.balao-dia').textContent = diaPorExtenso(pg);
  balao.querySelector('.balao-hora').textContent = `às ${horaPorExtenso(pg)}`;
  balao.querySelector('.btn-whats').href = linkWhatsApp(pg);
  return balao;
}

pgs.forEach(pg => {
  const marcador = L.marker([pg.lat, pg.lng], { icon: iconePG(pg, false), alt: pg.nome, title: pg.nome });
  marcador.bindPopup(criarBalao(pg), { minWidth: 260, maxWidth: 280 });
  marcador.on('popupopen', () => destacar(pg.id));
  marcador.on('popupclose', () => destacar(null));
  marcadores[pg.id] = marcador;
});

// Aumenta o ponto e contorna o card do PG selecionado
function destacar(id) {
  pgAtivo = id;
  pgs.forEach(pg => marcadores[pg.id].setIcon(iconePG(pg, pg.id === id)));
  document.querySelectorAll('.card').forEach(card => {
    card.classList.toggle('ativo', Number(card.dataset.id) === id);
  });
}

// ── 4. LISTA ──────────────────────────────────────────────────
function criarCard(pg) {
  const card = moldeCard.content.cloneNode(true).querySelector('.card');
  card.dataset.id = pg.id;
  card.classList.toggle('ativo', pg.id === pgAtivo);

  preencherEtiqueta(card.querySelector('.etiqueta'), pg);
  card.querySelector('.card-nome').textContent = pg.nome;
  card.querySelector('.card-quando').textContent = `${diaPorExtenso(pg)}, às ${horaPorExtenso(pg)}`;
  card.querySelector('.card-info').textContent = `${pg.bairro}, com ${pg.responsavel}`;
  card.querySelector('.btn-whats').href = linkWhatsApp(pg);

  if (posicaoUsuario) {
    card.querySelector('.card-distancia').textContent = formatarDistancia(distanciaAte(pg));
  }

  card.querySelector('.btn-mapa').addEventListener('click', () => {
    mapa.setView([pg.lat, pg.lng], 15, { animate: false });
    marcadores[pg.id].openPopup();
    // No celular o mapa fica acima da lista, então rola até ele
    document.getElementById('mapa').scrollIntoView({ block: 'nearest' });
  });

  return card;
}

// ── 5. FILTRAR E DESENHAR ─────────────────────────────────────
function atualizar() {
  const termo = normalizar(campoBusca.value);
  const dia = filtroDia.value;

  const visiveis = pgs.filter(pg => {
    const texto = normalizar(`${pg.nome} ${pg.responsavel} ${pg.bairro}`);
    return texto.includes(termo)
      && (dia === '' || pg.dia === dia)
      && (tipoAtivo === '' || pg.tipo === tipoAtivo);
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

  if (visiveis.length === 0) {
    statusEl.textContent = 'Nenhum PG encontrado. Tente outro tipo, outro dia ou limpe a busca.';
  } else {
    const total = visiveis.length === 1 ? '1 PG encontrado' : `${visiveis.length} PGs encontrados`;
    statusEl.textContent = posicaoUsuario ? `${total}, do mais perto ao mais longe` : total;
  }
}

// ── 6. LOCALIZAÇÃO DA PESSOA ──────────────────────────────────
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
      mapa.fitBounds(L.latLngBounds(pontos), { padding: [60, 60], maxZoom: 15 });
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

// ── 7. INÍCIO ─────────────────────────────────────────────────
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
  const numero = document.createElement('strong');
  numero.textContent = total;
  botao.append(rotulo, numero);

  botao.addEventListener('click', () => {
    tipoAtivo = id;
    tiposEl.querySelectorAll('.tipo').forEach(b => b.setAttribute('aria-pressed', b === botao));
    atualizar();
  });

  tiposEl.append(botao);
}

criarBotaoTipo('', 'Todos os PGs', '#ffffff', pgs.length);
tipos.forEach(tipo => {
  const total = pgs.filter(pg => pg.tipo === tipo.id).length;
  if (total > 0) criarBotaoTipo(tipo.id, tipo.nome, tipo.cor, total);
});

campoBusca.addEventListener('input', atualizar);
filtroDia.addEventListener('change', atualizar);
btnLocal.addEventListener('click', localizar);

atualizar();