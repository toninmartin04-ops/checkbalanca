/* =========================================================
   CATÁLOGO DE SETORES / EQUIPAMENTOS / COMPONENTES
   ---------------------------------------------------------
   intervalo = vida útil / período da preventiva em DIAS.
   Para adicionar um componente, copie um objeto e troque o id.
   As coordenadas dos pinos (x,y) usam o mesmo sistema do
   desenho (viewBox do SVG correspondente).
   ========================================================= */
window.DADOS = (function () {

  function comp(id, nome, cat, intervalo, desc) {
    return { id, nome, cat, intervalo, desc };
  }

  /* -------------------- CANCELAS (entrada/saída) -------------------- */
  function componentesCancela(p) {
    return [
      comp(p + ".barreira", "Cancela / barreira", "Mecânico", 365,
        "Barreira de 4 m com faixas refletivas. Verificar trincas, empeno, ponteira e refletores."),
      comp(p + ".fim-curso", "Fim de curso", "Elétrico", 180,
        "Chaves de fim de curso de abertura e fechamento. Testar paradas e reaperto dos bornes."),
      comp(p + ".batente", "Batente / berço", "Mecânico", 180,
        "Apoio de descanso da barreira com coxim de borracha. Trocar coxim gasto e alinhar."),
      comp(p + ".motor", "Motor + redutor", "Mecânico", 365,
        "Motoredutor, corrente, pinhão e freio. Verificar ruído, folga e fixação."),
      comp(p + ".lubrificacao", "Lubrificação", "Lubrificação", 30,
        "Graxa nos pinos, articulações, engrenagens e roscas. Ponto crítico de desgaste."),
      comp(p + ".fiacao", "Fiação e conectores", "Elétrico", 365,
        "Cabos, conduítes, borneiras e aterramento. Verificar isolação e umidade."),
      comp(p + ".fotocelula", "Fotocélula de segurança", "Elétrico", 180,
        "Sensor de obstáculo. Limpar lentes, alinhar feixe e testar parada de segurança."),
      comp(p + ".sinaleira", "Sinaleira", "Elétrico", 365,
        "Sinaleira vermelha/verde, lentes e fixação. Testar sequência de cores."),
      comp(p + ".botoeira", "Botoeira / comando", "Elétrico", 365,
        "Botoeira, chave de comando e placa de identificação."),
    ];
  }

  /* -------------------- BALANÇA -------------------- */
  const cancelasBalança = [];
  ["Entrada", "Saída"].forEach(function (nome) {
    const id = "bal-cancela-" + nome.toLowerCase().replace("í", "i").replace("ú", "u");
    cancelasBalança.push({
      id: id,
      nome: "Cancela de " + nome,
      tipo: "Cancela automática",
      icone: "cancela",
      diagrama: "cancela",
      resumo: "Torre " + (nome === "Entrada" ? "1" : "2") + " · barreira de 4 m com fotocélula.",
      pontos: [
        { id: id + ".barreira", x: 520, y: 149 },
        { id: id + ".fim-curso", x: 265, y: 354 },
        { id: id + ".batente", x: 713, y: 300 },
        { id: id + ".motor", x: 190, y: 184 },
        { id: id + ".lubrificacao", x: 306, y: 172 },
        { id: id + ".fiacao", x: 120, y: 374 },
        { id: id + ".fotocelula", x: 759, y: 207 },
        { id: id + ".sinaleira", x: 79, y: 231 },
        { id: id + ".botoeira", x: 79, y: 308 },
      ],
      componentes: componentesCancela(id),
    });
  });

  const plataformaBalança = {
    id: "bal-plataforma",
    nome: "Balança rodoviária",
    tipo: "Plataforma de pesagem 80 t",
    icone: "balanca",
    diagrama: "plataforma",
    resumo: "Plataforma de 18 m com 4 células de carga e indicador digital.",
    pontos: [
      { id: "bal-plataforma.celulas", x: 212, y: 344 },
      { id: "bal-plataforma.cabos", x: 705, y: 444 },
      { id: "bal-plataforma.indicador", x: 858, y: 400 },
      { id: "bal-plataforma.estrutura", x: 300, y: 412 },
      { id: "bal-plataforma.pintura", x: 560, y: 300 },
      { id: "bal-plataforma.aterramento", x: 858, y: 470 },
    ],
    componentes: [
      comp("bal-plataforma.celulas", "Células de carga (4 un)", "Elétrico", 365,
        "Células de carga e apoios. Conferir leitura, corrosão e proteção mecânica."),
      comp("bal-plataforma.cabos", "Cabeamento e caixas de junção", "Elétrico", 365,
        "Cabos blindados, caixas de junção e prensa-cabos. Verificar umidade e blindagem."),
      comp("bal-plataforma.indicador", "Indicador de peso", "Elétrico", 365,
        "Indicador digital, fonte e impressora. Conferir calibração e visor."),
      comp("bal-plataforma.estrutura", "Estrutura metálica e trilhos", "Estrutural", 365,
        "Vigas, trilhos e parafusos de fixação. Verificar soldas, folgas e corrosão."),
      comp("bal-plataforma.pintura", "Pintura e sinalização", "Estrutural", 730,
        "Pintura, faixas amarelas, placas de limite de peso e setas."),
      comp("bal-plataforma.aterramento", "Aterramento / proteção", "Elétrico", 365,
        "Haste de terra, cabo de proteção e para-raios. Medir resistência."),
    ],
  };

  /* -------------------- TOMBADOR -------------------- */
  const plataformaTombador = {
    id: "tom-plataforma",
    nome: "Tombador / plataforma",
    tipo: "Plataforma basculante",
    icone: "tombador",
    diagrama: "tombador",
    resumo: "Deck basculante com header, pinos e calços de segurança.",
    pontos: [
      { id: "tom-plataforma.plataforma", x: 540, y: 296 },
      { id: "tom-plataforma.header", x: 850, y: 250 },
      { id: "tom-plataforma.pinos", x: 240, y: 378 },
      { id: "tom-plataforma.calcos", x: 313, y: 415 },
      { id: "tom-plataforma.estrutura", x: 660, y: 320 },
      { id: "tom-plataforma.pintura", x: 400, y: 322 },
      { id: "tom-plataforma.fimcurso", x: 267, y: 308 },
    ],
    componentes: [
      comp("tom-plataforma.plataforma", "Plataforma (deck metálico)", "Estrutural", 365,
        "Chapa do deck, reforços e travessas. Verificar trincas, empeno e desgaste."),
      comp("tom-plataforma.header", "Header (viga de topo)", "Estrutural", 365,
        "Viga de topo do deck. Inspecionar soldas, parafusos e deformação."),
      comp("tom-plataforma.pinos", "Pinos e buchas", "Mecânico", 180,
        "Pinos de articulação e buchas. Medir folga e engraxar."),
      comp("tom-plataforma.calcos", "Calços e batentes", "Mecânico", 180,
        "Calços de descanso, batentes de borracha e escoras de segurança."),
      comp("tom-plataforma.estrutura", "Estrutura e soldas", "Estrutural", 180,
        "Balanço, contraventamento e soldas. Inspeção visual e ensaio de trinca."),
      comp("tom-plataforma.pintura", "Pintura e corrosão", "Estrutural", 365,
        "Pintura industrial, pontos de ferrugem e sinalização de piso."),
      comp("tom-plataforma.fimcurso", "Fim de curso / sensores", "Elétrico", 180,
        "Sensores de fim de curso superior e inferior. Testar acionamento e cabo."),
    ],
  };

  const hidraulicaTombador = {
    id: "tom-hidraulica",
    nome: "Conjunto hidráulico",
    tipo: "Central hidráulica (HPU)",
    icone: "hidraulica",
    diagrama: "tombador",
    resumo: "Bomba, cilindros, mangueiras e óleo do tombador.",
    pontos: [
      { id: "tom-hidraulica.cilindro", x: 700, y: 335 },
      { id: "tom-hidraulica.mangueiras", x: 520, y: 430 },
      { id: "tom-hidraulica.bomba", x: 150, y: 290 },
      { id: "tom-hidraulica.valvulas", x: 234, y: 368 },
      { id: "tom-hidraulica.oleo", x: 108, y: 400 },
      { id: "tom-hidraulica.filtro", x: 68, y: 372 },
    ],
    componentes: [
      comp("tom-hidraulica.cilindro", "Cilindros hidráulicos", "Hidráulico", 365,
        "Cilindros e hastes. Verificar vazamento, riscos na haste e retentores."),
      comp("tom-hidraulica.mangueiras", "Mangueiras e conexões", "Hidráulico", 180,
        "Mangueiras, abraçadeiras e engates. Trocar peças ressecadas ou vazando."),
      comp("tom-hidraulica.bomba", "Bomba hidráulica", "Hidráulico", 365,
        "Bomba, acoplamento e motor elétrico. Verificar ruído, vazão e fixação."),
      comp("tom-hidraulica.valvulas", "Válvulas / bloco manifold", "Hidráulico", 365,
        "Válvulas direcionais, de alívio e bloco manifold. Testar comandos."),
      comp("tom-hidraulica.oleo", "Óleo hidráulico", "Hidráulico", 180,
        "Nível, análise e troca do óleo. Verificar contaminação e água."),
      comp("tom-hidraulica.filtro", "Filtro hidráulico", "Hidráulico", 180,
        "Elemento filtrante e indicador de saturação."),
    ],
  };

  /* -------------------- ARMAZÉM -------------------- */
  const portaoArmazem = {
    id: "arm-portao",
    nome: "Portão seccional",
    tipo: "Portão automático",
    icone: "portao",
    diagrama: "armazem",
    resumo: "Portão seccional com mola de torção, cabo e automação.",
    pontos: [
      { id: "arm-portao.mola", x: 430, y: 204 },
      { id: "arm-portao.cabo", x: 366, y: 330 },
      { id: "arm-portao.roletes", x: 642, y: 300 },
      { id: "arm-portao.motor", x: 668, y: 204 },
      { id: "arm-portao.fimcurso", x: 712, y: 206 },
      { id: "arm-portao.fotocelula", x: 671, y: 413 },
      { id: "arm-portao.vedacao", x: 500, y: 236 },
      { id: "arm-portao.trilhos", x: 352, y: 380 },
    ],
    componentes: [
      comp("arm-portao.mola", "Mola de torção", "Mecânico", 365,
        "Mola, eixo e tambores. Verificar tensão, ruído e sinal de fadiga."),
      comp("arm-portao.cabo", "Cabos de aço", "Mecânico", 365,
        "Cabos, terminais e tambores. Procurar fios rompidos e corrosão."),
      comp("arm-portao.roletes", "Roletes e dobradiças", "Mecânico", 180,
        "Roletes, dobradiças e suportes. Lubrificar e trocar peças travadas."),
      comp("arm-portao.motor", "Motor / automação", "Elétrico", 365,
        "Motor, placa de comando e fim de curso. Testar reversão e embreagem."),
      comp("arm-portao.fimcurso", "Fim de curso", "Elétrico", 180,
        "Chaves de fim de curso de abertura e fechamento."),
      comp("arm-portao.fotocelula", "Fotocélula de segurança", "Elétrico", 180,
        "Sensor de obstáculo. Limpar, alinhar e testar a parada."),
      comp("arm-portao.vedacao", "Borracha de vedação", "Mecânico", 365,
        "Borracha inferior e laterais. Verificar rasgos e vedação."),
      comp("arm-portao.trilhos", "Trilhos e suportes", "Estrutural", 365,
        "Trilhos verticais e horizontais, suportes e fixações."),
    ],
  };

  const docaArmazem = {
    id: "arm-doca",
    nome: "Doca de carga",
    tipo: "Nivelador de doca",
    icone: "doca",
    diagrama: "armazem",
    resumo: "Nivelador, batentes de borracha e sinalização da doca.",
    pontos: [
      { id: "arm-doca.nivelador", x: 500, y: 480 },
      { id: "arm-doca.batentes", x: 313, y: 461 },
      { id: "arm-doca.sinaleira", x: 717, y: 322 },
      { id: "arm-doca.calco", x: 802, y: 500 },
      { id: "arm-doca.plataforma", x: 620, y: 492 },
    ],
    componentes: [
      comp("arm-doca.nivelador", "Nivelador de doca", "Mecânico", 365,
        "Nivelador hidráulico/mecânico. Verificar curso, vazamento e chapa."),
      comp("arm-doca.batentes", "Batentes de borracha", "Mecânico", 180,
        "Batentes e para-choques. Trocar quando estiverem soltos ou gastos."),
      comp("arm-doca.sinaleira", "Sinaleira de doca", "Elétrico", 180,
        "Sinaleira/semáforo de doca. Testar lâmpadas e fixação."),
      comp("arm-doca.calco", "Calço / cadeia de segurança", "Mecânico", 180,
        "Calço de roda e corrente de segurança. Item crítico de segurança."),
      comp("arm-doca.plataforma", "Plataforma e estrutura", "Estrutural", 365,
        "Estrutura da doca, piso e guarda-corpo."),
    ],
  };

  const eletricaArmazem = {
    id: "arm-eletrica",
    nome: "Elétrica e iluminação",
    tipo: "Quadro e iluminação",
    icone: "eletrica",
    diagrama: "armazem",
    resumo: "Quadro elétrico, disjuntores e luminárias do galpão.",
    pontos: [
      { id: "arm-eletrica.quadro", x: 845, y: 290 },
      { id: "arm-eletrica.disjuntores", x: 845, y: 352 },
      { id: "arm-eletrica.luminarias", x: 200, y: 122 },
      { id: "arm-eletrica.cabos", x: 912, y: 430 },
    ],
    componentes: [
      comp("arm-eletrica.quadro", "Quadro elétrico", "Elétrico", 180,
        "Quadro de distribuição, barramentos e identificação dos circuitos."),
      comp("arm-eletrica.disjuntores", "Disjuntores e DR", "Elétrico", 180,
        "Disjuntores, DR e DPS. Testar desarme e reaperto dos terminais."),
      comp("arm-eletrica.luminarias", "Luminárias", "Elétrico", 365,
        "Luminárias, refletores e lâmpadas. Verificar nível de iluminamento."),
      comp("arm-eletrica.cabos", "Cabeamento e eletrodutos", "Elétrico", 365,
        "Cabos, eletrodutos e caixas. Verificar isolação e suportes."),
    ],
  };

  /* -------------------- SETORES -------------------- */
  const setores = [
    {
      id: "balanca",
      nome: "Balança",
      cor: "#f5a623",
      descricao: "Plataforma de pesagem 80 t com cancelas de entrada e saída.",
      resumo: "Pesagem de caminhões, células de carga e cancelas.",
      diagrama: "balanca",
      pontos: [
        { id: "bal-cancela-entrada", x: 205, y: 142 },
        { id: "bal-cancela-saida", x: 795, y: 142 },
        { id: "bal-plataforma", x: 500, y: 268 },
      ],
      ativos: [plataformaBalança].concat(cancelasBalança),
    },
    {
      id: "tombador",
      nome: "Tombador",
      cor: "#34d399",
      descricao: "Plataforma basculante com conjunto hidráulico e estrutura.",
      resumo: "Deck, header, pinos, cilindros e óleo hidráulico.",
      diagrama: "tombador",
      pontos: [
        { id: "tom-plataforma", x: 540, y: 300 },
        { id: "tom-hidraulica", x: 150, y: 350 },
      ],
      ativos: [plataformaTombador, hidraulicaTombador],
    },
    {
      id: "armazem",
      nome: "Armazém",
      cor: "#60a5fa",
      descricao: "Portão seccional, doca de carga e elétrica do galpão.",
      resumo: "Portão, mola, cabos, doca e iluminação.",
      diagrama: "armazem",
      pontos: [
        { id: "arm-portao", x: 500, y: 168 },
        { id: "arm-doca", x: 500, y: 478 },
        { id: "arm-eletrica", x: 845, y: 330 },
      ],
      ativos: [portaoArmazem, docaArmazem, eletricaArmazem],
    },
  ];

  /* -------------------- ÍNDICES -------------------- */
  function getSetor(id) {
    return setores.find(function (s) { return s.id === id; }) || null;
  }
  function getAtivo(id) {
    for (const s of setores) {
      const a = s.ativos.find(function (x) { return x.id === id; });
      if (a) return { ativo: a, setor: s };
    }
    return null;
  }
  function getComponente(id) {
    for (const s of setores) {
      for (const a of s.ativos) {
        const c = a.componentes.find(function (x) { return x.id === id; });
        if (c) return { componente: c, ativo: a, setor: s };
      }
    }
    return null;
  }
  function todosComponentes() {
    const out = [];
    setores.forEach(function (s) {
      s.ativos.forEach(function (a) {
        a.componentes.forEach(function (c) {
          out.push({ componente: c, ativo: a, setor: s });
        });
      });
    });
    return out;
  }
  function contarComponentes(setor) {
    return setor.ativos.reduce(function (n, a) { return n + a.componentes.length; }, 0);
  }

  return { setores, getSetor, getAtivo, getComponente, todosComponentes, contarComponentes };
})();
