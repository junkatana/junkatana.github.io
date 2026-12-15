// ============================================================
//  LISTA DE PROJETOS — é só editar este arquivo para atualizar o site.
//
//  Todo texto tem duas versões: { pt: "...", en: "..." }.
//
//  Campos de cada projeto:
//    id         nome curto, usado no endereço: projeto.html?id=<id>
//    titulo     nome do jogo (texto simples ou { pt, en })
//    tipo       "port", "traducao", "romhack" ou "emulador"
//    de / para  plataforma de origem e de destino
//    status     "concluido", "em-andamento" ou "pausado"
//    capa       imagem do cartão na página inicial
//    resumo     uma ou duas frases (aparece no cartão)
//    texto      parágrafos da página do projeto (lista)
//    destaques  lista de itens com os pontos principais
//    video      arquivo .mp4 (opcional)
//    galeria    lista de { img, legenda }
//    links      lista de { texto, url }
//    creditos   lista de { texto, url } com os autores originais (url opcional)
//    versao     versão do patch para download (opcional)
//    requer     ROM original necessária para aplicar o patch (opcional)
//    variantes  versões extras do patch, cada uma com titulo, texto, passos, links e galeria (opcional)
//
//  Dica: distribua só PATCHES (.ips/.bps), nunca a ROM do jogo.
// ============================================================

