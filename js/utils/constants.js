export const APP_NAME = "Ditado Inteligente";

export const WORD_COUNTS = [10, 20, 30, 40, 50];

export const YEARS = [
  { value: 3, label: "3º Ano" },
  { value: 4, label: "4º Ano" },
  { value: 5, label: "5º Ano" }
];

export const CATEGORIES = [
  { value: "animais", label: "Animais", icon: "🐶" },
  { value: "escola", label: "Escola", icon: "📚" },
  { value: "natureza", label: "Natureza", icon: "🌱" },
  { value: "objetos", label: "Objetos", icon: "🎒" },
  { value: "profissoes", label: "Profissões", icon: "🧑‍🏫" },
  { value: "alimentos", label: "Alimentos", icon: "🍎" },
  { value: "misturado", label: "Misturado", icon: "🎲" }
];

export const VOICE_SPEEDS = [
  { value: "slow", label: "Lenta", rate: 0.72 },
  { value: "normal", label: "Normal", rate: 0.95 },
  { value: "fast", label: "Rápida", rate: 1.18 }
];

export const DEFAULT_SETTINGS = {
  wordCount: 10,
  year: 4,
  category: "misturado",
  speed: "normal"
};

export const STORAGE_KEYS = {
  statistics: "ditado-inteligente:statistics",
  history: "ditado-inteligente:history"
};

export const MEDALS = [
  { name: "Ouro", min: 95, icon: "🥇", message: "Excelente concentração!" },
  { name: "Prata", min: 80, icon: "🥈", message: "Muito bem, sua escrita brilhou!" },
  { name: "Bronze", min: 60, icon: "🥉", message: "Bom treino, continue praticando!" },
  { name: "Incentivo", min: 0, icon: "🎖️", message: "Cada tentativa deixa você melhor!" }
];

export const WORD_BANK = {
  3: {
    animais: ["cachorro", "gato", "coelho", "cavalo", "pato", "galinha", "peixe", "macaco", "vaca", "ovelha", "abelha", "borboleta"],
    escola: ["caderno", "lápis", "borracha", "mochila", "mesa", "cadeira", "quadro", "livro", "régua", "estojo", "professor", "recreio"],
    natureza: ["árvore", "flor", "chuva", "vento", "sol", "lua", "rio", "pedra", "terra", "folha", "nuvem", "jardim"],
    objetos: ["bola", "copo", "prato", "janela", "porta", "relógio", "sapato", "camisa", "boneca", "tesoura", "colher", "escova"],
    profissoes: ["médico", "padeiro", "policial", "dentista", "pintor", "cantor", "cozinheiro", "motorista", "carteiro", "bombeiro", "vendedor", "jardineiro"],
    alimentos: ["banana", "maçã", "arroz", "feijão", "leite", "pão", "queijo", "bolo", "cenoura", "batata", "melancia", "macarrão"]
  },
  4: {
    animais: ["jacaré", "elefante", "girafa", "tartaruga", "papagaio", "golfinho", "tucano", "lagartixa", "rinoceronte", "formiga", "capivara", "coruja"],
    escola: ["biblioteca", "dicionário", "atividade", "matemática", "ciências", "história", "geografia", "redação", "pesquisa", "parágrafo", "diretora", "caligrafia"],
    natureza: ["cachoeira", "montanha", "floresta", "semente", "oceano", "planeta", "relâmpago", "arco-íris", "gramado", "deserto", "vulcão", "estrela"],
    objetos: ["computador", "telefone", "travesseiro", "guarda-chuva", "bicicleta", "lanterna", "garrafa", "controle", "capacete", "brinquedo", "espelho", "almofada"],
    profissoes: ["engenheiro", "arquiteto", "jornalista", "enfermeira", "veterinário", "astronauta", "bibliotecária", "cientista", "fotógrafo", "mecânico", "advogada", "professora"],
    alimentos: ["abacaxi", "morango", "iogurte", "sanduíche", "mandioca", "beterraba", "espaguete", "omelete", "pipoca", "goiaba", "laranja", "chocolate"]
  },
  5: {
    animais: ["ornitorrinco", "chimpanzé", "hipopótamo", "camaleão", "escorpião", "caranguejo", "marimbondo", "salamandra", "tamanduá", "andorinha", "pinguim", "leopardo"],
    escola: ["interpretação", "conhecimento", "experimento", "multiplicação", "substantivo", "pontuação", "concordância", "bibliografia", "apresentação", "laboratório", "argumento", "ortografia"],
    natureza: ["biodiversidade", "ecossistema", "atmosfera", "constelação", "preservação", "terremoto", "hemisfério", "vegetação", "aquífero", "erosão", "fotossíntese", "sustentável"],
    objetos: ["microscópio", "termômetro", "enciclopédia", "binóculo", "instrumento", "calculadora", "helicóptero", "embalagem", "parafuso", "fechadura", "equipamento", "prateleira"],
    profissoes: ["oceanógrafo", "programador", "historiador", "nutricionista", "psicóloga", "geógrafo", "economista", "farmacêutica", "arqueólogo", "meteorologista", "ilustradora", "tradutor"],
    alimentos: ["berinjela", "espinafre", "couve-flor", "castanha", "granola", "maracujá", "requeijão", "tapioca", "azeitona", "hambúrguer", "sobremesa", "vitamina"]
  }
};

export const SENTENCE_TEMPLATES = {
  animais: "Observei a palavra {word} em um livro sobre animais.",
  escola: "Na escola, usamos a palavra {word} durante a atividade.",
  natureza: "A palavra {word} apareceu em uma história sobre a natureza.",
  objetos: "Eu encontrei a palavra {word} escrita em uma etiqueta.",
  profissoes: "A turma pesquisou sobre {word} na aula de profissões.",
  alimentos: "No cardápio da semana apareceu a palavra {word}."
};
