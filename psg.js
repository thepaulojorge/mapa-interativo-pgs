// ── TIPOS DE PG ───────────────────────────────────────────────
// Cada tipo tem um id (usado nos PGs abaixo), um nome e uma cor.
// Os tipos são exemplos: deixe só os que existem na igreja.

const tipos = [
  { id: "todos",        nome: "Para todos",   cor: "#ffffff" },
  { id: "casais",       nome: "Casais",       cor: "#ffa04d" },
  { id: "mulheres",     nome: "Mulheres",     cor: "#ff74b5" },
  { id: "homens",       nome: "Homens",       cor: "#a996ff" },
  { id: "jovens",       nome: "Jovens",       cor: "#b9ec4a" },
  { id: "adolescentes", nome: "Adolescentes", cor: "#4fcbff" }
];

// ── DADOS DOS PGs ─────────────────────────────────────────────
// TODOS OS DADOS ABAIXO SÃO FICTÍCIOS. Troque pelos reais depois.
//
// tipo:     um dos ids da lista de tipos acima
// whatsapp: 55 + DDD + número, só dígitos (ex.: 55 21 9XXXX-XXXX)
// lat/lng:  ponto aproximado do bairro, não o endereço exato da casa

const pgs = [
  {
    id: 1,
    nome: "PG Esperança",
    responsavel: "João",
    bairro: "Várzea",
    tipo: "todos",
    dia: "Quarta-feira",
    horario: "19:30",
    whatsapp: "5521000000000",
    lat: -22.4141,
    lng: -42.9694
  },
  {
    id: 2,
    nome: "PG Videira",
    responsavel: "Marta",
    bairro: "Alto",
    tipo: "mulheres",
    dia: "Terça-feira",
    horario: "20:00",
    whatsapp: "5521000000000",
    lat: -22.4405,
    lng: -42.9788
  },
  {
    id: 3,
    nome: "PG Farol",
    responsavel: "André",
    bairro: "Tijuca",
    tipo: "jovens",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "5521000000000",
    lat: -22.4183,
    lng: -42.9563
  },
  {
    id: 4,
    nome: "PG Betânia",
    responsavel: "Lúcia",
    bairro: "São Pedro",
    tipo: "casais",
    dia: "Sábado",
    horario: "18:00",
    whatsapp: "5521000000000",
    lat: -22.4293,
    lng: -42.9663
  },
  {
    id: 5,
    nome: "PG Rocha",
    responsavel: "Marcos",
    bairro: "Alto",
    tipo: "homens",
    dia: "Segunda-feira",
    horario: "20:00",
    whatsapp: "5521000000000",
    lat: -22.444,
    lng: -42.9805
  },
  {
    id: 6,
    nome: "PG Semente",
    responsavel: "Bia",
    bairro: "Várzea",
    tipo: "adolescentes",
    dia: "Sábado",
    horario: "16:00",
    whatsapp: "5521000000000",
    lat: -22.417,
    lng: -42.9712
  },
  {
    id: 7,
    nome: "PG Aliança",
    responsavel: "Renato",
    bairro: "Bom Retiro",
    tipo: "casais",
    dia: "Sexta-feira",
    horario: "20:00",
    whatsapp: "5521000000000",
    lat: -22.4238,
    lng: -42.9578
  },
  {
    id: 8,
    nome: "PG Caminho",
    responsavel: "Sônia",
    bairro: "São Pedro",
    tipo: "todos",
    dia: "Quinta-feira",
    horario: "19:30",
    whatsapp: "5521000000000",
    lat: -22.432,
    lng: -42.964
  }
];