# Mapa de PGs

Mapa interativo para encontrar os pequenos grupos (PGs) da Igreja Batista Memorial em Teresópolis. A pessoa vê os grupos por bairro, filtra pelo que combina com ela e chama o responsável no WhatsApp.

**[Abrir o site](https://thepaulojorge.github.io/mapa-interativo-pgs/)**

![Tela do Mapa de PGs, com a busca à esquerda e o mapa de Teresópolis à direita](print.png)

## Funcionalidades

- Mapa com a localização, o dia e o horário de cada PG, e rota pelo Google Maps
- Filtros por dia da semana e busca por nome, responsável ou bairro
- Ordenação do PG mais próximo ao mais distante, com a localização da pessoa
- Contato pelo WhatsApp com mensagem pronta, e por QR code em telas grandes
- Favoritos salvos no navegador
- Compartilhamento pelo menu do aparelho ou por texto copiado
- Modo totem, para telas de uso público

## Acessibilidade

- Três tamanhos de texto e opção de alto contraste
- Uso completo pelo teclado, com foco visível e atalho para a lista
- Nomes descritivos para leitores de tela
- Respeito à preferência do sistema por menos movimento

## Privacidade

Os endereços aparecem com a autorização dos líderes. Um PG sem o campo `endereco` mostra só a região. A localização da pessoa é usada apenas no navegador dela e não é enviada a nenhum servidor do projeto.

## Tecnologias

- HTML, CSS e JavaScript, sem framework
- [Leaflet](https://leafletjs.com/) para o mapa
- [OpenStreetMap](https://www.openstreetmap.org/copyright) como fonte dos mapas
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) para o QR code
- GitHub Pages para a publicação

## Como rodar

1. Clone o repositório:

   ```
   git clone https://github.com/thepaulojorge/mapa-interativo-pgs.git
   ```

2. Abra a pasta no VS Code e inicie o `index.html` com o Live Server.

Para ver o modo totem, acrescente `?totem` ao final do endereço.

## Como editar os PGs

Os dados ficam em `pgs.js`. Cada grupo segue este formato:

```js
{
  id: 1,
  nome: "PG Esperança",
  responsavel: "João",
  bairro: "Várzea",
  tipo: "todos",               // um dos ids da lista "tipos"
  dia: "Quarta-feira",
  horario: "19:30",
  whatsapp: "",                // vazio usa o número da igreja (whatsappIgreja)
  endereco: "",                // rua e número, só com autorização. Vazio mostra só a região
  lat: -22.4141,
  lng: -42.9694
}
```

O `id` não pode se repetir nem mudar, porque os favoritos são salvos por ele.

## Autor

Paulo Jorge: [GitHub](https://github.com/thepaulojorge) | [Portfólio](https://thepaulojorge.github.io/portfoliopaulojorge/)