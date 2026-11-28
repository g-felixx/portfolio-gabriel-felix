/* =====================================================================
   DADOS DO SITE  (edite este arquivo; não precisa mexer no resto)
   ===================================================================== */

const CONFIG={
  // WhatsApp: só números, com DDI e DDD. Exemplo: '5513999999999'
  whatsapp:'5513998057017',
  mensagemWhatsapp:'Olá, Gabriel! Vi seu portfólio e quero saber mais sobre o seu trabalho.',
  instagram:'https://www.instagram.com/g_felixx_/',
  instagramDm:'https://ig.me/m/g_felixx_',   // abre a conversa direta no Instagram

  // Onde ficam os arquivos. Cada vídeo/foto usa só o NOME do arquivo (campo "arquivo").
  //   capa  = pastaCapas + arquivo + '.jpg'   (aparece enquanto o vídeo carrega e nos cards)
  //   vídeo = pastaVideos + arquivo + '.mp4'  (pode estar em outro endereço)
  //   foto  = pastaFotos + arquivo + '.jpg'
  pastaCapas:'assets/img/capas/',
  pastaFotos:'assets/img/fotos/',
  pastaPrints:'assets/img/prints/',
  pastaVideos:'https://SEU-ENDERECO-DE-VIDEOS/videos/',   // ou 'assets/videos/' se for hospedar junto
};

// Três números grandes do topo do site (abaixo do nome).
const PERFIL_STATS=[["+30","clientes"],["+500","vídeos"],["+20M","views"]];

// Números da seção "Resultados" (pode ter de 2 a 4 itens).
const GERAIS=[["+20M","visualizações somadas"],["+30","clientes atendidos"],["+500","vídeos produzidos"]];

/* Depoimentos reais dos clientes. Enquanto as listas estiverem vazias, o site mostra espaços tracejados.
   prints: arquivo = nome do print em assets/img/prints/ (com extensão, ex.: 'bicudos-01.png'; sem extensão vale .jpg)
   frases: a frase em destaque, com nome, marca e (opcional) o resultado.
   Exemplo:
   prints:[{arquivo:'cliente-01.jpg',marca:'Nome da marca'}],
   frases:[{texto:'Frase do cliente.',nome:'Fulano',marca:'Nome da marca',resultado:'3x mais pedidos'}] */
const DEPOIMENTOS={
  prints:[],
  frases:[]
};

/* Cada marca:
   - videos: titulo, views e arquivo (nome do arquivo sem extensão; deixe '' enquanto não tiver)
   - fotos : titulo e arquivo
   O primeiro vídeo é o destaque da página da marca; os 2 primeiros formam o story. */
