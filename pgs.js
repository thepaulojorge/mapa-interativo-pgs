// ── TIPOS DE PG ───────────────────────────────────────────────
// Cada tipo tem um id (usado nos PGs abaixo), um nome e uma cor.
// Tipo sem nenhum PG não aparece no site.

// false esconde os tipos do menu, dos cards e das cores do mapa.
// Quando os tipos de todos os PGs estiverem certos, troque para true.
const mostrarTipos = false;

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
// lat/lng:  ponto no mapa. Dois PGs no mesmo endereço ficam com uma
//           pequena diferença, para um ponto não cobrir o outro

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
    endereco: "Rua Prefeito Sebastião Teixeira, 457",
    lat: -22.41528,
    lng: -42.96189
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
    endereco: "Avenida das Quaresmas, 121",
    lat: -22.45312,
    lng: -42.97377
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
    endereco: "Avenida Feliciano Sodré, 241",
    lat: -22.42136,
    lng: -42.97609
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
    endereco: "Rua Manoel José Lebrão, 457",
    lat: -22.40551,
    lng: -42.96279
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
    endereco: "Rua José Rebello, 393",
    lat: -22.40382,
    lng: -42.97828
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
    endereco: "Estrada Isaías Vidal, 880",
    lat: -22.38964,
    lng: -42.91045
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
    endereco: "Rua Antônio Rodrigues de Almeida, 275",
    lat: -22.39226,
    lng: -42.94655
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
    endereco: "Rua Manoel José Lebrão, 457",
    lat: -22.40551,
    lng: -42.96229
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
    endereco: "Rua Doutor Alípio de Miranda, 150",
    lat: -22.42919,
    lng: -42.98111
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
    endereco: "Avenida Presidente Roosevelt, 1512",
    lat: -22.40088,
    lng: -42.98031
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
    endereco: "Rua José Elias Zaquem, 601",
    lat: -22.42049,
    lng: -42.98142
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
    endereco: "Rua Ernesto Silveira, 460",
    lat: -22.43252,
    lng: -42.97585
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
    endereco: "Rua Engenheiro Obed Cardoso, 109",
    lat: -22.44140,
    lng: -42.98919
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
    endereco: "Rua Manoel Carreiro de Mello, 571",
    lat: -22.42788,
    lng: -42.96149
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
    endereco: "Rua Jerônimo de Albuquerque",
    lat: -22.41185,
    lng: -42.98638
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
    endereco: "Rua Casemiro de Abreu, 116",
    lat: -22.44802,
    lng: -42.98046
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
    endereco: "Rua Olegário Bernardes, 150",
    lat: -22.41417,
    lng: -42.96864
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
    endereco: "Rua José Maria de Araújo Regadas, 138",
    lat: -22.40697,
    lng: -42.96119
  }
];