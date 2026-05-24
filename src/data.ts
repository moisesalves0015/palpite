import { Top10Category } from "./types";

export const INITIAL_CATEGORIES: Top10Category[] = [
  {
    id: "default-cities-br",
    title: "Cidades Mais Populosas do Brasil",
    description: "As 10 maiores capitais/municípios brasileiros em população residente (Estimativa IBGE).",
    items: [
      {
        rank: 1,
        name: "São Paulo (SP)",
        details: "Aproximadamente 12,3 milhões de habitantes. O maior centro econômico e financeiro do país.",
        acceptedMatches: ["sao paulo", "sp", "sampa", "capital paulista"]
      },
      {
        rank: 2,
        name: "Rio de Janeiro (RJ)",
        details: "Cerca de 6,2 milhões de habitantes. Famoso pelo Cristo Redentor, Copacabana e Pão de Açúcar.",
        acceptedMatches: ["rio de janeiro", "rio", "rj", "cidade maravilhosa"]
      },
      {
        rank: 3,
        name: "Brasília (DF)",
        details: "Aproximadamente 2,8 milhões de habitantes. Projetada por Oscar Niemeyer e fundada em 1960.",
        acceptedMatches: ["brasilia", "df", "capital federal", "distrito federal"]
      },
      {
        rank: 4,
        name: "Salvador (BA)",
        details: "Cerca de 2,4 milhões de habitantes. Primeira capital do Brasil, famosa pelo Pelourinho e Carnaval.",
        acceptedMatches: ["salvador", "salvador bahia", "ba", "sao salvador"]
      },
      {
        rank: 5,
        name: "Fortaleza (CE)",
        details: "Aproximadamente 2,4 milhões de habitantes. Grande polo turístico do Nordeste pelas belas praias.",
        acceptedMatches: ["fortaleza", "fortaleza ceara", "ce"]
      },
      {
        rank: 6,
        name: "Belo Horizonte (MG)",
        details: "Cerca de 2,3 milhões de habitantes. Conhecida como a capital do pão de queijo e dos botecos.",
        acceptedMatches: ["belo horizonte", "bh", "beaga", "mg"]
      },
      {
        rank: 7,
        name: "Manaus (AM)",
        details: "Aproximadamente 2,0 milhões de habitantes. O coração comercial e industrial da Floresta Amazônica.",
        acceptedMatches: ["manaus", "am", "capital do amazonas"]
      },
      {
        rank: 8,
        name: "Curitiba (PR)",
        details: "Cerca de 1,77 milhão de habitantes. Referência internacional em planejamento urbano e transporte público.",
        acceptedMatches: ["curitiba", "pr"]
      },
      {
        rank: 9,
        name: "Recife (PE)",
        details: "Aproximadamente 1,48 milhão de habitantes. Conhecida por seus canais, pontes históricas e frevo.",
        acceptedMatches: ["recife", "pe", "capital de pernambuco"]
      },
      {
        rank: 10,
        name: "Porto Alegre (RS)",
        details: "Cerca de 1,33 milhão de habitantes. Berço da cultura gaúcha e famosa pela tradicional orla do Guaíba.",
        acceptedMatches: ["porto alegre", "poa", "rs", "capital gaucha"]
      }
    ]
  },
  {
    id: "default-countries-area",
    title: "Maiores Países do Mundo por Área",
    description: "Os 10 maiores países do planeta considerando toda a extensão territorial em quilômetros quadrados (km²).",
    items: [
      {
        rank: 1,
        name: "Rússia",
        details: "17.098.242 km². Cobre mais de um oitavo de toda a área terrestre habitada da Terra.",
        acceptedMatches: ["russia", "federacao russa"]
      },
      {
        rank: 2,
        name: "Canadá",
        details: "9.984.670 km². Detém a maior extensão de linhas costeiras e a maior quantidade de lagos do mundo.",
        acceptedMatches: ["canada"]
      },
      {
        rank: 3,
        name: "China",
        details: "9.596.961 km². Maior potência territorial asiática, cortada por múltiplos fusos horários oficiais.",
        acceptedMatches: ["china", "republica popular da china"]
      },
      {
        rank: 4,
        name: "Estados Unidos",
        details: "9.525.067 km². Inclui territórios ultra-marinos e estados geograficamente distantes como Alasca e Havaí.",
        acceptedMatches: ["estados unidos", "usa", "eua", "united states", "estados unidos da america"]
      },
      {
        rank: 5,
        name: "Brasil",
        details: "8.515.767 km². O maior país da América do Sul, cobrindo quase 47.3% de todo o subcontinente.",
        acceptedMatches: ["brasil", "brazil"]
      },
      {
        rank: 6,
        name: "Austrália",
        details: "7.692.024 km². É o único país do mundo que ocupa sozinho um continente inteiro.",
        acceptedMatches: ["australia"]
      },
      {
        rank: 7,
        name: "Índia",
        details: "3.287.263 km². Abriga a cordilheira do Himalaia e imensa diversidade geográfica e cultural.",
        acceptedMatches: ["india"]
      },
      {
        rank: 8,
        name: "Argentina",
        details: "2.780.400 km². O segundo maior país da América do Sul, contendo geleiras e desertos andinos.",
        acceptedMatches: ["argentina"]
      },
      {
        rank: 9,
        name: "Cazaquistão",
        details: "2.724.900 km². O maior país sem saída direta para o oceano (landlocked) no mundo.",
        acceptedMatches: ["cazaquistao", "casaquistao", "kazakhstan"]
      },
      {
        rank: 10,
        name: "Argélia",
        details: "2.381.741 km². O maior país do continente africano, com mais de 80% de seu território coberto pelo Saara.",
        acceptedMatches: ["argelia", "algeria"]
      }
    ]
  },
  {
    id: "default-movies",
    title: "Maiores Bilheterias do Cinema",
    description: "Os 10 filmes que mais arrecadaram dinheiro mundialmente na história do cinema (sem ajuste de inflação).",
    items: [
      {
        rank: 1,
        name: "Avatar",
        details: "Arrecadou cerca de US$ 2,92 bilhões. Um marco de efeitos visuais 3D dirigido por James Cameron.",
        acceptedMatches: ["avatar", "avatar 1", "avatar primeiro"]
      },
      {
        rank: 2,
        name: "Vingadores: Ultimato",
        details: "Arrecadou cerca de US$ 2,79 bilhões. O clímax épico da saga de super-heróis do Universo Marvel.",
        acceptedMatches: ["vingadores ultimato", "ultimato", "vingadores 4", "avengers endgame", "endgame"]
      },
      {
        rank: 3,
        name: "Avatar: O Caminho da Água",
        details: "Arrecadou cerca de US$ 2,32 bilhões. Sequência de sucesso focada nos mares de Pandora.",
        acceptedMatches: ["avatar o caminho da agua", "avatar 2", "caminho da agua", "avatar o caminho da água"]
      },
      {
        rank: 4,
        name: "Titanic",
        details: "Arrecadou cerca de US$ 2,26 bilhões. O romance histórico trágico que marcou o final dos anos 90.",
        acceptedMatches: ["titanic"]
      },
      {
        rank: 5,
        name: "Star Wars: O Despertar da Força",
        details: "Arrecadou cerca de US$ 2,07 bilhões. O aguardado retorno da icônica saga espacial em 2015.",
        acceptedMatches: ["star wars o despertar da forca", "star wars 7", "despertar da forca", "star wars o despertar da força"]
      },
      {
        rank: 6,
        name: "Vingadores: Guerra Infinita",
        details: "Arrecadou cerca de US$ 2,05 bilhões. Primeira parte da batalha final contra o titã Thanos.",
        acceptedMatches: ["vingadores guerra infinita", "guerra infinita", "vingadores 3", "avengers infinity war", "infinity war"]
      },
      {
        rank: 7,
        name: "Spider-Man: Sem Volta para Casa",
        details: "Arrecadou cerca de US$ 1,92 bilhão. O histórico reencontro de três gerações do herói Homem-Aranha.",
        acceptedMatches: ["homem aranha sem volta para casa", "homem aranha 3", "spider man no way home", "no way home", "spider man sem volta para casa"]
      },
      {
        rank: 8,
        name: "Jurassic World: O Mundo dos Dinossauros",
        details: "Arrecadou cerca de US$ 1,67 bilhão. Renascimento da lendária franquia de dinossauros em um parque ativo.",
        acceptedMatches: ["jurassic world", "jurassic world o mundo dos dinossauros", "jurassic park 4", "mundo dos dinossauros"]
      },
      {
        rank: 9,
        name: "O Rei Leão (Live-Action)",
        details: "Arrecadou cerca de US$ 1,66 bilhão. O remake fotorrealista da clássica jornada do filhote Simba.",
        acceptedMatches: ["o rei leao", "rei leao", "rei leao 2019", "the lion king"]
      },
      {
        rank: 10,
        name: "Os Vingadores",
        details: "Arrecadou cerca de US$ 1,52 bilhão. O primeiro grande encontro dos heróis da Marvel nas telas em 2012.",
        acceptedMatches: ["os vingadores", "vingadores", "vingadores 1", "the avengers"]
      }
    ]
  },
  {
    id: "default-economies",
    title: "Maiores Economias do Mundo (PIB)",
    description: "Os 10 maiores países do mundo classificados pelo PIB Nominal estimado em trilhões de dólares americanos.",
    items: [
      {
        rank: 1,
        name: "Estados Unidos",
        details: "Aproximadamente US$ 26,9 trilhões. O maior PIB do planeta e líder de mercados mundiais.",
        acceptedMatches: ["estados unidos", "usa", "eua", "e.u.a", "united states", "america"]
      },
      {
        rank: 2,
        name: "China",
        details: "Cerca de US$ 17,7 trilhões. Principal centro de manufatura mundial e crescimento econômico acelerado.",
        acceptedMatches: ["china"]
      },
      {
        rank: 3,
        name: "Alemanha",
        details: "Cerca de US$ 4,4 trilhões. O motor econômico e industrial da Europa Continental.",
        acceptedMatches: ["alemanha", "germany"]
      },
      {
        rank: 4,
        name: "Japão",
        details: "Cerca de US$ 4,2 trilhões. Grande polo de inovação robótica, tecnologia e manufatura eletrônica.",
        acceptedMatches: ["japao", "japan"]
      },
      {
        rank: 5,
        name: "Índia",
        details: "Cerca de US$ 3,7 trilhões. Uma das nações de mais rápido crescimento e polo global de TI.",
        acceptedMatches: ["india"]
      },
      {
        rank: 6,
        name: "Reino Unido",
        details: "Cerca de US$ 3,15 trilhões. Forte capital financeiro focado em Londres e serviços globais.",
        acceptedMatches: ["reino unido", "inglaterra", "uk", "great britain", "gra-bretanha", "reino unido da gra bretanha"]
      },
      {
        rank: 7,
        name: "França",
        details: "Cerca de US$ 2,9 trilhões. Líder em luxo, aviação, turismo cultural e produção energética de vanguarda.",
        acceptedMatches: ["franca", "france"]
      },
      {
        rank: 8,
        name: "Itália",
        details: "Cerca de US$ 2,18 trilhões. Famosa por sua manufatura de automóveis de luxo, moda e agroindústria gastronômica.",
        acceptedMatches: ["italia", "italy"]
      },
      {
        rank: 9,
        name: "Brasil",
        details: "Cerca de US$ 2,13 trilhões. O gigante da América Latina e um dos maiores fornecedores globais de commodities e alimentos.",
        acceptedMatches: ["brasil", "brazil"]
      },
      {
        rank: 10,
        name: "Canadá",
        details: "Cerca de US$ 2,11 trilhões. Riquíssimo em recursos naturais, gás, mineração e tecnologias sustentáveis.",
        acceptedMatches: ["canada"]
      }
    ]
  },
  {
    id: "default-animals-speed",
    title: "Animais Terrestres Mais Rápidos",
    description: "Os 10 animais em terra firme capazes de atingir as maiores velocidades máximas (em km/h) em picos curtos.",
    items: [
      {
        rank: 1,
        name: "Guepardo (Chita)",
        details: "Velocidade de até 120 km/h. Sua aceleração de 0 a 100 km/h supera a da maioria dos carros esportivos.",
        acceptedMatches: ["guepardo", "chita", "guepardo chita", "cheetah"]
      },
      {
        rank: 2,
        name: "Antilocapra",
        details: "Alcança até 88 km/h. Consegue manter altas velocidades por distâncias muito mais longas que o guepardo.",
        acceptedMatches: ["antilocapra", "pronghorn", "antilocapra americana"]
      },
      {
        rank: 3,
        name: "Gnu-azul",
        details: "Atinge cerca de 80 km/h. Velocidade essencial para fugir de leões nas savanas africanas.",
        acceptedMatches: ["gnu", "gnu azul", "gnu-azul", "gnum"]
      },
      {
        rank: 4,
        name: "Leão",
        details: "Picos de até 80 km/h. Por causa do peso elevado, só consegue manter esse ritmo em investidas muito próximas.",
        acceptedMatches: ["leao", "leao africano", "lion"]
      },
      {
        rank: 5,
        name: "Gazela-de-thomson",
        details: "Corre a até 80 km/h. Combina grande agilidade e saltos em zigue-zague para despistar predadores.",
        acceptedMatches: ["gazela de thomson", "gazela de tomson", "gazela", "gazela-de-thomson"]
      },
      {
        rank: 6,
        name: "Lebre-comum",
        details: "Atinge até 72 km/h. Seus saltos elásticos e zigue-zagues rápidos confundem aves de rapina e canídeos.",
        acceptedMatches: ["lebre", "lebre comum", "lebre europeia", "lebre-comum"]
      },
      {
        rank: 7,
        name: "Antílope-americano (Elm)",
        details: "Corre a até 70 km/h. Um dos maiores antílopes, excelente saltador em planícies abertas.",
        acceptedMatches: ["antilope", "antilope americano", "elande", "eland"]
      },
      {
        rank: 8,
        name: "Lobo-cinzento",
        details: "Picos de até 64 km/h. Costuma cansar suas presas perseguindo-as de forma constante em grupo.",
        acceptedMatches: ["lobo", "lobo cinzento", "lobo-cinzento", "lobo cinza", "wolf"]
      },
      {
        rank: 9,
        name: "Avestruz",
        details: "Atinge até 64 km/h. A ave mais rápida do mundo e a mais veloz em duas pernas.",
        acceptedMatches: ["avestruz", "ostrich"]
      },
      {
        rank: 10,
        name: "Canguru-vermelho",
        details: "Registra saltos de até 56 km/h. Seus tendões traseiros guardam energia elástica para economizar oxigênio.",
        acceptedMatches: ["canguru", "canguru vermelho", "canguru-vermelho", "red kangaroo"]
      }
    ]
  }
  ,
{
  "id": "default-youtube-subs",
  "title": "Canais do YouTube com Mais Inscritos",
  "description": "Os 10 canais com maior número de inscritos na história do YouTube (estimativa 2024).",
  "items": [
    {
      "rank": 1,
      "name": "T-Series",
      "details": "A maior produtora de música da Índia.",
      "acceptedMatches": [
        "t-series",
        "tseries"
      ]
    },
    {
      "rank": 2,
      "name": "MrBeast",
      "details": "Conhecido por desafios extremos e filantropia.",
      "acceptedMatches": [
        "mrbeast",
        "mr beast",
        "jimmy donaldson"
      ]
    },
    {
      "rank": 3,
      "name": "Cocomelon",
      "details": "Animações infantis e rimas de berçário 3D.",
      "acceptedMatches": [
        "cocomelon"
      ]
    },
    {
      "rank": 4,
      "name": "SET India",
      "details": "Canal de entretenimento geral da Sony Pictures Networks India.",
      "acceptedMatches": [
        "set india",
        "set",
        "sony entertainment television"
      ]
    },
    {
      "rank": 5,
      "name": "Kids Diana Show",
      "details": "Vídeos infantis focados nas brincadeiras da menina Diana.",
      "acceptedMatches": [
        "kids diana show",
        "diana show",
        "diana"
      ]
    },
    {
      "rank": 6,
      "name": "PewDiePie",
      "details": "Famoso criador de conteúdo focado em games e memes.",
      "acceptedMatches": [
        "pewdiepie",
        "felix",
        "felix kjellberg"
      ]
    },
    {
      "rank": 7,
      "name": "Like Nastya",
      "details": "Canal infantil acompanhando a vida da menina russa Nastya.",
      "acceptedMatches": [
        "like nastya",
        "nastya"
      ]
    },
    {
      "rank": 8,
      "name": "Vlad and Niki",
      "details": "Aventuras de dois irmãos com muitos brinquedos e efeitos.",
      "acceptedMatches": [
        "vlad and niki",
        "vlad e niki"
      ]
    },
    {
      "rank": 9,
      "name": "Zee Music Company",
      "details": "Gigante da música indiana, braço da Zee Entertainment.",
      "acceptedMatches": [
        "zee music",
        "zee music company"
      ]
    },
    {
      "rank": 10,
      "name": "WWE",
      "details": "World Wrestling Entertainment, canal oficial de luta livre.",
      "acceptedMatches": [
        "wwe",
        "luta livre",
        "wrestling"
      ]
    }
  ]
},
{
  "id": "default-games-sales",
  "title": "Jogos Mais Vendidos da História",
  "description": "Os 10 jogos de videogame que mais venderam unidades no mundo todo.",
  "items": [
    {
      "rank": 1,
      "name": "Minecraft",
      "details": "Mais de 300 milhões de cópias. Um fenômeno de blocos e criatividade.",
      "acceptedMatches": [
        "minecraft",
        "mine"
      ]
    },
    {
      "rank": 2,
      "name": "Grand Theft Auto V",
      "details": "Mais de 190 milhões de cópias. O mundo aberto icônico da Rockstar.",
      "acceptedMatches": [
        "gta v",
        "gta 5",
        "grand theft auto v",
        "grand theft auto 5"
      ]
    },
    {
      "rank": 3,
      "name": "Tetris (EA)",
      "details": "Cerca de 100 milhões de cópias (versão mobile/EA).",
      "acceptedMatches": [
        "tetris",
        "tetris mobile"
      ]
    },
    {
      "rank": 4,
      "name": "Wii Sports",
      "details": "Mais de 82 milhões de cópias, acompanhou o console Wii.",
      "acceptedMatches": [
        "wii sports"
      ]
    },
    {
      "rank": 5,
      "name": "PUBG: Battlegrounds",
      "details": "Cerca de 75 milhões de cópias pagas antes de ficar grátis.",
      "acceptedMatches": [
        "pubg",
        "playerunknowns battlegrounds",
        "battlegrounds"
      ]
    },
    {
      "rank": 6,
      "name": "Mario Kart 8 / Deluxe",
      "details": "Mais de 65 milhões de cópias somando Wii U e Switch.",
      "acceptedMatches": [
        "mario kart 8",
        "mario kart",
        "mario kart 8 deluxe"
      ]
    },
    {
      "rank": 7,
      "name": "Super Mario Bros.",
      "details": "Mais de 58 milhões de cópias. O clássico do NES que salvou a indústria.",
      "acceptedMatches": [
        "super mario bros",
        "mario bros",
        "super mario"
      ]
    },
    {
      "rank": 8,
      "name": "Red Dead Redemption 2",
      "details": "Mais de 57 milhões de cópias. O aclamado faroeste realista.",
      "acceptedMatches": [
        "rdr2",
        "red dead 2",
        "red dead redemption 2"
      ]
    },
    {
      "rank": 9,
      "name": "Overwatch",
      "details": "Cerca de 50 milhões de jogadores/vendas.",
      "acceptedMatches": [
        "overwatch",
        "ow"
      ]
    },
    {
      "rank": 10,
      "name": "The Witcher 3: Wild Hunt",
      "details": "Mais de 50 milhões de cópias vendidas.",
      "acceptedMatches": [
        "the witcher 3",
        "witcher 3",
        "wild hunt"
      ]
    }
  ]
},
{
  "id": "default-rivers",
  "title": "Rios Mais Longos do Mundo",
  "description": "Os 10 maiores rios do planeta em extensão total (km).",
  "items": [
    {
      "rank": 1,
      "name": "Rio Amazonas",
      "details": "Cerca de 6.992 km. Maior em volume de água e considerado o mais longo por muitos institutos.",
      "acceptedMatches": [
        "amazonas",
        "rio amazonas"
      ]
    },
    {
      "rank": 2,
      "name": "Rio Nilo",
      "details": "Cerca de 6.650 km. O lendário rio que atravessa o deserto do Saara no Egito.",
      "acceptedMatches": [
        "nilo",
        "rio nilo"
      ]
    },
    {
      "rank": 3,
      "name": "Rio Yangtzé",
      "details": "Cerca de 6.300 km. O maior rio inteiramente dentro de um único país (China).",
      "acceptedMatches": [
        "yangtze",
        "rio yangtze",
        "rio azul"
      ]
    },
    {
      "rank": 4,
      "name": "Rio Mississippi-Missouri",
      "details": "Cerca de 6.275 km. O maior sistema fluvial da América do Norte.",
      "acceptedMatches": [
        "mississippi",
        "mississippi-missouri",
        "rio mississippi"
      ]
    },
    {
      "rank": 5,
      "name": "Rio Yenisei",
      "details": "Cerca de 5.539 km. Um dos grandes rios siberianos que deságua no Oceano Ártico.",
      "acceptedMatches": [
        "yenisei",
        "rio yenisei",
        "ienissei"
      ]
    },
    {
      "rank": 6,
      "name": "Rio Amarelo (Huang He)",
      "details": "Cerca de 5.464 km. Conhecido como o berço da civilização chinesa.",
      "acceptedMatches": [
        "rio amarelo",
        "amarelo",
        "huang he"
      ]
    },
    {
      "rank": 7,
      "name": "Rio Ob-Irtysh",
      "details": "Cerca de 5.410 km. Corre pelo oeste da Sibéria.",
      "acceptedMatches": [
        "ob",
        "irtysh",
        "ob-irtysh",
        "rio ob"
      ]
    },
    {
      "rank": 8,
      "name": "Rio Paraná",
      "details": "Cerca de 4.880 km. O segundo maior rio da América do Sul.",
      "acceptedMatches": [
        "parana",
        "rio parana"
      ]
    },
    {
      "rank": 9,
      "name": "Rio Congo",
      "details": "Cerca de 4.700 km. O rio mais profundo do mundo.",
      "acceptedMatches": [
        "congo",
        "rio congo",
        "rio zaire"
      ]
    },
    {
      "rank": 10,
      "name": "Rio Amur",
      "details": "Cerca de 4.444 km. Forma a fronteira natural entre o extremo leste da Rússia e a China.",
      "acceptedMatches": [
        "amur",
        "rio amur"
      ]
    }
  ]
},
{
  "id": "default-mountains",
  "title": "Montanhas Mais Altas do Mundo",
  "description": "Os 10 picos mais altos do planeta Terra em relação ao nível do mar (Acima de 8.000m).",
  "items": [
    {
      "rank": 1,
      "name": "Monte Everest",
      "details": "8.848m. Fronteira entre Nepal e China (Tibete).",
      "acceptedMatches": [
        "everest",
        "monte everest",
        "sagarmāthā",
        "chomolungma"
      ]
    },
    {
      "rank": 2,
      "name": "K2",
      "details": "8.611m. Fronteira entre Paquistão e China. Considerada a mais perigosa.",
      "acceptedMatches": [
        "k2",
        "monte k2",
        "godwin-austen",
        "chogori"
      ]
    },
    {
      "rank": 3,
      "name": "Kangchenjunga",
      "details": "8.586m. Fronteira entre Nepal e Índia.",
      "acceptedMatches": [
        "kangchenjunga",
        "kanchenjunga"
      ]
    },
    {
      "rank": 4,
      "name": "Lhotse",
      "details": "8.516m. Fronteira entre Nepal e China. Ligada ao Everest.",
      "acceptedMatches": [
        "lhotse"
      ]
    },
    {
      "rank": 5,
      "name": "Makalu",
      "details": "8.485m. Fronteira entre Nepal e China. Conhecida por seu pico em forma de pirâmide.",
      "acceptedMatches": [
        "makalu"
      ]
    },
    {
      "rank": 6,
      "name": "Cho Oyu",
      "details": "8.188m. Fronteira entre Nepal e China. Considerada o '8 mil' mais fácil de escalar.",
      "acceptedMatches": [
        "cho oyu"
      ]
    },
    {
      "rank": 7,
      "name": "Dhaulagiri I",
      "details": "8.167m. Localizada inteiramente no Nepal.",
      "acceptedMatches": [
        "dhaulagiri",
        "dhaulagiri i"
      ]
    },
    {
      "rank": 8,
      "name": "Manaslu",
      "details": "8.163m. Localizada no Nepal, conhecida como 'Montanha do Espírito'.",
      "acceptedMatches": [
        "manaslu"
      ]
    },
    {
      "rank": 9,
      "name": "Nanga Parbat",
      "details": "8.126m. No Paquistão, infame por sua dificuldade extrema.",
      "acceptedMatches": [
        "nanga parbat",
        "montanha assassina"
      ]
    },
    {
      "rank": 10,
      "name": "Annapurna I",
      "details": "8.091m. Nepal. Foi a primeira montanha de 8.000m a ser escalada (1950).",
      "acceptedMatches": [
        "annapurna",
        "annapurna i"
      ]
    }
  ]
},
{
  "id": "default-languages",
  "title": "Idiomas Mais Falados no Mundo",
  "description": "Os 10 idiomas com o maior número total de falantes nativos e não-nativos.",
  "items": [
    {
      "rank": 1,
      "name": "Inglês",
      "details": "Mais de 1,4 bilhão de falantes. O idioma global de negócios e internet.",
      "acceptedMatches": [
        "ingles",
        "english"
      ]
    },
    {
      "rank": 2,
      "name": "Mandarim",
      "details": "Cerca de 1,1 bilhão de falantes. Principal língua da China.",
      "acceptedMatches": [
        "mandarim",
        "chines",
        "chines mandarim"
      ]
    },
    {
      "rank": 3,
      "name": "Hindi",
      "details": "Cerca de 600 milhões de falantes. Muito falado na Índia.",
      "acceptedMatches": [
        "hindi",
        "hindu"
      ]
    },
    {
      "rank": 4,
      "name": "Espanhol",
      "details": "Cerca de 550 milhões de falantes. Idioma predominante na América Latina.",
      "acceptedMatches": [
        "espanhol",
        "castelhano",
        "spanish"
      ]
    },
    {
      "rank": 5,
      "name": "Francês",
      "details": "Cerca de 300 milhões de falantes. Muito usado na África e Europa.",
      "acceptedMatches": [
        "frances",
        "french"
      ]
    },
    {
      "rank": 6,
      "name": "Árabe Clássico",
      "details": "Cerca de 274 milhões de falantes. Língua litúrgica e oficial em muitos países do Oriente Médio.",
      "acceptedMatches": [
        "arabe",
        "arabe classico",
        "arabic"
      ]
    },
    {
      "rank": 7,
      "name": "Bengali",
      "details": "Cerca de 272 milhões de falantes. Falado principalmente em Bangladesh e Bengala Ocidental.",
      "acceptedMatches": [
        "bengali"
      ]
    },
    {
      "rank": 8,
      "name": "Russo",
      "details": "Cerca de 258 milhões de falantes. Maior língua eslava do mundo.",
      "acceptedMatches": [
        "russo",
        "russian"
      ]
    },
    {
      "rank": 9,
      "name": "Português",
      "details": "Cerca de 257 milhões de falantes. Crescimento impulsionado pelo Brasil.",
      "acceptedMatches": [
        "portugues",
        "portuguese"
      ]
    },
    {
      "rank": 10,
      "name": "Urdu",
      "details": "Cerca de 230 milhões de falantes. Idioma oficial do Paquistão.",
      "acceptedMatches": [
        "urdu"
      ]
    }
  ]
},
{
  "id": "default-social-networks",
  "title": "Maiores Redes Sociais do Mundo",
  "description": "As 10 plataformas sociais mais usadas no mundo por usuários ativos mensais (estimativa 2024).",
  "items": [
    {
      "rank": 1,
      "name": "Facebook",
      "details": "Aproximadamente 3 bilhões de usuários mensais.",
      "acceptedMatches": [
        "facebook",
        "face"
      ]
    },
    {
      "rank": 2,
      "name": "YouTube",
      "details": "Aproximadamente 2,5 bilhões de usuários mensais.",
      "acceptedMatches": [
        "youtube",
        "yt"
      ]
    },
    {
      "rank": 3,
      "name": "WhatsApp",
      "details": "Aproximadamente 2 bilhões de usuários mensais.",
      "acceptedMatches": [
        "whatsapp",
        "zap",
        "wpp"
      ]
    },
    {
      "rank": 4,
      "name": "Instagram",
      "details": "Aproximadamente 2 bilhões de usuários mensais.",
      "acceptedMatches": [
        "instagram",
        "insta",
        "ig"
      ]
    },
    {
      "rank": 5,
      "name": "WeChat",
      "details": "Cerca de 1,3 bilhão de usuários. O 'super app' da China.",
      "acceptedMatches": [
        "wechat",
        "weixin"
      ]
    },
    {
      "rank": 6,
      "name": "TikTok",
      "details": "Cerca de 1 bilhão de usuários mensais (excluindo Douyin chinês).",
      "acceptedMatches": [
        "tiktok",
        "tik tok"
      ]
    },
    {
      "rank": 7,
      "name": "Messenger",
      "details": "Cerca de 930 milhões de usuários (mensageiro da Meta).",
      "acceptedMatches": [
        "messenger",
        "facebook messenger"
      ]
    },
    {
      "rank": 8,
      "name": "Telegram",
      "details": "Cerca de 800 milhões de usuários.",
      "acceptedMatches": [
        "telegram"
      ]
    },
    {
      "rank": 9,
      "name": "Snapchat",
      "details": "Cerca de 750 milhões de usuários.",
      "acceptedMatches": [
        "snapchat",
        "snap"
      ]
    },
    {
      "rank": 10,
      "name": "Douyin",
      "details": "Cerca de 730 milhões. A versão chinesa do TikTok.",
      "acceptedMatches": [
        "douyin"
      ]
    }
  ]
},
{
  "id": "default-heavy-animals",
  "title": "Animais Mais Pesados da Terra",
  "description": "As 10 espécies de animais mais pesadas (peso máximo registrado) vivendo atualmente.",
  "items": [
    {
      "rank": 1,
      "name": "Baleia-azul",
      "details": "Pode pesar até 190 toneladas. O maior animal que já existiu no planeta.",
      "acceptedMatches": [
        "baleia azul",
        "baleia-azul"
      ]
    },
    {
      "rank": 2,
      "name": "Baleia-franca-do-pacífico",
      "details": "Até 100 toneladas.",
      "acceptedMatches": [
        "baleia franca",
        "baleia-franca",
        "baleia franca do pacifico"
      ]
    },
    {
      "rank": 3,
      "name": "Baleia-fin",
      "details": "Até 74 toneladas. É o segundo animal mais comprido.",
      "acceptedMatches": [
        "baleia fin",
        "baleia-fin",
        "baleia comum"
      ]
    },
    {
      "rank": 4,
      "name": "Cachalote",
      "details": "Até 50 toneladas. O maior predador dentado do mundo.",
      "acceptedMatches": [
        "cachalote"
      ]
    },
    {
      "rank": 5,
      "name": "Baleia-jubarte",
      "details": "Até 30 toneladas. Conhecida pelos saltos e cantorias.",
      "acceptedMatches": [
        "baleia jubarte",
        "jubarte"
      ]
    },
    {
      "rank": 6,
      "name": "Tubarão-baleia",
      "details": "Até 21 toneladas. O maior peixe do mundo.",
      "acceptedMatches": [
        "tubarao baleia",
        "tubarao-baleia"
      ]
    },
    {
      "rank": 7,
      "name": "Elefante-africano",
      "details": "Até 6 a 10 toneladas. O animal terrestre mais pesado.",
      "acceptedMatches": [
        "elefante",
        "elefante africano"
      ]
    },
    {
      "rank": 8,
      "name": "Elefante-asiático",
      "details": "Até 4 a 5 toneladas. Levemente menor que seu parente africano.",
      "acceptedMatches": [
        "elefante asiatico"
      ]
    },
    {
      "rank": 9,
      "name": "Rinoceronte-branco",
      "details": "Até 3,5 toneladas.",
      "acceptedMatches": [
        "rinoceronte",
        "rinoceronte branco"
      ]
    },
    {
      "rank": 10,
      "name": "Hipopótamo",
      "details": "Até 3 toneladas. Muito territorial e perigoso nos rios africanos.",
      "acceptedMatches": [
        "hipopotamo"
      ]
    }
  ]
},
{
  "id": "default-elements-universe",
  "title": "Elementos Mais Abundantes no Universo",
  "description": "Os 10 elementos químicos mais abundantes no universo observável em massa.",
  "items": [
    {
      "rank": 1,
      "name": "Hidrogênio",
      "details": "Cerca de 74% da massa do universo.",
      "acceptedMatches": [
        "hidrogenio",
        "h"
      ]
    },
    {
      "rank": 2,
      "name": "Hélio",
      "details": "Cerca de 24% da massa.",
      "acceptedMatches": [
        "helio",
        "he"
      ]
    },
    {
      "rank": 3,
      "name": "Oxigênio",
      "details": "Cerca de 1%. O terceiro mais comum e vital para a vida.",
      "acceptedMatches": [
        "oxigenio",
        "o"
      ]
    },
    {
      "rank": 4,
      "name": "Carbono",
      "details": "Cerca de 0,5%. A base orgânica da vida.",
      "acceptedMatches": [
        "carbono",
        "c"
      ]
    },
    {
      "rank": 5,
      "name": "Neônio",
      "details": "Cerca de 0,13%. Gás nobre comum em estrelas.",
      "acceptedMatches": [
        "neonio",
        "ne"
      ]
    },
    {
      "rank": 6,
      "name": "Ferro",
      "details": "Cerca de 0,1%. Elemento pesado mais abundante.",
      "acceptedMatches": [
        "ferro",
        "fe"
      ]
    },
    {
      "rank": 7,
      "name": "Nitrogênio",
      "details": "Cerca de 0,1%. O gás mais comum na atmosfera da Terra.",
      "acceptedMatches": [
        "nitrogenio",
        "n"
      ]
    },
    {
      "rank": 8,
      "name": "Silício",
      "details": "Cerca de 0,07%. Muito comum em planetas rochosos.",
      "acceptedMatches": [
        "silicio",
        "si"
      ]
    },
    {
      "rank": 9,
      "name": "Magnésio",
      "details": "Cerca de 0,06%.",
      "acceptedMatches": [
        "magnesio",
        "mg"
      ]
    },
    {
      "rank": 10,
      "name": "Enxofre",
      "details": "Cerca de 0,05%.",
      "acceptedMatches": [
        "enxofre",
        "s"
      ]
    }
  ]
},
{
  "id": "default-car-sales",
  "title": "Carros Mais Vendidos da História",
  "description": "Os 10 modelos/famílias de carros com mais unidades vendidas no mundo.",
  "items": [
    {
      "rank": 1,
      "name": "Toyota Corolla",
      "details": "Mais de 50 milhões de unidades. O rei absoluto de vendas globais.",
      "acceptedMatches": [
        "corolla",
        "toyota corolla"
      ]
    },
    {
      "rank": 2,
      "name": "Ford F-Series",
      "details": "Mais de 40 milhões de unidades. A picape campeã americana.",
      "acceptedMatches": [
        "ford f series",
        "f-150",
        "f150",
        "ford f-150",
        "f series",
        "serie f"
      ]
    },
    {
      "rank": 3,
      "name": "Volkswagen Golf",
      "details": "Mais de 35 milhões de unidades.",
      "acceptedMatches": [
        "golf",
        "vw golf",
        "volkswagen golf"
      ]
    },
    {
      "rank": 4,
      "name": "Volkswagen Fusca",
      "details": "Cerca de 23,5 milhões de unidades (design original).",
      "acceptedMatches": [
        "fusca",
        "beetle",
        "vw fusca",
        "volkswagen beetle"
      ]
    },
    {
      "rank": 5,
      "name": "Honda Civic",
      "details": "Mais de 20 milhões de unidades.",
      "acceptedMatches": [
        "civic",
        "honda civic"
      ]
    },
    {
      "rank": 6,
      "name": "Ford Escort",
      "details": "Cerca de 20 milhões de unidades (especialmente na Europa).",
      "acceptedMatches": [
        "escort",
        "ford escort"
      ]
    },
    {
      "rank": 7,
      "name": "Honda Accord",
      "details": "Mais de 18 milhões de unidades.",
      "acceptedMatches": [
        "accord",
        "honda accord"
      ]
    },
    {
      "rank": 8,
      "name": "Toyota Hilux",
      "details": "Mais de 18 milhões de unidades. Picape indestrutível famosa.",
      "acceptedMatches": [
        "hilux",
        "toyota hilux"
      ]
    },
    {
      "rank": 9,
      "name": "Ford Model T",
      "details": "Cerca de 16,5 milhões de unidades. O carro que popularizou a produção em massa.",
      "acceptedMatches": [
        "model t",
        "modelo t",
        "ford t"
      ]
    },
    {
      "rank": 10,
      "name": "Volkswagen Passat",
      "details": "Mais de 16 milhões de unidades.",
      "acceptedMatches": [
        "passat",
        "vw passat",
        "volkswagen passat"
      ]
    }
  ]
},
{
  "id": "default-champions-league",
  "title": "Clubes com Mais Títulos da Champions",
  "description": "Os 10 times de futebol com mais títulos da UEFA Champions League.",
  "items": [
    {
      "rank": 1,
      "name": "Real Madrid",
      "details": "15 títulos. O rei absoluto da Europa.",
      "acceptedMatches": [
        "real madrid",
        "real"
      ]
    },
    {
      "rank": 2,
      "name": "AC Milan",
      "details": "7 títulos. Uma das maiores forças italianas no continente.",
      "acceptedMatches": [
        "milan",
        "ac milan"
      ]
    },
    {
      "rank": 3,
      "name": "Bayern de Munique",
      "details": "6 títulos. O gigante da Alemanha.",
      "acceptedMatches": [
        "bayern",
        "bayern de munique",
        "bayern munchen"
      ]
    },
    {
      "rank": 4,
      "name": "Liverpool",
      "details": "6 títulos. A equipe inglesa mais vencedora na Europa.",
      "acceptedMatches": [
        "liverpool"
      ]
    },
    {
      "rank": 5,
      "name": "Barcelona",
      "details": "5 títulos. Time icônico da Catalunha.",
      "acceptedMatches": [
        "barcelona",
        "barca"
      ]
    },
    {
      "rank": 6,
      "name": "Ajax",
      "details": "4 títulos. O lendário time holandês de Cruyff.",
      "acceptedMatches": [
        "ajax",
        "afc ajax"
      ]
    },
    {
      "rank": 7,
      "name": "Inter de Milão",
      "details": "3 títulos. Campeões italianos em 2010.",
      "acceptedMatches": [
        "inter",
        "inter de milao",
        "internazionale"
      ]
    },
    {
      "rank": 8,
      "name": "Manchester United",
      "details": "3 títulos. Os diabos vermelhos da Inglaterra.",
      "acceptedMatches": [
        "manchester united",
        "man united",
        "united"
      ]
    },
    {
      "rank": 9,
      "name": "Juventus",
      "details": "2 títulos (com o maior número de finais perdidas, 7).",
      "acceptedMatches": [
        "juventus",
        "juve"
      ]
    },
    {
      "rank": 10,
      "name": "Benfica",
      "details": "2 títulos. Os encarnados de Portugal liderados outrora por Eusébio.",
      "acceptedMatches": [
        "benfica"
      ]
    }
  ]
},
{
  "id": "default-deserts",
  "title": "Maiores Desertos do Mundo",
  "description": "Os 10 desertos com maior extensão territorial (em km²), incluindo polares e subtropicais.",
  "items": [
    {
      "rank": 1,
      "name": "Deserto da Antártica",
      "details": "14,2 milhões km². Sim, os polos são considerados desertos por causa do clima seco.",
      "acceptedMatches": [
        "antartica",
        "deserto da antartica"
      ]
    },
    {
      "rank": 2,
      "name": "Deserto do Ártico",
      "details": "13,9 milhões km². Cobre grandes extensões de gelo e neve do norte.",
      "acceptedMatches": [
        "artico",
        "deserto do artico"
      ]
    },
    {
      "rank": 3,
      "name": "Saara",
      "details": "9,2 milhões km². O maior deserto quente do mundo.",
      "acceptedMatches": [
        "saara",
        "deserto do saara"
      ]
    },
    {
      "rank": 4,
      "name": "Deserto da Arábia",
      "details": "2,3 milhões km². Cobre quase toda a Península Arábica.",
      "acceptedMatches": [
        "arabia",
        "deserto da arabia",
        "deserto arabico"
      ]
    },
    {
      "rank": 5,
      "name": "Deserto de Gobi",
      "details": "1,2 milhão km². Localizado entre a China e a Mongólia.",
      "acceptedMatches": [
        "gobi",
        "deserto de gobi"
      ]
    },
    {
      "rank": 6,
      "name": "Deserto de Kalahari",
      "details": "900 mil km². Fica na África Meridional.",
      "acceptedMatches": [
        "kalahari",
        "deserto de kalahari"
      ]
    },
    {
      "rank": 7,
      "name": "Grande Deserto de Vitória",
      "details": "647 mil km². O maior da Austrália.",
      "acceptedMatches": [
        "vitoria",
        "grande deserto de vitoria",
        "grande vitoria"
      ]
    },
    {
      "rank": 8,
      "name": "Deserto da Patagônia",
      "details": "673 mil km². O maior deserto da Argentina e das Américas.",
      "acceptedMatches": [
        "patagonia",
        "deserto da patagonia"
      ]
    },
    {
      "rank": 9,
      "name": "Deserto Sírio",
      "details": "500 mil km². Engloba partes do Oriente Médio.",
      "acceptedMatches": [
        "siria",
        "deserto sirio",
        "deserto da siria"
      ]
    },
    {
      "rank": 10,
      "name": "Deserto de Chihuahua",
      "details": "362 mil km². Localizado entre o México e os EUA.",
      "acceptedMatches": [
        "chihuahua",
        "deserto de chihuahua"
      ]
    }
  ]
},
{
  "id": "default-tv-series",
  "title": "Séries Mais Premiadas (Emmy)",
  "description": "As 10 séries de TV que conquistaram o maior número de prêmios Emmy na história.",
  "items": [
    {
      "rank": 1,
      "name": "Saturday Night Live",
      "details": "Mais de 90 Emmys. Programa de esquetes no ar desde 1975.",
      "acceptedMatches": [
        "saturday night live",
        "snl"
      ]
    },
    {
      "rank": 2,
      "name": "Game of Thrones",
      "details": "59 Emmys. O épico de fantasia da HBO que bateu todos os recordes em dramas.",
      "acceptedMatches": [
        "game of thrones",
        "got"
      ]
    },
    {
      "rank": 3,
      "name": "Frasier",
      "details": "37 Emmys. Um spin-off icônico de comédia dos anos 90.",
      "acceptedMatches": [
        "frasier"
      ]
    },
    {
      "rank": 4,
      "name": "Os Simpsons",
      "details": "35 Emmys. A série de animação mais duradoura da história.",
      "acceptedMatches": [
        "os simpsons",
        "the simpsons",
        "simpsons"
      ]
    },
    {
      "rank": 5,
      "name": "The Mary Tyler Moore Show",
      "details": "29 Emmys. Clássico cult das comédias americanas.",
      "acceptedMatches": [
        "the mary tyler moore show",
        "mary tyler moore show"
      ]
    },
    {
      "rank": 6,
      "name": "Cheers",
      "details": "28 Emmys. O clássico bar 'onde todos sabem o seu nome'.",
      "acceptedMatches": [
        "cheers"
      ]
    },
    {
      "rank": 7,
      "name": "Ruptura (Succession)",
      "details": "27 Emmys. O tenso e premiado drama sobre um império corporativo familiar. Wait, Succession is not Ruptura. Succession (Succession).",
      "acceptedMatches": [
        "succession"
      ]
    },
    {
      "rank": 8,
      "name": "Hill Street Blues",
      "details": "26 Emmys. Série policial dos anos 80.",
      "acceptedMatches": [
        "hill street blues"
      ]
    },
    {
      "rank": 9,
      "name": "The West Wing",
      "details": "26 Emmys. Drama político extremamente aclamado.",
      "acceptedMatches": [
        "the west wing",
        "west wing"
      ]
    },
    {
      "rank": 10,
      "name": "RuPaul's Drag Race",
      "details": "26 Emmys. O aclamado reality de competição drag.",
      "acceptedMatches": [
        "rupauls drag race",
        "rupaul",
        "drag race"
      ]
    }
  ]
},
{
  "id": "default-populous-countries",
  "title": "Países Mais Populosos",
  "description": "Os 10 países com a maior população do mundo (estimativas 2024).",
  "items": [
    {
      "rank": 1,
      "name": "Índia",
      "details": "Cerca de 1,44 bilhão. Ultrapassou a China recentemente.",
      "acceptedMatches": [
        "india"
      ]
    },
    {
      "rank": 2,
      "name": "China",
      "details": "Cerca de 1,42 bilhão. O gigante asiático em leve declínio populacional.",
      "acceptedMatches": [
        "china"
      ]
    },
    {
      "rank": 3,
      "name": "Estados Unidos",
      "details": "Cerca de 341 milhões.",
      "acceptedMatches": [
        "estados unidos",
        "usa",
        "eua"
      ]
    },
    {
      "rank": 4,
      "name": "Indonésia",
      "details": "Cerca de 279 milhões. Maior nação muçulmana do mundo.",
      "acceptedMatches": [
        "indonesia"
      ]
    },
    {
      "rank": 5,
      "name": "Paquistão",
      "details": "Cerca de 245 milhões.",
      "acceptedMatches": [
        "paquistao",
        "pakistan"
      ]
    },
    {
      "rank": 6,
      "name": "Nigéria",
      "details": "Cerca de 229 milhões. O país africano mais populoso.",
      "acceptedMatches": [
        "nigeria"
      ]
    },
    {
      "rank": 7,
      "name": "Brasil",
      "details": "Cerca de 217 milhões. A maior nação da América Latina.",
      "acceptedMatches": [
        "brasil",
        "brazil"
      ]
    },
    {
      "rank": 8,
      "name": "Bangladesh",
      "details": "Cerca de 174 milhões. Um dos mais densamente povoados.",
      "acceptedMatches": [
        "bangladesh"
      ]
    },
    {
      "rank": 9,
      "name": "Rússia",
      "details": "Cerca de 143 milhões. População vasta e dispersa geograficamente.",
      "acceptedMatches": [
        "russia"
      ]
    },
    {
      "rank": 10,
      "name": "México",
      "details": "Cerca de 129 milhões.",
      "acceptedMatches": [
        "mexico"
      ]
    }
  ]
},
{
  "id": "default-music-artists",
  "title": "Artistas Musicais que Mais Venderam",
  "description": "Os 10 cantores e bandas com o maior número de vendas certificadas de álbuns/singles na história.",
  "items": [
    {
      "rank": 1,
      "name": "The Beatles",
      "details": "Estimativa de 600 milhões. A banda britânica que revolucionou o rock.",
      "acceptedMatches": [
        "the beatles",
        "beatles"
      ]
    },
    {
      "rank": 2,
      "name": "Michael Jackson",
      "details": "Estimativa de 500 milhões. O indiscutível Rei do Pop.",
      "acceptedMatches": [
        "michael jackson",
        "mj",
        "michael"
      ]
    },
    {
      "rank": 3,
      "name": "Elvis Presley",
      "details": "Estimativa de 500 milhões. O Rei do Rock and Roll.",
      "acceptedMatches": [
        "elvis presley",
        "elvis"
      ]
    },
    {
      "rank": 4,
      "name": "Elton John",
      "details": "Estimativa de 300 milhões. Ícone pop rock britânico.",
      "acceptedMatches": [
        "elton john"
      ]
    },
    {
      "rank": 5,
      "name": "Queen",
      "details": "Estimativa de 300 milhões. A inesquecível banda liderada por Freddie Mercury.",
      "acceptedMatches": [
        "queen"
      ]
    },
    {
      "rank": 6,
      "name": "Madonna",
      "details": "Estimativa de 300 milhões. A Rainha do Pop.",
      "acceptedMatches": [
        "madonna"
      ]
    },
    {
      "rank": 7,
      "name": "Led Zeppelin",
      "details": "Estimativa de 300 milhões. Gigantes do rock clássico.",
      "acceptedMatches": [
        "led zeppelin"
      ]
    },
    {
      "rank": 8,
      "name": "Rihanna",
      "details": "Estimativa de 250 milhões. A estrela de Barbados e magnata de beleza.",
      "acceptedMatches": [
        "rihanna"
      ]
    },
    {
      "rank": 9,
      "name": "Pink Floyd",
      "details": "Estimativa de 250 milhões. Mestres do rock psicodélico/progressivo.",
      "acceptedMatches": [
        "pink floyd"
      ]
    },
    {
      "rank": 10,
      "name": "Eminem",
      "details": "Estimativa de 220 milhões. Um dos rappers mais influentes e bem sucedidos.",
      "acceptedMatches": [
        "eminem",
        "slim shady"
      ]
    }
  ]
},
{
  "id": "default-birds",
  "title": "Aves que Voam Mais Rápido",
  "description": "As 10 espécies de pássaros capazes de atingir as maiores velocidades máximas (em mergulho ou voo horizontal).",
  "items": [
    {
      "rank": 1,
      "name": "Falcão-peregrino",
      "details": "Até 389 km/h (em mergulho de caça). O animal mais rápido da Terra.",
      "acceptedMatches": [
        "falcao peregrino",
        "falcao",
        "falcao-peregrino"
      ]
    },
    {
      "rank": 2,
      "name": "Águia-real",
      "details": "Até 320 km/h (em mergulho).",
      "acceptedMatches": [
        "aguia real",
        "aguia",
        "aguia-real"
      ]
    },
    {
      "rank": 3,
      "name": "Falcão-gerifalte",
      "details": "Até 209 km/h (voo nivelado). O maior de todos os falcões.",
      "acceptedMatches": [
        "falcao gerifalte",
        "gerifalte"
      ]
    },
    {
      "rank": 4,
      "name": "Andorinhão-mongol",
      "details": "Até 170 km/h (voo horizontal contínuo).",
      "acceptedMatches": [
        "andorinhao mongol",
        "andorinhao"
      ]
    },
    {
      "rank": 5,
      "name": "Andorinhão-eurasiático",
      "details": "Até 111 km/h. Consegue passar até meses sem pousar.",
      "acceptedMatches": [
        "andorinhao eurasiatico",
        "andorinhao comum"
      ]
    },
    {
      "rank": 6,
      "name": "Zaragateiro-de-pescoço-vermelho",
      "details": "Até 106 km/h.",
      "acceptedMatches": [
        "zaragateiro",
        "zaragateiro de pescoco vermelho"
      ]
    },
    {
      "rank": 7,
      "name": "Merganso-de-poupa",
      "details": "Até 105 km/h. Um tipo de pato rápido.",
      "acceptedMatches": [
        "merganso",
        "merganso de poupa",
        "pato"
      ]
    },
    {
      "rank": 8,
      "name": "Pato-eider",
      "details": "Até 104 km/h.",
      "acceptedMatches": [
        "pato eider",
        "eider"
      ]
    },
    {
      "rank": 9,
      "name": "Marreca-arrebio",
      "details": "Até 104 km/h.",
      "acceptedMatches": [
        "marreca",
        "marreca arrebio"
      ]
    },
    {
      "rank": 10,
      "name": "Andorinha",
      "details": "Até 100 km/h. Pequenas, ágeis e grandes voadoras migratórias.",
      "acceptedMatches": [
        "andorinha"
      ]
    }
  ]
} 
  ,
{
  "id": "default-sports",
  "title": "Esportes Mais Populares do Mundo",
  "description": "Os 10 esportes com maior número de fãs e praticantes globais (estimativa).",
  "items": [
    {
      "rank": 1,
      "name": "Futebol",
      "details": "Cerca de 3.5 a 4 bilhões de fãs. O esporte mais global do planeta.",
      "acceptedMatches": [
        "futebol",
        "soccer",
        "football"
      ]
    },
    {
      "rank": 2,
      "name": "Críquete",
      "details": "Cerca de 2.5 bilhões de fãs. Fenômeno absoluto na Índia, Paquistão e Reino Unido.",
      "acceptedMatches": [
        "criquete",
        "cricket"
      ]
    },
    {
      "rank": 3,
      "name": "Hóquei sobre a Grama",
      "details": "Cerca de 2 bilhões de fãs. Muito popular na Ásia, Europa e Austrália.",
      "acceptedMatches": [
        "hoquei sobre a grama",
        "hoquei"
      ]
    },
    {
      "rank": 4,
      "name": "Tênis",
      "details": "Cerca de 1 bilhão de fãs. O esporte individual mais popular.",
      "acceptedMatches": [
        "tenis",
        "tennis"
      ]
    },
    {
      "rank": 5,
      "name": "Vôlei",
      "details": "Cerca de 900 milhões de fãs.",
      "acceptedMatches": [
        "volei",
        "voleibol",
        "volleyball"
      ]
    },
    {
      "rank": 6,
      "name": "Tênis de Mesa",
      "details": "Cerca de 875 milhões de fãs. Dominante na China e Leste Asiático.",
      "acceptedMatches": [
        "tenis de mesa",
        "ping pong"
      ]
    },
    {
      "rank": 7,
      "name": "Basquete",
      "details": "Cerca de 825 milhões de fãs. Especialmente popular nos EUA, China e Europa.",
      "acceptedMatches": [
        "basquete",
        "basquetebol",
        "basketball"
      ]
    },
    {
      "rank": 8,
      "name": "Beisebol",
      "details": "Cerca de 500 milhões de fãs. Grande força nos EUA, Japão e Caribe.",
      "acceptedMatches": [
        "beisebol",
        "baseball"
      ]
    },
    {
      "rank": 9,
      "name": "Rugby",
      "details": "Cerca de 475 milhões de fãs. Popular no Reino Unido, Nova Zelândia e África do Sul.",
      "acceptedMatches": [
        "rugby",
        "rugbi"
      ]
    },
    {
      "rank": 10,
      "name": "Golfe",
      "details": "Cerca de 450 milhões de fãs.",
      "acceptedMatches": [
        "golfe",
        "golf"
      ]
    }
  ]
},
{
  "id": "default-deadly-animals",
  "title": "Animais Que Mais Matam Humanos",
  "description": "As 10 espécies ou grupos de animais responsáveis pelo maior número de mortes humanas anualmente.",
  "items": [
    {
      "rank": 1,
      "name": "Mosquitos",
      "details": "Cerca de 725.000 mortes/ano, transmitindo Malária, Dengue e outras doenças.",
      "acceptedMatches": [
        "mosquito",
        "mosquitos",
        "pernilongo"
      ]
    },
    {
      "rank": 2,
      "name": "Humanos",
      "details": "Cerca de 437.000 mortes/ano (homicídios e guerras).",
      "acceptedMatches": [
        "humanos",
        "homem",
        "pessoas",
        "ser humano"
      ]
    },
    {
      "rank": 3,
      "name": "Cobras",
      "details": "Cerca de 100.000 mortes/ano por picadas venenosas, especialmente na Ásia e África.",
      "acceptedMatches": [
        "cobra",
        "cobras",
        "serpente",
        "serpentes"
      ]
    },
    {
      "rank": 4,
      "name": "Cães (Raiva)",
      "details": "Cerca de 35.000 mortes/ano por transmissão da raiva.",
      "acceptedMatches": [
        "cachorro",
        "cao",
        "caes",
        "cachorros"
      ]
    },
    {
      "rank": 5,
      "name": "Caracóis de Água Doce",
      "details": "Cerca de 20.000 mortes/ano (Esquistossomose).",
      "acceptedMatches": [
        "caracol",
        "caracois",
        "caramujo",
        "caramujos"
      ]
    },
    {
      "rank": 6,
      "name": "Inseto Barbeiro",
      "details": "Cerca de 10.000 mortes/ano (Doença de Chagas).",
      "acceptedMatches": [
        "barbeiro",
        "inseto barbeiro",
        "percevejo do beijo"
      ]
    },
    {
      "rank": 7,
      "name": "Moscas Tsé-tsé",
      "details": "Cerca de 10.000 mortes/ano (Doença do Sono).",
      "acceptedMatches": [
        "mosca tse tse",
        "mosca tsé-tsé",
        "tse tse"
      ]
    },
    {
      "rank": 8,
      "name": "Ascaris (Lombriga)",
      "details": "Cerca de 2.500 mortes/ano.",
      "acceptedMatches": [
        "lombriga",
        "ascaris",
        "verme"
      ]
    },
    {
      "rank": 9,
      "name": "Crocodilos",
      "details": "Cerca de 1.000 mortes/ano.",
      "acceptedMatches": [
        "crocodilo",
        "crocodilos",
        "jacare"
      ]
    },
    {
      "rank": 10,
      "name": "Tênias",
      "details": "Cerca de 700 mortes/ano (Cisticercose).",
      "acceptedMatches": [
        "tenia",
        "tenias",
        "solitaria"
      ]
    }
  ]
},
{
  "id": "default-solar-system",
  "title": "Maiores Corpos do Sistema Solar",
  "description": "Os 10 maiores corpos celestes orbitando no nosso Sistema Solar, em diâmetro (excluindo o Sol).",
  "items": [
    {
      "rank": 1,
      "name": "Júpiter",
      "details": "142.984 km. O gigante gasoso.",
      "acceptedMatches": [
        "jupiter"
      ]
    },
    {
      "rank": 2,
      "name": "Saturno",
      "details": "120.536 km. O senhor dos anéis.",
      "acceptedMatches": [
        "saturno"
      ]
    },
    {
      "rank": 3,
      "name": "Urano",
      "details": "51.118 km. O gigante de gelo inclinado.",
      "acceptedMatches": [
        "urano"
      ]
    },
    {
      "rank": 4,
      "name": "Netuno",
      "details": "49.528 km. O planeta azul e ventoso.",
      "acceptedMatches": [
        "netuno",
        "neptuno"
      ]
    },
    {
      "rank": 5,
      "name": "Terra",
      "details": "12.742 km. Nosso lar.",
      "acceptedMatches": [
        "terra",
        "planeta terra"
      ]
    },
    {
      "rank": 6,
      "name": "Vênus",
      "details": "12.104 km. O inferno super quente e denso.",
      "acceptedMatches": [
        "venus"
      ]
    },
    {
      "rank": 7,
      "name": "Marte",
      "details": "6.779 km. O planeta vermelho.",
      "acceptedMatches": [
        "marte"
      ]
    },
    {
      "rank": 8,
      "name": "Ganimedes (Lua de Júpiter)",
      "details": "5.268 km. Maior lua do sistema solar, maior que Mercúrio.",
      "acceptedMatches": [
        "ganimedes"
      ]
    },
    {
      "rank": 9,
      "name": "Titã (Lua de Saturno)",
      "details": "5.149 km. Lua gigante com atmosfera espessa e lagos de metano.",
      "acceptedMatches": [
        "tita",
        "titan"
      ]
    },
    {
      "rank": 10,
      "name": "Mercúrio",
      "details": "4.879 km. O menor planeta do sistema solar.",
      "acceptedMatches": [
        "mercurio"
      ]
    }
  ]
},
{
  "id": "default-companies-market-cap",
  "title": "Maiores Empresas do Mundo (Valor)",
  "description": "As 10 empresas mais valiosas do mundo por valor de mercado em trilhões de dólares (estimativa 2024).",
  "items": [
    {
      "rank": 1,
      "name": "Microsoft",
      "details": "Cerca de US$ 3.0T. Líder global de software e cloud.",
      "acceptedMatches": [
        "microsoft"
      ]
    },
    {
      "rank": 2,
      "name": "Apple",
      "details": "Cerca de US$ 2.9T. Criadora do iPhone e Mac.",
      "acceptedMatches": [
        "apple"
      ]
    },
    {
      "rank": 3,
      "name": "Nvidia",
      "details": "Cerca de US$ 2.2T. A rainha dos chips de Inteligência Artificial.",
      "acceptedMatches": [
        "nvidia"
      ]
    },
    {
      "rank": 4,
      "name": "Saudi Aramco",
      "details": "Cerca de US$ 2.0T. A gigante do petróleo estatal saudita.",
      "acceptedMatches": [
        "saudi aramco",
        "aramco"
      ]
    },
    {
      "rank": 5,
      "name": "Amazon",
      "details": "Cerca de US$ 1.8T. O colosso do e-commerce mundial e AWS.",
      "acceptedMatches": [
        "amazon"
      ]
    },
    {
      "rank": 6,
      "name": "Alphabet (Google)",
      "details": "Cerca de US$ 1.7T. A dona do Google e YouTube.",
      "acceptedMatches": [
        "alphabet",
        "google"
      ]
    },
    {
      "rank": 7,
      "name": "Meta (Facebook)",
      "details": "Cerca de US$ 1.2T. Império das redes sociais Facebook, Instagram, WhatsApp.",
      "acceptedMatches": [
        "meta",
        "facebook"
      ]
    },
    {
      "rank": 8,
      "name": "Berkshire Hathaway",
      "details": "Cerca de US$ 880B. O conglomerado do investidor Warren Buffett.",
      "acceptedMatches": [
        "berkshire",
        "berkshire hathaway"
      ]
    },
    {
      "rank": 9,
      "name": "Eli Lilly",
      "details": "Cerca de US$ 700B. Gigante farmacêutica, líder em medicamentos para perda de peso.",
      "acceptedMatches": [
        "eli lilly",
        "lilly"
      ]
    },
    {
      "rank": 10,
      "name": "Tesla",
      "details": "Cerca de US$ 600B. A pioneira de carros elétricos autônomos liderada por Elon Musk.",
      "acceptedMatches": [
        "tesla"
      ]
    }
  ]
},
{
  "id": "default-euro-capitals",
  "title": "Capitais Europeias Mais Visitadas",
  "description": "As 10 cidades capitais da Europa que recebem mais turistas internacionais.",
  "items": [
    {
      "rank": 1,
      "name": "Londres (Reino Unido)",
      "details": "Capital inglesa famosa pelo Big Ben e o Palácio de Buckingham.",
      "acceptedMatches": [
        "londres",
        "london"
      ]
    },
    {
      "rank": 2,
      "name": "Paris (França)",
      "details": "Capital francesa, lar da Torre Eiffel e do museu do Louvre.",
      "acceptedMatches": [
        "paris"
      ]
    },
    {
      "rank": 3,
      "name": "Roma (Itália)",
      "details": "A cidade eterna que abriga o Coliseu e o Vaticano.",
      "acceptedMatches": [
        "roma",
        "rome"
      ]
    },
    {
      "rank": 4,
      "name": "Praga (Chéquia/Rep. Tcheca)",
      "details": "Conhecida pela Ponte Carlos e o Castelo de Praga.",
      "acceptedMatches": [
        "praga",
        "prague"
      ]
    },
    {
      "rank": 5,
      "name": "Amsterdã (Países Baixos)",
      "details": "Famosa pelos seus canais charmosos e museus de arte.",
      "acceptedMatches": [
        "amsterda",
        "amsterdam"
      ]
    },
    {
      "rank": 6,
      "name": "Viena (Áustria)",
      "details": "Capital da música clássica e dos palácios imperiais.",
      "acceptedMatches": [
        "viena",
        "vienna"
      ]
    },
    {
      "rank": 7,
      "name": "Berlim (Alemanha)",
      "details": "Cidade histórica do Muro de Berlim e Portão de Brandemburgo.",
      "acceptedMatches": [
        "berlim",
        "berlin"
      ]
    },
    {
      "rank": 8,
      "name": "Madri (Espanha)",
      "details": "A ensolarada capital famosa pelo Palácio Real e Museu do Prado.",
      "acceptedMatches": [
        "madri",
        "madrid"
      ]
    },
    {
      "rank": 9,
      "name": "Atenas (Grécia)",
      "details": "O berço da civilização ocidental, dominada pela Acrópole.",
      "acceptedMatches": [
        "atenas",
        "athens"
      ]
    },
    {
      "rank": 10,
      "name": "Lisboa (Portugal)",
      "details": "Capital portuguesa das sete colinas, famosa pelos bondinhos amarelhos.",
      "acceptedMatches": [
        "lisboa",
        "lisbon"
      ]
    }
  ]
} 
];
