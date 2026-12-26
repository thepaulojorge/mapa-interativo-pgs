# Mapa de PGs

Mapa interativo para encontrar os pequenos grupos (PGs) da Igreja Batista Memorial em Teresópolis. A pessoa vê os grupos por bairro, filtra pelo que combina com ela e chama o responsável no WhatsApp.

**[Abrir o site](https://thepaulojorge.github.io/mapa-interativo-pgs/)**

![Tela do Mapa de PGs, com a lista de tipos à esquerda e o mapa de Teresópolis à direita](print.png)

> Os PGs, nomes e telefones exibidos hoje são fictícios.

## Funcionalidades

- Mapa com pontos coloridos por tipo de PG
- Filtros por tipo, dia da semana e busca por nome, responsável ou bairro
- Ordenação do PG mais próximo ao mais distante, com a localização da pessoa
- Contato pelo WhatsApp com mensagem pronta, e por QR code em telas grandes
- Favoritos salvos no navegador
- Compartilhamento pelo menu do aparelho ou por texto copiado
- Modo totem, para telas de uso público

## Acessibilidade

- Três tamanhos de texto e opção de alto contraste
- Letras nos pontos do mapa, para não depender só das cores
- Uso completo pelo teclado, com foco visível e atalho para a lista
- Nomes descritivos para leitores de tela
- Respeito à preferência do sistema por menos movimento

## Privacidade

O mapa mostra só a região aproximada de cada grupo. O endereço é passado pelo responsável, na conversa. A localização da pessoa é usada apenas no navegador dela e não é enviada a nenhum servidor do projeto.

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
  whatsapp: "5521000000000",   // 55 + DDD + número, só dígitos
  lat: -22.4141,               // ponto aproximado, não o endereço
  lng: -42.9694
}
```

O `id` não pode se repetir nem mudar, porque os favoritos são salvos por ele.

## Autor

Paulo Jorge: [GitHub](https://github.com/thepaulojorge) | [Portfólio](https://thepaulojorge.github.io/portfoliopaulojorge/)
