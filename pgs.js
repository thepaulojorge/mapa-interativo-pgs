// ── TIPOS DE PG ───────────────────────────────────────────────
// Cada tipo tem um id (usado nos PGs abaixo), um nome e uma cor.
// Tipo sem nenhum PG não aparece no site.

const tipos = [
  { id: "todos",        nome: "Para todos",   cor: "#ffffff" },
  { id: "casais",       nome: "Casais",       cor: "#ffa04d" },
  { id: "mulheres",     nome: "Mulheres",     cor: "#ff74b5" },
  { id: "homens",       nome: "Homens",       cor: "#a996ff" },
  { id: "jovens",       nome: "Jovens",       cor: "#b9ec4a" },
  { id: "adolescentes", nome: "Adolescentes", cor: "#4fcbff" }
];

// ── CONTATO ───────────────────────────────────────────────────
// Número único da igreja, usado nos PGs que estão sem whatsapp próprio.
// Formato: 55 + DDD + número, só dígitos. Vazio = sem botão de contato.
const whatsappIgreja = "";

// ── DADOS DOS PGs ─────────────────────────────────────────────
// Este arquivo é público: tudo o que estiver aqui, qualquer pessoa vê.
//
// tipo:     um dos ids da lista de tipos acima
// whatsapp: número do responsável, ou "" para usar o da igreja
// endereco: rua e número, só com o ok do líder para o site aberto.
//           Vazio = mostra só a região. Ex.: "Rua Tal, 123"
// lat/lng:  região do bairro. PGs do mesmo bairro foram espalhados em
//           volta do centro dele, sem relação com o endereço real

const pgs = [
  {
    id: 101,
    nome: "PGM Ágape",
    responsavel: "Erik",
    bairro: "Várzea",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:00",
    whatsapp: "",
    endereco: "",
    lat: -22.4132,
    lng: -42.9660
  },
  {
    id: 102,
    nome: "PGM Carlos Guinle",
    responsavel: "Robson",
    bairro: "Carlos Guinle",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4528,
    lng: -42.9704
  },
  {
    id: 103,
    nome: "PGM Casa",
    responsavel: "Marcus Vinícius",
    bairro: "Várzea",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4110,
    lng: -42.9686
  },
  {
    id: 104,
    nome: "PGM de Adolescentes",
    responsavel: "Marcus Vinícius",
    bairro: "Várzea",
    tipo: "adolescentes",
    dia: "Quarta-feira",
    horario: "18:00",
    whatsapp: "",
    endereco: "",
    lat: -22.4119,
    lng: -42.9720
  },
  {
    id: 105,
    nome: "PGM DNA",
    responsavel: "Adriano",
    bairro: "Barra do Imbuí",
    tipo: "todos",
    dia: "Sexta-feira",
    horario: "20:00",
    whatsapp: "",
    endereco: "",
    lat: -22.3993,
    lng: -42.9747
  },
  {
    id: 106,
    nome: "PGM Entre Nós (Albuquerque)",
    responsavel: "Eduardo",
    bairro: "Albuquerque",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.3883,
    lng: -42.9030
  },
  {
    id: 107,
    nome: "PGM Entre Nós (Prata)",
    responsavel: "Carlos",
    bairro: "Prata",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.3868,
    lng: -42.9527
  },
  {
    id: 108,
    nome: "PGM Homens de Oração",
    responsavel: "Gelson",
    bairro: "Várzea",
    tipo: "homens",
    dia: "Quinta-feira",
    horario: "19:00",
    whatsapp: "",
    endereco: "",
    lat: -22.4150,
    lng: -42.9728
  },
  {
    id: 109,
    nome: "PGM Juntos a Mesa",
    responsavel: "Luiz Felipe",
    bairro: "Taumaturgo",
    tipo: "todos",
    dia: "Sexta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4303,
    lng: -42.9836
  },
  {
    id: 110,
    nome: "PGM Kairós",
    responsavel: "Anderson",
    bairro: "Barra do Imbuí",
    tipo: "todos",
    dia: "Terça-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4011,
    lng: -42.9815
  },
  {
    id: 111,
    nome: "PGM Mulheres Únicas",
    responsavel: "Hilda Katia",
    bairro: "Várzea",
    tipo: "mulheres",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4172,
    lng: -42.9702
  },
  {
    id: 112,
    nome: "PGM Morada",
    responsavel: "Glaucia",
    bairro: "Nossa Senhora de Fátima",
    tipo: "todos",
    dia: "Segunda-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4347,
    lng: -42.9726
  },
  {
    id: 113,
    nome: "PGM Parque Ingá",
    responsavel: "Adriana",
    bairro: "Parque do Ingá",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4398,
    lng: -42.9891
  },
  {
    id: 114,
    nome: "PGM Perseverança",
    responsavel: "Oraci",
    bairro: "São Pedro",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4293,
    lng: -42.9663
  },
  {
    id: 115,
    nome: "PGM Restaurando Vidas",
    responsavel: "Paulo Sérgio",
    bairro: "Pimenteiras",
    tipo: "todos",
    dia: "Terça-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4116,
    lng: -42.9861
  },
  {
    id: 116,
    nome: "PGM Talmidim",
    responsavel: "Davi",
    bairro: "Comary",
    tipo: "todos",
    dia: "Sexta-feira",
    horario: "21:00",
    whatsapp: "",
    endereco: "",
    lat: -22.4521,
    lng: -42.9808
  },
  {
    id: 117,
    nome: "PGM Tribo de Israel",
    responsavel: "Cleide",
    bairro: "Várzea",
    tipo: "todos",
    dia: "Terça-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4163,
    lng: -42.9668
  },
  {
    id: 118,
    nome: "PGM Unidos em Cristo",
    responsavel: "Pedro Luiz",
    bairro: "Tijuca",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "",
    endereco: "",
    lat: -22.4183,
    lng: -42.9563
  }
];