const MARCAS=[
 {id:"bicudos-honda",nome:"Bicudos Honda Registro",curto:"Bicudos Honda",sig:"BH",nicho:"Motos e concessionária",hue:265,periodo:"Jan a Jun 2026",
  desafio:"Concessionária com boa vitrine física, mas pouca presença no digital para atrair quem pesquisa moto antes de ir à loja.",
  estrategia:[["Moto em destaque","Vídeo de cada modelo com preço, parcela e entrada logo no começo."],["Entrega ao cliente","Registro da retirada da moto zero com a família, que gera prova social."],["Chamada para a loja","Todo vídeo termina com convite para visita e simulação no WhatsApp."]],
  resultados:[["1,8M","visualizações"],["+12 mil","seguidores"],["3x","simulações pelo WhatsApp"]],
  videos:[
    {titulo:"Chegou a nova da linha",views:"820 mil",arquivo:''},
    {titulo:"Entrega da moto zero",views:"540 mil",arquivo:''},
    {titulo:"Quanto custa de parcela",views:"310 mil",arquivo:''},
    {titulo:"Bastidor da oficina",views:"190 mil",arquivo:''},
    {titulo:"Dicas antes de comprar",views:"150 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"agrojecas",nome:"Agrojecas",curto:"Agrojecas",sig:"AG",nicho:"Agropecuária",hue:150,periodo:"Fev a Jul 2026",
  desafio:"Agropecuária tradicional da região, com clientela fiel e pouca visibilidade para quem ainda não conhecia a loja.",
  estrategia:[["Produto na prática","Vídeos curtos mostrando uso de ração, insumos e ferramentas no dia a dia."],["Dica do balcão","Atendentes explicam dúvidas comuns do produtor em 30 segundos."],["Oferta da semana","Calendário fixo de promoções com chamada para o balcão e o delivery."]],
  resultados:[["1,2M","visualizações"],["+8 mil","seguidores"],["2,4x","pedidos pelo WhatsApp"]],
  videos:[
    {titulo:"Qual ração escolher",views:"620 mil",arquivo:''},
    {titulo:"Dica do balcão",views:"340 mil",arquivo:''},
    {titulo:"Oferta da semana",views:"210 mil",arquivo:''},
    {titulo:"Chegou carga nova",views:"110 mil",arquivo:''},
    {titulo:"Cuidados com o gado",views:"60 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"c3-volantes",nome:"C3 Volantes",curto:"C3 Volantes",sig:"C3",nicho:"Acessórios automotivos",hue:220,periodo:"Mar a Ago 2026",
  desafio:"Loja especializada em volantes que vendia pouco fora da cidade e precisava mostrar o resultado do trabalho.",
  estrategia:[["Antes e depois","Transformação do volante filmada em vertical, com som ambiente."],["Modelo por carro","Série por marca e modelo, que ajuda na busca e no salvamento."],["Orçamento rápido","Chamada para enviar a foto do volante e receber o valor."]],
  resultados:[["2,1M","visualizações"],["+15 mil","seguidores"],["38%","das vendas vindas do Instagram"]],
  videos:[
    {titulo:"Volante antes e depois",views:"1,1M",arquivo:''},
    {titulo:"Processo de costura",views:"720 mil",arquivo:''},
    {titulo:"Volante esportivo",views:"400 mil",arquivo:''},
    {titulo:"Cliente recebe o carro",views:"160 mil",arquivo:''},
    {titulo:"Como pedir orçamento",views:"90 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"sodie-doces",nome:"Sodie Doces",curto:"Sodie Doces",sig:"SD",nicho:"Confeitaria",hue:285,periodo:"Abr a Set 2026",
  desafio:"Confeitaria com produto bonito e saboroso, mas encomendas concentradas em poucas datas do ano.",
  estrategia:[["Doce em close","Imagens de textura, cobertura e corte, com som de preparo."],["Encomenda por data","Vídeos pensados para Páscoa, Dia das Mães, festas e fim de ano."],["Bastidor da cozinha","Rotina de produção que aproxima o cliente e justifica o valor."]],
  resultados:[["1,4M","visualizações"],["+9 mil","seguidores"],["2,8x","encomendas no mês de pico"]],
  videos:[
    {titulo:"Bolo cortado em câmera lenta",views:"680 mil",arquivo:''},
    {titulo:"Montagem da caixa de doces",views:"410 mil",arquivo:''},
    {titulo:"Como encomendar",views:"240 mil",arquivo:''},
    {titulo:"Bastidor da cozinha",views:"120 mil",arquivo:''},
    {titulo:"Sabor mais pedido",views:"70 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"essencial-cosmeticos",nome:"Essencial Cosméticos",curto:"Essencial",sig:"EC",nicho:"Cosméticos",hue:170,periodo:"Mai a Out 2026",
  desafio:"Loja de cosméticos com bom mix de produtos e dificuldade para se destacar entre tantas marcas nas redes.",
  estrategia:[["Produto em uso","Aplicação e resultado mostrados de forma simples, sem exagero."],["Série de dicas","Rotina de cuidados por tipo de pele e de cabelo."],["Novidades da semana","Vídeo de chegada de produtos com preço e disponibilidade."]],
  resultados:[["1,1M","visualizações"],["+7 mil","seguidores"],["+5 mil","salvamentos"]],
  videos:[
    {titulo:"Rotina de cuidados em 3 passos",views:"590 mil",arquivo:''},
    {titulo:"Chegou na loja",views:"330 mil",arquivo:''},
    {titulo:"Teste de produto",views:"150 mil",arquivo:''},
    {titulo:"Dica para cabelo",views:"90 mil",arquivo:''},
    {titulo:"Mais vendidos do mês",views:"40 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"escolinha-corinthians",nome:"Escolinha de Futebol do Corinthians",curto:"Escolinha",sig:"EF",nicho:"Escola de esportes",hue:240,periodo:"Jan a Nov 2026",
  desafio:"Escolinha que precisava encher turmas e mostrar para os pais a qualidade do treino e o ambiente.",
  estrategia:[["Treino em destaque","Lances, evolução dos alunos e cuidado dos professores em vídeo curto."],["Prova para os pais","Depoimentos de pais e momentos de conquista dos alunos, com autorização."],["Matrícula aberta","Chamadas por período com vagas, horários e aula experimental."]],
  resultados:[["950 mil","visualizações"],["+180","novas matrículas"],["R$ 7","custo por contato"]],
  videos:[
    {titulo:"Dia de treino",views:"480 mil",arquivo:''},
    {titulo:"Aula experimental",views:"260 mil",arquivo:''},
    {titulo:"Evolução dos alunos",views:"120 mil",arquivo:''},
    {titulo:"Pais contam a experiência",views:"60 mil",arquivo:''},
    {titulo:"Vagas abertas",views:"30 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"rainha-lavanda",nome:"Lavanderia Rainha Lavanda",curto:"Rainha Lavanda",sig:"RL",nicho:"Lavanderia",hue:275,periodo:"Jun a Nov 2026",
  desafio:"Lavanderia que precisava mostrar o serviço na prática e atrair clientes que ainda lavavam tudo em casa.",
  estrategia:[["Resultado visível","Edredom, tênis e roupas delicadas antes e depois da lavagem."],["Praticidade","Vídeos sobre coleta, entrega e prazo, que respondem às dúvidas."],["Cheiro e cuidado","Imagens de acabamento e embalagem para reforçar a marca."]],
  resultados:[["870 mil","visualizações"],["+5 mil","seguidores"],["2,2x","pedidos de coleta"]],
  videos:[
    {titulo:"Edredom antes e depois",views:"430 mil",arquivo:''},
    {titulo:"Como funciona a coleta",views:"240 mil",arquivo:''},
    {titulo:"Tênis renovado",views:"110 mil",arquivo:''},
    {titulo:"Rotina da lavanderia",views:"60 mil",arquivo:''},
    {titulo:"Prazo e preço",views:"30 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]},
 {id:"frigoexpress",nome:"Frigoexpress Registro",curto:"Frigoexpress",sig:"FE",nicho:"Açougue e frigorífico",hue:135,periodo:"Mar a Out 2026",
  desafio:"Frigorífico com variedade de cortes e preço competitivo, mas pouca divulgação das ofertas fora do balcão.",
  estrategia:[["Corte em destaque","Close nos cortes e na preparação, com preço por quilo na tela."],["Oferta do dia","Vídeo diário curto com a promoção e chamada para o pedido."],["Dica de preparo","Como escolher e preparar o corte, que gera audiência e confiança."]],
  resultados:[["1,6M","visualizações"],["+10 mil","seguidores"],["2,9x","pedidos por delivery"]],
  videos:[
    {titulo:"Oferta do dia",views:"710 mil",arquivo:''},
    {titulo:"Como escolher a picanha",views:"430 mil",arquivo:''},
    {titulo:"Churrasco do fim de semana",views:"230 mil",arquivo:''},
    {titulo:"Bastidor do corte",views:"110 mil",arquivo:''},
    {titulo:"Kit para a família",views:"50 mil",arquivo:''}
  ],
  fotos:[
    {titulo:"Bastidor da gravação",arquivo:''},
    {titulo:"Equipe em ação",arquivo:''},
    {titulo:"Produto em destaque",arquivo:''},
    {titulo:"Cliente e resultado",arquivo:''}
  ]}
];