const PROJETOS = [
  {
    id: "dogs-of-war",
    titulo: "Dogs of War",
    tipo: "port",
    de: "Amiga",
    para: "Mega Drive",
    status: "em-andamento",
    capa: "img/dogs-of-war/jogo-46.jpg",
    resumo: {
      pt: "Port do jogo de ação da Elite (1989) para o Mega Drive, com modo para 2 jogadores e suporte a controle de 6 botões.",
      en: "Port of Elite's 1989 action game to the Mega Drive, with 2-player co-op and 6-button controller support."
    },
    texto: {
      pt: [
        "Dogs of War é um jogo de ação de cima para baixo lançado pela Elite em 1989 para Amiga. Você é um mercenário que escolhe missões no mapa-múndi, compra armas e munição e parte para o combate, sozinho ou com um amigo.",
        "O port tem um motor próprio escrito em C e assembly 68000, com som tocado pelo Z80. Fases, armas, preços, pontuação e bônus seguem o código do Amiga, conferidos quadro a quadro com o original rodando lado a lado."
      ],
      en: [
        "Dogs of War is a top-down action game released by Elite in 1989 for the Amiga. You are a mercenary who picks missions on a world map, buys weapons and ammo and heads into battle, alone or with a friend.",
        "The port runs on its own engine written in C and 68000 assembly, with sound played by the Z80. Levels, weapons, prices, scoring and bonuses follow the Amiga code, checked frame by frame against the original running side by side."
      ]
    },
    destaques: {
      pt: ["Modo cooperativo para 2 jogadores", "Controle de 6 botões", "Mapa de missões e loja de armas do original", "Funciona em consoles NTSC e PAL"],
      en: ["2-player co-op mode", "6-button controller support", "Original mission map and weapon shop", "Works on NTSC and PAL consoles"]
    },
    video: "img/dogs-of-war/gameplay.mp4",
    galeria: [
      { img: "img/dogs-of-war/opening-ntsc.png", legenda: { pt: "Abertura", en: "Opening" } },
      { img: "img/dogs-of-war/mapa-marcador.gif", legenda: { pt: "Escolha da missão", en: "Mission select" } },
      { img: "img/dogs-of-war/selecao-de-armas.png", legenda: { pt: "Loja de armas", en: "Weapon shop" } },
      { img: "img/dogs-of-war/jogo-18.jpg", legenda: { pt: "Início da missão", en: "Mission start" } },
      { img: "img/dogs-of-war/jogo-34.jpg", legenda: { pt: "Avançando pelo cenário", en: "Moving through the level" } },
      { img: "img/dogs-of-war/jogo-60.jpg", legenda: { pt: "Combate", en: "Combat" } },
      { img: "img/dogs-of-war/mission-complete-ntsc-coop-2.png", legenda: { pt: "Dois jogadores", en: "Two players" } }
    ],
    links: [
      { texto: { pt: "Acompanhe no YouTube", en: "Follow on YouTube" }, url: "https://www.youtube.com/@junkatana" }
    ]
  },
  {
    id: "hydra-castle",
    titulo: "Hydra Castle Labyrinth",
    tipo: "port",
    de: "PC",
    para: "Mega Drive",
    status: "concluido",
    capa: "img/hydra-castle/chefe.jpg",
    resumo: {
      pt: "ROM completa para download gratuito. O metroidvania de E. Hashimoto (2011) no Mega Drive, com o castelo, oito masmorras e chefes.",
      en: "Full ROM available as a free download. E. Hashimoto's 2011 metroidvania on Mega Drive, with the castle, eight dungeons and bosses."
    },
    texto: {
      pt: [
        "Hydra Castle Labyrinth é um metroidvania gratuito criado por E. Hashimoto (Buster) em 2011. Você explora um castelo cheio de segredos, encontra armas e itens que abrem novos caminhos e enfrenta os chefes das masmorras até chegar à Hydra.",
        "A ROM completa está disponível gratuitamente no botão acima: não precisa aplicar patch nem fornecer outra ROM. Abra o arquivo .bin em um emulador de Mega Drive ou use um cartucho flash compatível com SRAM. O código-fonte, as instruções de compilação e os créditos estão no GitHub.",
        "Controles: B usa a espada, C pula, A usa a arma secundária, X/Y/Z ou baixo + A troca a arma, cima interage e Start abre o inventário.",
        "O port parte da versão em C/SDL do ptitSeb. A lógica do jogo foi adaptada para o processador do Mega Drive, os gráficos foram reduzidos para as paletas do console e as músicas, de Matajuurou, foram refeitas para os chips de som da Sega."
      ],
      en: [
        "Hydra Castle Labyrinth is a free metroidvania created by E. Hashimoto (Buster) in 2011. You explore a castle full of secrets, find weapons and items that open new paths and fight the dungeon bosses on the way to the Hydra.",
        "The complete ROM is available as a free download above: no patch or original ROM is required. Open the .bin file in a Mega Drive emulator or use an SRAM-compatible flash cartridge. Source code, build instructions and credits are available on GitHub.",
        "Controls: B swings the sword, C jumps, A uses the secondary weapon, X/Y/Z or down + A changes weapons, up interacts, and Start opens the inventory.",
        "The port is based on ptitSeb's C/SDL version. The game logic was adapted to the Mega Drive processor, the graphics were reduced to the console's palettes and the music, by Matajuurou, was rearranged for Sega's sound chips."
      ]
    },
    destaques: {
      pt: ["Jogo completo, do começo aos créditos", "Castelo e oito masmorras", "Músicas refeitas para o som do Mega Drive", "Salvamento automático a cada sala"],
      en: ["Full game, from start to credits", "Castle and eight dungeons", "Music rearranged for the Mega Drive sound chips", "Autosave in every room"]
    },
    video: "img/hydra-castle/gameplay.mp4",
    galeria: [
      { img: "img/hydra-castle/titulo.jpg", legenda: { pt: "Tela de título", en: "Title screen" } },
      { img: "img/hydra-castle/castelo.jpg", legenda: { pt: "Explorando o castelo", en: "Exploring the castle" } },
      { img: "img/hydra-castle/chefe.jpg", legenda: { pt: "Luta contra um chefe", en: "Boss fight" } },
      { img: "img/hydra-castle/masmorra.jpg", legenda: { pt: "Dentro de uma masmorra", en: "Inside a dungeon" } },
      { img: "img/hydra-castle/agua.jpg", legenda: { pt: "Masmorra alagada", en: "Flooded dungeon" } },
      { img: "img/hydra-castle/lava.jpg", legenda: { pt: "Masmorra de lava", en: "Lava dungeon" } }
    ],
    creditos: [
      { texto: { pt: "Jogo original: E. Hashimoto (Buster), 2011", en: "Original game: E. Hashimoto (Buster), 2011" } },
      { texto: { pt: "Versão em C/SDL usada como base: ptitSeb", en: "C/SDL version used as the base: ptitSeb" }, url: "https://github.com/ptitSeb/hydracastlelabyrinth" },
      { texto: { pt: "Port para 3DS, base da versão SDL: autor anônimo", en: "3DS port, base of the SDL version: anonymous author" } },
      { texto: { pt: "Música: Matajuurou", en: "Music: Matajuurou" } },
      { texto: { pt: "Port para Mega Drive: Junkatana (código no GitHub)", en: "Mega Drive port: Junkatana (code on GitHub)" }, url: "https://github.com/junkatana/Hydra-castle-md" }
    ],
    links: [
      { texto: { pt: "Baixar ROM grátis (.bin)", en: "Download free ROM (.bin)" }, url: "downloads/hydra-castle-md.bin" },
      { texto: { pt: "Código-fonte e créditos no GitHub", en: "Source code and credits on GitHub" }, url: "https://github.com/junkatana/Hydra-castle-md" },
      { texto: { pt: "Projeto original no GitHub (ptitSeb)", en: "Original project on GitHub (ptitSeb)" }, url: "https://github.com/ptitSeb/hydracastlelabyrinth" },
      { texto: { pt: "Acompanhe no YouTube", en: "Follow on YouTube" }, url: "https://www.youtube.com/@junkatana" }
    ]
  },
  {
    id: "tuxemon",
    titulo: "Tuxemon",
    tipo: "port",
    de: "PC",
    para: "Mega Drive",
    status: "concluido",
    capa: "img/tuxemon/rival.jpg",
    resumo: {
      pt: "O RPG livre de capturar monstros no Mega Drive, com a campanha Spyder inteira, em português e inglês.",
      en: "The free monster-catching RPG on Mega Drive, with the whole Spyder campaign, in English and Portuguese."
    },
    texto: {
      pt: [
        "Tuxemon é um RPG livre de capturar e treinar monstros, feito em Python por uma comunidade de código aberto. Este port leva a campanha Spyder inteira para o Mega Drive: você sai de casa, escolhe seu primeiro Tuxemon, enfrenta treinadores e monstros selvagens e atravessa cidades, rotas, cavernas e o deserto até o fim da história.",
        "São 98 mapas, 161 personagens e todos os eventos da campanha, convertidos dos mapas originais. Monstros, técnicas, estados, itens, lojas, evoluções, trocas, o PC de armazenamento e a creche seguem as regras do original. O jogo tem dia e noite, 17 músicas refeitas para os chips de som do Mega Drive, efeitos sonoros e gritos dos monstros, e salva na bateria do cartucho.",
        "Dá para jogar em português do Brasil ou em inglês: a língua é escolhida na primeira vez que o jogo liga e pode ser trocada no menu do título.",
        "Controles: setas andam, A ou C fala, examina e confirma, B corre e volta nos menus, Start abre o menu (Tuxemon, bolsa, Tuxepédia, cartão e salvar)."
      ],
      en: [
        "Tuxemon is a free monster-catching and training RPG, written in Python by an open source community. This port brings the whole Spyder campaign to the Mega Drive: you leave home, choose your first Tuxemon, face trainers and wild monsters and cross towns, routes, caves and the desert to the end of the story.",
        "It has 98 maps, 161 characters and every event of the campaign, converted from the original maps. Monsters, techniques, statuses, items, shops, evolutions, trades, the storage PC and the daycare follow the original rules. The game has day and night, 17 songs rearranged for the Mega Drive sound chips, sound effects and monster cries, and it saves to the cartridge battery.",
        "It can be played in English or Brazilian Portuguese: the language is chosen the first time the game starts and can be changed in the title menu.",
        "Controls: the arrows walk, A or C talks, examines and confirms, B runs and goes back in menus, Start opens the menu (Tuxemon, bag, Tuxepedia, card and save)."
      ]
    },
    destaques: {
      pt: ["Campanha Spyder completa, do começo ao fim", "98 mapas e 161 personagens", "Português e inglês", "17 músicas refeitas para o som do Mega Drive", "Dia e noite, salvamento na bateria"],
      en: ["Full Spyder campaign, from start to end", "98 maps and 161 characters", "English and Portuguese", "17 songs rearranged for the Mega Drive sound chips", "Day and night, battery save"]
    },
    video: "img/tuxemon/gameplay.mp4",
    galeria: [
      { img: "img/tuxemon/console.gif", legenda: { pt: "Rodando num Mega Drive de verdade", en: "Running on a real Mega Drive" } },
      { img: "img/tuxemon/titulo.gif", legenda: { pt: "A abertura animada do original", en: "The original animated title screen" } },
      { img: "img/tuxemon/cidade.jpg", legenda: { pt: "A cidade do começo", en: "The starting town" } },
      { img: "img/tuxemon/rival.jpg", legenda: { pt: "A primeira batalha", en: "The first battle" } },
      { img: "img/tuxemon/batalha.jpg", legenda: { pt: "Escolhendo a técnica", en: "Choosing a technique" } },
      { img: "img/tuxemon/estufa.jpg", legenda: { pt: "Explorando o mundo", en: "Exploring the world" } },
      { img: "img/tuxemon/deserto.jpg", legenda: { pt: "Batalha no deserto", en: "Battle in the desert" } },
      { img: "img/tuxemon/batalha2.jpg", legenda: { pt: "Monstro selvagem", en: "Wild monster" } },
      { img: "img/tuxemon/parque.jpg", legenda: { pt: "Rotas e florestas", en: "Routes and forests" } }
    ],
    creditos: [
      { texto: { pt: "Jogo original: projeto Tuxemon (William Edwards, Benjamin Bean e colaboradores), GPLv3", en: "Original game: the Tuxemon project (William Edwards, Benjamin Bean and contributors), GPLv3" }, url: "https://github.com/Tuxemon/Tuxemon" },
      { texto: { pt: "Arte e textos: autores da comunidade Tuxemon, CC BY-SA", en: "Art and texts: Tuxemon community authors, CC BY-SA" }, url: "https://tuxemon.org" },
      { texto: { pt: "Música: JRPG Collection, de Yubatake (CC BY 3.0)", en: "Music: JRPG Collection by Yubatake (CC BY 3.0)" } },
      { texto: { pt: "Port para Mega Drive: Junkatana", en: "Mega Drive port: Junkatana" } }
    ],
    links: [
      { texto: { pt: "Baixar a ROM (itch.io)", en: "Download the ROM (itch.io)" }, url: "https://junkatana.itch.io/tuxemon-md" },
      { texto: { pt: "Código-fonte (GitHub)", en: "Source code (GitHub)" }, url: "https://github.com/junkatana/tuxemon-md-port" },
      { texto: { pt: "Projeto original (Tuxemon)", en: "Original project (Tuxemon)" }, url: "https://tuxemon.org" },
      { texto: { pt: "Acompanhe no YouTube", en: "Follow on YouTube" }, url: "https://www.youtube.com/@junkatana" }
    ]
  },
  {
    id: "shining-in-the-darkness",
    titulo: "Shining in the Darkness — Map Hack",
    tipo: "romhack",
    de: "Mega Drive",
    para: "Mega Drive",
    status: "concluido",
    capa: "img/shining/bau.png",
    resumo: {
      pt: "Minimapa nativo nas dungeons, com portas e baús marcados. Versões em português e inglês.",
      en: "A native minimap in the dungeons, with doors and chests marked. Portuguese and English versions."
    },
    texto: {
      pt: [
        "Shining in the Darkness é um RPG em primeira pessoa, e se perder nos labirintos faz parte do jogo, mas pode ser cansativo. Este hack adiciona um minimapa que se desenha sozinho conforme você anda.",
        "O minimapa está dentro da própria ROM, escrito em código 68000 e desenhado pelo VDP do Mega Drive. Não depende de plugins nem de programas extras, e foi testado nos emuladores Genesis Plus GX e BlastEm."
      ],
      en: [
        "Shining in the Darkness is a first-person RPG, and getting lost in its mazes is part of the game, but it can get tiring. This hack adds a minimap that draws itself as you walk.",
        "The minimap lives inside the ROM itself, written in 68000 code and drawn by the Mega Drive's VDP. It needs no plugins or extra software, and was tested on the Genesis Plus GX and BlastEm emulators."
      ]
    },
    destaques: {
      pt: ["Aparece só durante a exploração e some em menus e batalhas", "Caminhos já percorridos em cinza, sua posição em amarelo", "Portas em branco e baús em dourado", "Versões para a ROM brasileira (MAPA) e americana/europeia (MAP)"],
      en: ["Shows only while exploring and hides in menus and battles", "Explored paths in grey, your position in yellow", "Doors in white and chests in gold", "Versions for the Brazilian ROM (MAPA) and the US/European ROM (MAP)"]
    },
    galeria: [
      { img: "img/shining/bau.png", legenda: { pt: "Minimapa ao lado da visão em primeira pessoa", en: "Minimap next to the first-person view" } },
      { img: "img/shining/mapa.png", legenda: { pt: "Borda do mapa e objetos", en: "Map border and objects" } },
      { img: "img/shining/map-en.png", legenda: { pt: "Versão em inglês", en: "English version" } },
      { img: "img/shining/menu.png", legenda: { pt: "O minimapa some nos menus", en: "The minimap hides in menus" } }
    ],
    links: [
      { texto: { pt: "Baixar IPS (ROM brasileira)", en: "Download IPS (Brazilian ROM)" }, url: "downloads/shining-in-the-darkness-map-hack-1.3-br.ips" },
      { texto: { pt: "Baixar IPS (ROM USA/Europa)", en: "Download IPS (USA/Europe ROM)" }, url: "downloads/shining-in-the-darkness-map-hack-1.3-us.ips" }
    ],
    versao: "1.3",
    requer: {
      pt: ["Shining in the Darkness (Brazil) — CRC32 3EE2BBC4", "Shining in the Darkness (USA, Europe) — CRC32 4D2785BC"],
      en: ["Shining in the Darkness (Brazil) — CRC32 3EE2BBC4", "Shining in the Darkness (USA, Europe) — CRC32 4D2785BC"]
    }
  },
  {
    id: "phantasy-star",
    titulo: "Phantasy Star — Map Hack",
    tipo: "romhack",
    de: "Master System",
    para: "Master System",
    status: "concluido",
    capa: "img/phantasy-star/porta-patch.png",
    resumo: {
      pt: "Minimapa automático nas dungeons, feito em código Z80 dentro da própria ROM. Versões para a ROM brasileira e a americana/europeia.",
      en: "An automatic minimap in the dungeons, written in Z80 code inside the ROM itself. Versions for the Brazilian and the US/European ROM."
    },
    texto: {
      pt: [
        "As dungeons em 3D de Phantasy Star impressionavam em 1987, mas quase todo mundo precisava desenhar o mapa no papel. Este hack coloca um minimapa no canto da tela que vai sendo preenchido enquanto você explora.",
        "Tudo é código Z80 dentro da ROM, pensado para o hardware do Master System: não precisa apertar Pause nem abrir outra tela, e o save do jogo continua o mesmo."
      ],
      en: [
        "Phantasy Star's 3D dungeons were stunning in 1987, but almost everyone had to draw the maps on paper. This hack puts a minimap in the corner of the screen that fills in as you explore.",
        "Everything is Z80 code inside the ROM, made for the Master System hardware: no need to press Pause or open another screen, and save files stay compatible."
      ]
    },
    destaques: {
      pt: ["Painel de 48 × 56 pixels, sempre visível ao andar e virar", "Registra portas atravessadas", "Compatível com o save original", "Versões para a ROM brasileira (MAPA), americana/europeia (MAP) e a tradução do SMS Power"],
      en: ["48 × 56 pixel panel, always visible while walking and turning", "Records doors you walk through", "Compatible with original save files", "Versions for the Brazilian ROM (MAPA), the US/European ROM (MAP) and the SMS Power retranslation"]
    },
    galeria: [
      { img: "img/phantasy-star/demo.gif", legenda: { pt: "O minimapa em ação", en: "The minimap in action" } },
      { img: "img/phantasy-star/titulo-patch.png", legenda: { pt: "Tela de título", en: "Title screen" } },
      { img: "img/phantasy-star/porta-patch.png", legenda: { pt: "Dungeon com o minimapa", en: "Dungeon with the minimap" } },
      { img: "img/phantasy-star/caminho.png", legenda: { pt: "Caminho registrado", en: "Recorded path" } },
      { img: "img/phantasy-star/bau-dialogo.png", legenda: { pt: "O minimapa some nas caixas de diálogo", en: "The minimap hides in dialogue boxes" } },
      { img: "img/phantasy-star/br-caminho.png", legenda: { pt: "Versão brasileira, com o título MAPA", en: "Brazilian version, titled MAPA" } },
      { img: "img/phantasy-star/br-dungeon-azul.png", legenda: { pt: "Versão brasileira em uma dungeon azul", en: "Brazilian version in a blue dungeon" } },
      { img: "img/phantasy-star/cidade-patch.png", legenda: { pt: "Fora da dungeon, nada muda", en: "Outside dungeons, nothing changes" } }
    ],
    links: [
      { texto: { pt: "Baixar IPS (ROM brasileira)", en: "Download IPS (Brazilian ROM)" }, url: "downloads/phantasy-star-sms-map-hack-v3-br.ips" },
      { texto: { pt: "Baixar IPS (ROM USA/Europa)", en: "Download IPS (USA/Europe ROM)" }, url: "downloads/phantasy-star-sms-map-hack-v3-us.ips" }
    ],
    variantes: [
      {
        titulo: { pt: "Versão para a tradução do SMS Power (EN 2.6.1)", en: "Version for the SMS Power retranslation (EN 2.6.1)" },
        texto: {
          pt: [
            "A retradução do grupo SMS Power parte da versão japonesa original e traz várias melhorias de qualidade de vida: menu de opções no jogo (velocidade de caminhada, metade das batalhas, fonte), suporte a controle de Mega Drive e um roteiro revisado. Este patch adapta o minimapa V3 para essa versão, com os ganchos reescritos para o código dela.",
            "Novo na versão 2.0: áreas diferentes que usam o mesmo layout não misturam mais os rastros, e a exploração é gravada junto com cada um dos sete saves (use Save antes de desligar; caminhar não faz autosave).",
            "A tradução é do SMS Power, não minha: baixe-a no site oficial deles. Este IPS contém só o minimapa e é aplicado por cima da tradução inglesa normal (não a literal)."
          ],
          en: [
            "The SMS Power retranslation is based on the original Japanese release and adds many quality-of-life improvements: an in-game options menu (walk speed, half battles, font), Mega Drive controller support and a revised script. This patch adapts the V3 minimap to that version, with its hooks rewritten for that code.",
            "New in version 2.0: different areas that share a layout no longer mix their trails, and exploration is stored with each of the seven save slots (use Save before switching off; walking does not autosave).",
            "The translation is by SMS Power, not me: get it from their official page. This IPS contains only the minimap and goes on top of the normal English translation (not the literal one)."
          ]
        },
        passos: {
          pt: [
            "Pegue a ROM Phantasy Star (Japan) — CRC32 6605D36A",
            "Aplique a tradução do SMS Power 2.6.1, arquivo ps1jert.en.ips (inglês normal) — resultado CRC32 2CD659D4",
            "Aplique o IPS do minimapa abaixo",
            "Em flashcart: precisa de mapper Sega e pelo menos 32 KiB de SRAM; sem isso o mapa se desliga sozinho para proteger os saves"
          ],
          en: [
            "Get the Phantasy Star (Japan) ROM — CRC32 6605D36A",
            "Apply the SMS Power 2.6.1 translation, file ps1jert.en.ips (normal English) — result CRC32 2CD659D4",
            "Apply the minimap IPS below",
            "On a flashcart: needs a Sega mapper and at least 32 KiB of SRAM; without it the map switches itself off to protect your saves"
          ]
        },
        links: [
          { texto: { pt: "Baixar IPS (SMS Power EN 2.6.1)", en: "Download IPS (SMS Power EN 2.6.1)" }, url: "downloads/phantasy-star-smspower-en-2.6.1-map-hack-2.0.ips" },
          { texto: { pt: "Tradução no SMS Power", en: "Translation at SMS Power" }, url: "https://www.smspower.org/Translations/PhantasyStar-SMS-EN" }
        ],
        galeria: [
          { img: "img/phantasy-star/smspower-dungeon.png", legenda: { pt: "Minimapa na versão do SMS Power", en: "Minimap on the SMS Power version" } },
          { img: "img/phantasy-star/smspower-dungeon-azul.png", legenda: { pt: "Dungeon azul", en: "Blue dungeon" } },
          { img: "img/phantasy-star/smspower-opcoes.png", legenda: { pt: "Menu de opções da tradução do SMS Power", en: "SMS Power options menu" } }
        ]
      }
    ],
    versao: "V3",
    requer: {
      pt: ["Phantasy Star (Brazil) — CRC32 75971BEF", "Phantasy Star (USA, Europe) (Rev A) — CRC32 00BEF1D7"],
      en: ["Phantasy Star (Brazil) — CRC32 75971BEF", "Phantasy Star (USA, Europe) (Rev A) — CRC32 00BEF1D7"]
    }
  },
  {
    id: "starflight",
    titulo: { pt: "Starflight — Tradução PT-BR", en: "Starflight — Portuguese Translation" },
    tipo: "traducao",
    de: "Mega Drive",
    para: "Mega Drive",
    status: "em-andamento",
    capa: "img/starflight/transmissao-amigavel.png",
    resumo: {
      pt: "Tradução para o português do clássico de exploração espacial. Todos os 731 textos traduzidos, fonte com acentos e telas da estação redesenhadas.",
      en: "Brazilian Portuguese translation of the classic space exploration game. All 731 text entries translated, a font with accents and redrawn station screens."
    },
    texto: {
      pt: [
        "Starflight chegou ao Mega Drive em 1991, publicado pela Electronic Arts, a partir do clássico que a Binary Systems lançou no PC em 1986. Você é capitão de uma nave da Interstel, sai da estação de Arth com uma tripulação recrutada por você e explora uma galáxia aberta com centenas de estrelas e planetas: pousa para minerar e catalogar vida, negocia, foge ou luta com alienígenas e junta pistas para descobrir por que as estrelas estão explodindo.",
        "Quase tudo que importa no jogo vem das conversas com as raças alienígenas, e era aí que o inglês mais atrapalhava. A tradução respeita o jeito de falar de cada uma: os Spemin são fanfarrões e covardes, os Thrynn sibilam (SSOMOS, IMPERRIO), os Velox falam com gramática quebrada (EU SER, NOS ESTA RENDE), os Elowan são poéticos e arcaicos (SEDE BEM-VINDOS, DIZEI) e os Mechan 9 e a sonda Nomad falam como máquinas.",
        "A fonte do jogo não tinha acentos: nove letras acentuadas foram desenhadas no lugar de símbolos que nenhum texto usava. Os títulos gráficos das telas da estação foram redesenhados com as letras do próprio jogo. A tradução foi feita sobre o hack Enhanced Colors, que melhora as cores do jogo, e as pistas da história usam um glossário fixo (OS ANTIGOS, VELHO IMPÉRIO, PLANETA CRISTAL...). Coordenadas e números, que também são pistas, não foram alterados.",
        "Esta versão foi testada do início do jogo até o primeiro contato com alienígenas. Ainda faltam a barra do mapa estelar, os nomes dos minerais e das raças na criação de tripulantes, e a revisão do restante da campanha. Relatos de texto estranho são bem-vindos."
      ],
      en: [
        "Starflight came to the Mega Drive in 1991, published by Electronic Arts, based on the classic Binary Systems released on PC in 1986. You are the captain of an Interstel ship, leaving Arth station with a crew you recruited to explore an open galaxy with hundreds of stars and planets: land to mine and catalogue life, trade, flee or fight aliens, and piece together clues to find out why stars are exploding.",
        "Almost everything that matters in the game comes from talking to alien races, which is where English got in the way the most. The translation keeps each race's voice: the Spemin are boastful cowards, the Thrynn hiss, the Velox speak in broken grammar, the Elowan are poetic and archaic, and the Mechan 9 and the Nomad probe talk like machines.",
        "The game's font had no accents: nine accented letters were drawn in place of symbols no text used. The graphic titles of the station screens were redrawn with the game's own letters. The translation is built on the Enhanced Colors hack, which improves the game's colours, and story clues use a fixed glossary. Coordinates and numbers, which are also clues, were left untouched.",
        "This release was tested from the start of the game up to the first alien contact. The starmap bar, mineral names, race names in crew creation and a review of the rest of the campaign are still to come. Reports of odd text are welcome."
      ]
    },
    destaques: {
      pt: ["731 de 731 textos em português, incluindo 448 falas alienígenas", "Acentos: Á É Í Ó Ú Ã Õ Ç Ê", "Telas da estação com títulos e botões redesenhados", "Testado no Genesis Plus GX, do início ao primeiro contato", "Tradução independente (freelancer)"],
      en: ["731 of 731 text entries in Portuguese, including 448 alien lines", "Accents: Á É Í Ó Ú Ã Õ Ç Ê", "Station screens with redrawn titles and buttons", "Tested on Genesis Plus GX, from the start to first contact", "Independent (freelance) translation"]
    },
    galeria: [
      { img: "img/starflight/transmissao-amigavel.png", legenda: { pt: "Primeiro contato: VIEMOS EM PAZ E GOSTARIAMOS DE NOS COMUNICAR", en: "First contact, translated: “we come in peace and would like to communicate”" } },
      { img: "img/starflight/resposta-alien-1.png", legenda: { pt: "Resposta de uma raça alienígena", en: "An alien race replies" } },
      { img: "img/starflight/resposta-alien-2.png", legenda: { pt: "Cada raça tem seu jeito de falar", en: "Every race has its own way of speaking" } },
      { img: "img/starflight/construir-nave.png", legenda: { pt: "Construir Nave, com título e botões redesenhados", en: "Ship Configuration, with redrawn title and buttons" } },
      { img: "img/starflight/pessoal-novo-tripulante.png", legenda: { pt: "Pessoal: nome do novo tripulante", en: "Personnel: naming a new crew member" } },
      { img: "img/starflight/alocacao-da-equipe.png", legenda: { pt: "Alocação da equipe", en: "Crew assignment" } },
      { img: "img/starflight/posto-de-troca-compra.png", legenda: { pt: "Posto de Troca", en: "Trade Depot" } },
      { img: "img/starflight/camara-de-descompressao.png", legenda: { pt: "Câmara de descompressão", en: "Airlock" } },
      { img: "img/starflight/menu-navegador.png", legenda: { pt: "Menu do navegador na ponte de comando", en: "Navigator menu on the bridge" } },
      { img: "img/starflight/objeto-desconhecido.png", legenda: { pt: "IDENTIFICAMOS UM OBJETO DESCONHECIDO", en: "Unknown object detected" } },
      { img: "img/starflight/mensagem-recebida.png", legenda: { pt: "Mensagem recebida", en: "Incoming message" } },
      { img: "img/starflight/operacoes-salvar.png", legenda: { pt: "Operações: salvar o jogo", en: "Operations: saving the game" } }
    ],
    links: [
      { texto: { pt: "Baixar IPS", en: "Download IPS" }, url: "downloads/starflight-md-traducao-ptbr-1.1.ips" }
    ],
    versao: "1.1",
    requer: {
      pt: ["Starflight (Enhanced Colors), em inglês — CRC32 2E858452", "Não use a ROM USA original. Depois do patch: CRC32 3F2F6D2C"],
      en: ["Starflight (Enhanced Colors), English — CRC32 2E858452", "Do not use the original USA ROM. After patching: CRC32 3F2F6D2C"]
    }
  },
  {
    id: "genecyst-revival",
    titulo: "Genecyst Revival",
    tipo: "emulador",
    de: "PC (Windows / Linux)",
    para: "PC (Windows / Linux)",
    status: "em-andamento",
    capa: "img/genecyst/title.png",
    resumo: {
      pt: "Uma recriação do lendário emulador Genecyst de 1997, com o visual original e um núcleo de emulação moderno.",
      en: "A recreation of the legendary 1997 Genecyst emulator, with its original look and a modern emulation core."
    },
    texto: {
      pt: [
        "Em 1997 a Bloodlust Software (os criadores do NESticle) lançou o Genecyst, um emulador de Mega Drive para DOS com uma personalidade única: a interface desenhada por cima do jogo, a barra de menus pingando sangue, a cruz dourada como ponteiro do mouse. Para muita gente, foi a primeira vez que um jogo de Mega Drive rodou no PC.",
        "O código-fonte nunca foi lançado. O Genecyst Revival é um programa novo que reconstrói essa experiência pixel por pixel, medindo o original rodando no DOSBox, mas usa o Genesis Plus GX por baixo para emular os jogos com precisão. Roda em Windows e Linux e é código aberto.",
        "Os arquivos antigos continuam funcionando: save states .GS0–.GS9, SRAM .GSV e listas de patches .PAT."
      ],
      en: [
        "In 1997 Bloodlust Software (the people behind NESticle) released Genecyst, a DOS Mega Drive emulator with a personality of its own: a GUI drawn right over the game, a menu bar dripping blood, a golden cross for a mouse pointer. For many of us it was the first time a Mega Drive game ran on a PC.",
        "The source code was never released. Genecyst Revival is a brand new program that rebuilds that experience pixel by pixel, measured against the original running under DOSBox, with Genesis Plus GX underneath for accurate emulation. It runs on Windows and Linux and is open source.",
        "Your old files keep working: .GS0–.GS9 save states, .GSV SRAM and .PAT patch lists."
      ]
    },
    destaques: {
      pt: ["Menus, janelas, fontes e cores do original", "Mesmas teclas de atalho (F5/F7 para salvar e carregar)", "Filtros de vídeo: Scale2x, 2xSaI, Scanlines, TV, CRT", "Tela cheia, controles USB e interface que se esconde sozinha"],
      en: ["The original menus, windows, fonts and colours", "Same hotkeys (F5/F7 to save and load state)", "Video filters: Scale2x, 2xSaI, Scanlines, TV, CRT", "Fullscreen, USB controllers and an auto-hiding GUI"]
    },
    galeria: [
      { img: "img/genecyst/title.png", legenda: { pt: "Rodando um jogo de Mega Drive", en: "Running a Mega Drive game" } },
      { img: "img/genecyst/menus.png", legenda: { pt: "Os menus com o sangue escorrendo", en: "The menus with dripping blood" } },
      { img: "img/genecyst/load-rom.png", legenda: { pt: "Carregar ROM", en: "Load ROM" } },
      { img: "img/genecyst/viewers.png", legenda: { pt: "Visualizadores de paleta e padrões", en: "Palette and pattern viewers" } },
      { img: "img/genecyst/patcher.png", legenda: { pt: "Patcher com códigos Game Genie", en: "Game Genie patcher" } },
      { img: "img/genecyst/input.png", legenda: { pt: "Configuração de controles", en: "Input settings" } },
      { img: "img/genecyst/fm-info.png", legenda: { pt: "Informações do som FM", en: "FM sound info" } },
      { img: "img/genecyst/filter-crt.png", legenda: { pt: "Filtro CRT", en: "CRT filter" } },
      { img: "img/genecyst/filter-2xsai.png", legenda: { pt: "Filtro 2xSaI", en: "2xSaI filter" } }
    ],
    links: [
      { texto: { pt: "Baixar para Windows", en: "Download for Windows" }, url: "https://github.com/junkatana/genecyst-revival/releases/latest/download/genecyst-windows-x86_64.zip" },
      { texto: { pt: "Baixar para Linux", en: "Download for Linux" }, url: "https://github.com/junkatana/genecyst-revival/releases/latest/download/genecyst-linux-x86_64.tar.gz" },
      { texto: { pt: "Código no GitHub", en: "Source on GitHub" }, url: "https://github.com/junkatana/genecyst-revival" }
    ]
  },
  {
    id: "md-tracker",
    titulo: "MD Tracker",
    tipo: "ferramenta",
    de: { pt: "Celular / PC", en: "Phone / PC" },
    para: "Mega Drive",
    status: "em-andamento",
    capa: "img/md-tracker/capa.webp",
    resumo: {
      pt: "Um tracker para compor música de Mega Drive direto no celular, com o som do YM2612 e do PSG emulado e exportação para VGM.",
      en: "A tracker for composing Mega Drive music right on your phone, with an emulated YM2612 and PSG and VGM export."
    },
    texto: {
      pt: [
        "O MD Tracker é um app de música feito para o celular. Ele funciona como os trackers clássicos (DefleMask, Furnace): a música é escrita em linhas e canais, e cada canal é um dos chips de som do Mega Drive. São 6 canais FM do YM2612, 3 ondas quadradas e 1 canal de ruído do PSG.",
        "O som é emulado em tempo real, então o que você ouve no celular é o que o console vai tocar. Ao terminar, exporte um .vgm e coloque no seu jogo com o SGDK, ou salve um .dmf para abrir no DefleMask e no Furnace.",
        "Vem com uma biblioteca de instrumentos para ouvir antes de usar: 184 instrumentos (violões, metais, cordas, bateria, sintetizadores, efeitos e sons de PSG) e mais 29.697 tirados das trilhas de 637 jogos de Mega Drive.",
        "Funciona sem internet depois da primeira visita e pode ser instalado como app no Android. Também aceita teclado MIDI por USB ou Bluetooth."
      ],
      en: [
        "MD Tracker is a music app made for phones. It works like the classic trackers (DefleMask, Furnace): music is written in rows and channels, and every channel is one of the Mega Drive sound chips. That's 6 FM channels from the YM2612, plus 3 square waves and 1 noise channel from the PSG.",
        "The sound is emulated in real time, so what you hear on your phone is what the console will play. When you're done, export a .vgm and drop it into your game with SGDK, or save a .dmf to open in DefleMask and Furnace.",
        "It ships with an instrument library you can listen to before using: 184 instruments (guitars, brass, strings, drums, synths, effects and PSG sounds) plus 29,697 more taken from the soundtracks of 637 Mega Drive games.",
        "It works offline after the first visit and can be installed as an app on Android. MIDI keyboards over USB or Bluetooth work too."
      ]
    },
    destaques: {
      pt: ["6 canais FM + 3 quadradas + ruído", "Biblioteca com 184 instrumentos + 29.697 de jogos", "Seleção de blocos com toque longo", "Desfazer e refazer na tela", "Abre e salva .dmf; exporta .vgm e .wav", "Teclado MIDI USB e Bluetooth"],
      en: ["6 FM channels + 3 squares + noise", "Library with 184 instruments + 29,697 from games", "Block selection with a long press", "On-screen undo and redo", "Opens and saves .dmf; exports .vgm and .wav", "USB and Bluetooth MIDI keyboards"]
    },
    galeria: [
      { img: "img/md-tracker/padrao.webp", legenda: { pt: "Editor de padrão tocando a demo", en: "Pattern editor playing the demo" } },
      { img: "img/md-tracker/biblioteca.webp", legenda: { pt: "Biblioteca: ouça à esquerda, escolha à direita", en: "Library: listen on the left, pick on the right" } },
      { img: "img/md-tracker/selecao.webp", legenda: { pt: "Seleção de bloco com toque longo", en: "Block selection with a long press" } },
      { img: "img/md-tracker/operadores.webp", legenda: { pt: "Editor dos 4 operadores FM", en: "Editor for the 4 FM operators" } },
      { img: "img/md-tracker/ordem.webp", legenda: { pt: "Ordem da música", en: "Song order" } },
      { img: "img/md-tracker/arquivo.webp", legenda: { pt: "Exportar para o jogo e MIDI", en: "Export to your game and MIDI" } }
    ],
    links: [
      { texto: { pt: "Abrir o MD Tracker", en: "Open MD Tracker" }, url: "md-tracker/" },
      { texto: { pt: "Tutorial completo", en: "Full tutorial" }, url: "md-tracker-tutorial.html" }
    ]
  },
  {
    id: "solstice",
    titulo: { pt: "Solstice — Tradução PT-BR", en: "Solstice — Portuguese Translation" },
    tipo: "traducao",
    de: "NES",
    para: "NES",
    status: "concluido",
    capa: "img/solstice/titulo.png",
    resumo: {
      pt: "Tradução para o português de Solstice: The Quest for the Staff of Demnos, lançada em 2009. Textos acentuados e gráficos editados.",
      en: "Brazilian Portuguese translation of Solstice: The Quest for the Staff of Demnos, released in 2009. Accented text and edited graphics."
    },
    texto: {
      pt: [
        "Solstice (Software Creations, 1990) é um jogo de aventura e quebra-cabeças em visão isométrica para o NES. O mago Shadax precisa atravessar as salas de um castelo para reunir as partes do Cajado de Demnos e salvar a princesa Eleanor.",
        "Esta tradução foi lançada em 18/08/2009 e é o único trabalho de romhacking daquela época que ainda existe na internet, preservado no PO.B.R.E. Todos os textos foram traduzidos e acentuados, e foi a primeira vez que Junkatana editou os gráficos de um jogo, incluindo o logotipo \"Solstício\" da tela de título.",
        "Os textos foram traduzidos em dois dias. O que mais deu trabalho foram os gráficos, editados na raça, sem as ferramentas e a experiência de hoje."
      ],
      en: [
        "Solstice (Software Creations, 1990) is an isometric adventure and puzzle game for the NES. The wizard Shadax must make his way through the rooms of a castle to gather the pieces of the Staff of Demnos and rescue Princess Eleanor.",
        "This translation was released on 08/18/2009 and is the only romhacking work from that time still available online, preserved on PO.B.R.E. All text was translated with proper accents, and it was the first time Junkatana edited a game's graphics, including the \"Solstício\" logo on the title screen.",
        "The text took two days to translate. The graphics were the hard part, edited by sheer persistence, without today's tools and experience."
      ]
    },
    destaques: {
      pt: ["100% dos textos traduzidos e acentuados", "Gráficos editados, inclusive o logotipo", "Versão 1.0, lançada em 18/08/2009", "Preservada no PO.B.R.E"],
      en: ["100% of the text translated, with accents", "Edited graphics, including the logo", "Version 1.0, released on 08/18/2009", "Preserved on PO.B.R.E"]
    },
    galeria: [
      { img: "img/solstice/titulo.png", legenda: { pt: "Tela de título com o logotipo traduzido", en: "Title screen with the translated logo" } },
      { img: "img/solstice/historia.png", legenda: { pt: "Abertura", en: "Opening" } },
      { img: "img/solstice/inventario.png", legenda: { pt: "Tela de itens", en: "Item screen" } }
    ],
    links: [
      { texto: { pt: "Baixar IPS", en: "Download IPS" }, url: "downloads/solstice-nes-traducao-ptbr-1.0.ips" },
      { texto: { pt: "Página no PO.B.R.E", en: "PO.B.R.E page" }, url: "https://romhackers.org/traducoes/console/nes/solstice-the-quest-for-the-staff-of-demnos-junkatana/" }
    ],
    versao: "1.0",
    requer: {
      pt: ["Solstice - The Quest for the Staff of Demnos (U) [!] — CRC32 1D60732E"],
      en: ["Solstice - The Quest for the Staff of Demnos (U) [!] — CRC32 1D60732E"]
    }
  }
];
