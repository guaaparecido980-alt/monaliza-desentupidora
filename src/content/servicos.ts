/**
 * Conteúdo dos serviços. Cada página individual é gerada a partir daqui.
 * Regras: texto 100% original (não copiar da Máxima), nenhum número não confirmado
 * (prazo, preço, tempo de chegada), nenhum equipamento não confirmado.
 */

export type Passo = { titulo: string; texto: string };
export type Pergunta = { pergunta: string; resposta: string };

export type Servico = {
  slug: string;
  nome: string;
  /** Nome curto para menus e listas. */
  nomeCurto: string;
  /** <title> — único por página. */
  tituloSeo: string;
  /** meta description — única por página (até ~155 caracteres). */
  descricaoSeo: string;
  h1: string;
  /** Uma linha: o problema que resolve (índice de serviços). */
  problema: string;
  /** Duas ou três frases para o catálogo /servicos. */
  resumo: string;
  intro: string[];
  /** Situações em que o serviço resolve. */
  resolve: string[];
  /** Sinais de que é hora de chamar. */
  sinais: string[];
  procedimento: Passo[];
  /** Dica de prevenção, para o cliente evitar repetir o problema. */
  prevencao: { titulo: string; itens: string[] };
  publico: string;
  faq: Pergunta[];
  relacionados: string[];
  mensagemWhatsApp: string;
  ilustracao: IlustracaoChave;
  palavraChave: string;
};

export type IlustracaoChave =
  | "esgoto"
  | "pia"
  | "vaso"
  | "ralo"
  | "gordura"
  | "hidrojato"
  | "fossa"
  | "rede"
  | "calha"
  | "camera"
  | "predio";

const msg = (servico: string) =>
  `Olá! Vim pelo site da Monaliza e preciso de ${servico}. Pode me passar um orçamento?`;

export const servicos: Servico[] = [
  {
    slug: "desentupimento-de-esgoto",
    nome: "Desentupimento de esgoto",
    nomeCurto: "Esgoto",
    tituloSeo: "Desentupimento de esgoto em Curitiba, 24 horas",
    descricaoSeo:
      "Esgoto voltando, caixa transbordando ou rede parada? A Monaliza desobstrui a rede de esgoto em Curitiba e região, a qualquer hora, com valor combinado antes.",
    h1: "Desentupimento de esgoto em Curitiba",
    problema: "Esgoto voltando pelo ralo, caixa de inspeção cheia, rede parada.",
    resumo:
      "Quando o problema já não é um ponto só, e sim a rede que leva tudo para a rua. Localizamos onde está a obstrução e liberamos o caminho do esgoto.",
    intro: [
      "Entupimento de esgoto raramente avisa com hora marcada. Começa com um ralo que demora a esvaziar, passa por um cheiro que não sai do banheiro e, de repente, a água suja está voltando por onde deveria descer. Nesse ponto, o problema não está mais na pia ou no vaso: está na tubulação que recolhe tudo e leva até a rede pública.",
      "O trabalho da Monaliza é descobrir em que trecho o fluxo parou, por que parou e liberar a passagem sem transformar o seu quintal em obra. Atendemos casas, prédios e comércios em Curitiba e região metropolitana, inclusive de madrugada, fim de semana e feriado.",
    ],
    resolve: [
      "Retorno de esgoto em ralos, box e vasos do térreo",
      "Caixa de inspeção ou de passagem transbordando",
      "Rede obstruída por gordura, resíduos, panos, absorventes ou fios de cabelo acumulados",
      "Tubulação parcialmente tomada por raízes em quintais com árvores",
      "Coluna de esgoto de prédio afetando várias unidades",
    ],
    sinais: [
      "Mais de um ponto da casa escoando devagar ao mesmo tempo",
      "Barulho de borbulha no vaso quando a pia ou a máquina de lavar escoa",
      "Cheiro forte de esgoto que volta mesmo depois da limpeza",
      "Água subindo no ralo do térreo quando alguém usa o banheiro de cima",
      "Tampa da caixa de inspeção úmida ou com marca de transbordo",
    ],
    procedimento: [
      {
        titulo: "Diagnóstico pelo caminho da água",
        texto:
          "O técnico abre as caixas de inspeção e testa os pontos de escoamento para saber até onde o esgoto corre e onde ele para. Isso define se o bloqueio está dentro do imóvel ou no trecho que vai para a rua.",
      },
      {
        titulo: "Valor antes de qualquer ferramenta",
        texto:
          "Com o ponto localizado, você recebe a explicação do que foi encontrado e o valor do serviço. Nada começa sem a sua aprovação.",
      },
      {
        titulo: "Desobstrução pelo próprio cano",
        texto:
          "A limpeza é feita por dentro da tubulação, pelas caixas e acessos que já existem. O método (mecânico ou com jato de água em alta pressão) é escolhido conforme o tipo de resíduo e o diâmetro do cano.",
      },
      {
        titulo: "Teste com água corrente",
        texto:
          "Antes de ir embora, a equipe faz a água correr por todos os pontos afetados para conferir que o fluxo voltou ao normal, e deixa as caixas fechadas e o local limpo.",
      },
    ],
    prevencao: {
      titulo: "Para o esgoto não voltar",
      itens: [
        "Vaso sanitário não é lixeira: lenço umedecido, absorvente, fio dental e cotonete entopem a rede mesmo quando 'descem'.",
        "Óleo de cozinha vai em garrafa PET para o ponto de coleta, nunca na pia.",
        "Em casas com árvores grandes perto da tubulação, uma limpeza preventiva periódica evita que as raízes fechem o cano.",
      ],
    },
    publico: "Residências, condomínios, comércios e indústrias.",
    faq: [
      {
        pergunta: "O esgoto está voltando dentro de casa. É emergência?",
        resposta:
          "É. Esgoto exposto traz risco à saúde e pode danificar piso e móveis. Evite usar água no imóvel (descarga, chuveiro, máquina) até a desobstrução e chame a Monaliza: o atendimento funciona 24 horas, todos os dias.",
      },
      {
        pergunta: "Vai precisar quebrar o quintal?",
        resposta:
          "Na maioria dos casos, não. A desobstrução é feita por dentro do cano, pelas caixas de inspeção. Quebra só é discutida quando o cano está rompido ou sem acesso, e a decisão é sua, com o valor apresentado antes.",
      },
      {
        pergunta: "Moro em prédio. O problema é meu ou do condomínio?",
        resposta:
          "Depende de onde está a obstrução. Se o ramal do seu apartamento estiver entupido, é da unidade; se for a coluna ou a rede coletiva, é do condomínio. O diagnóstico mostra isso e você pode repassar ao síndico.",
      },
    ],
    relacionados: ["hidrojateamento", "limpeza-de-caixa-de-gordura", "desentupimento-de-vaso-sanitario"],
    mensagemWhatsApp: msg("desentupimento de esgoto"),
    ilustracao: "esgoto",
    palavraChave: "desentupimento de esgoto Curitiba",
  },
  {
    slug: "desentupimento-de-pia",
    nome: "Desentupimento de pia",
    nomeCurto: "Pia",
    tituloSeo: "Desentupir pia de cozinha e banheiro em Curitiba",
    descricaoSeo:
      "Pia demorando para escoar ou com água parada? Desentupimos pia de cozinha e de banheiro em Curitiba e região, sem desmontar o que não precisa. Atendimento 24h.",
    h1: "Desentupimento de pia de cozinha e banheiro",
    problema: "Pia escoando devagar, água parada na cuba, cheiro de gordura.",
    resumo:
      "Gordura que endurece no sifão e no ramal da cozinha, cabelo e creme dental no banheiro. Removemos o acúmulo e explicamos de onde ele veio.",
    intro: [
      "Pia entupida é o tipo de problema que parece pequeno até a louça do jantar não ter para onde ir. Na cozinha, quase sempre é gordura: ela desce quente e líquida, esfria dentro do cano e vai formando uma camada que segura resto de comida, borra de café e detergente. No banheiro, o vilão costuma ser cabelo misturado a sabonete e pasta de dente.",
      "Produto químico vendido em mercado às vezes abre um furo nesse bloqueio, mas não remove a camada que está grudada na parede do cano, e alguns deles atacam tubos e conexões. A Monaliza remove o acúmulo de verdade, do sifão até o ramal, para a pia voltar a escoar como deve.",
    ],
    resolve: [
      "Pia de cozinha com água parada ou escoando muito devagar",
      "Cuba de banheiro com cheiro ruim e escoamento lento",
      "Tanque de lavanderia entupido por fiapos e sabão",
      "Bancadas de restaurantes, lanchonetes e cozinhas industriais",
    ],
    sinais: [
      "A água leva minutos para sumir da cuba",
      "Barulho de 'gargarejo' no ralo depois que a água desce",
      "Cheiro de gordura rançosa vindo do sifão",
      "A pia entope de novo poucos dias depois de você ter desentupido",
    ],
    procedimento: [
      {
        titulo: "Onde está o bloqueio",
        texto:
          "Primeiro o técnico verifica se o problema está no sifão, no trecho dentro da parede ou mais adiante, na caixa de gordura. Cada um pede uma solução diferente.",
      },
      {
        titulo: "Você aprova o valor",
        texto: "Com o ponto identificado, você recebe o valor antes de qualquer desmontagem.",
      },
      {
        titulo: "Remoção do acúmulo",
        texto:
          "O sifão é limpo e o ramal é desobstruído por dentro, retirando a gordura e os resíduos presos na parede do cano, e não só abrindo um furo no meio.",
      },
      {
        titulo: "Remontagem e teste",
        texto:
          "As peças voltam ao lugar com vedação conferida e a pia é testada com bastante água. Se a origem for a caixa de gordura, você fica sabendo na hora.",
      },
    ],
    prevencao: {
      titulo: "Para a pia continuar livre",
      itens: [
        "Raspe pratos e panelas no lixo antes de lavar.",
        "Use uma peneira de ralo na cozinha e outra no banheiro.",
        "Gordura de fritura nunca vai na pia, nem com água quente: ela só desce para endurecer mais adiante.",
      ],
    },
    publico: "Residências, apartamentos, restaurantes e cozinhas comerciais.",
    faq: [
      {
        pergunta: "Posso usar soda cáustica antes de chamar?",
        resposta:
          "Não recomendamos. Ela pode reagir com a água, espirrar e causar queimaduras, e danifica alguns tipos de tubulação. Se o problema continuar, o técnico ainda terá que trabalhar com um produto agressivo dentro do cano.",
      },
      {
        pergunta: "A pia da cozinha entope toda hora. Por quê?",
        resposta:
          "Normalmente porque a camada de gordura no ramal nunca foi removida, só perfurada. Outra causa comum é a caixa de gordura cheia. O técnico verifica os dois.",
      },
      {
        pergunta: "Vocês atendem restaurante fora do horário de funcionamento?",
        resposta:
          "Sim. O atendimento é 24 horas, então dá para agendar depois que a cozinha fecha e não atrapalhar o serviço.",
      },
    ],
    relacionados: ["limpeza-de-caixa-de-gordura", "desentupimento-de-ralo", "hidrojateamento"],
    mensagemWhatsApp: msg("desentupir uma pia"),
    ilustracao: "pia",
    palavraChave: "desentupir pia Curitiba",
  },
  {
    slug: "desentupimento-de-vaso-sanitario",
    nome: "Desentupimento de vaso sanitário",
    nomeCurto: "Vaso sanitário",
    tituloSeo: "Desentupir vaso sanitário em Curitiba, a qualquer hora",
    descricaoSeo:
      "Vaso sanitário entupido ou transbordando? Atendimento 24 horas em Curitiba e região, sem retirar o vaso sempre que possível e com valor combinado antes.",
    h1: "Desentupimento de vaso sanitário",
    problema: "Vaso que não dá descarga, água subindo, transbordo.",
    resumo:
      "O entupimento mais urgente da casa. Liberamos o vaso e o trecho até a rede, sem retirar a louça sempre que for possível.",
    intro: [
      "Quando o vaso entope, a casa inteira sente: o banheiro fica interditado e cada descarga é uma aposta. Em boa parte das vezes, a causa é algo que nunca deveria ter descido: lenço umedecido (que não se desfaz como papel), absorvente, fralda, fio dental, brinquedo de criança. Em outras, o vaso é só o lugar onde aparece um entupimento que está mais adiante, no ramal ou na rede de esgoto.",
      "A Monaliza atende a qualquer hora em Curitiba e região. O técnico identifica se o bloqueio está na louça, no ramal ou na rede, resolve pelo caminho menos invasivo e deixa o banheiro em condição de uso.",
    ],
    resolve: [
      "Vaso entupido que não aceita descarga",
      "Água subindo até a borda ou transbordando",
      "Descarga fraca e lenta mesmo com a caixa acoplada funcionando",
      "Objetos que caíram no vaso",
      "Vaso de térreo que transborda quando outro banheiro é usado",
    ],
    sinais: [
      "O nível da água fica mais alto do que o normal depois da descarga",
      "A água desce em 'soluços', com bolhas",
      "Cheiro de esgoto que sai do pé do vaso",
      "O desentupidor de borracha resolve por um dia e o problema volta",
    ],
    procedimento: [
      {
        titulo: "Não dê mais descarga",
        texto:
          "Enquanto a equipe vai até você, feche o registro da caixa acoplada ou da válvula se a água estiver subindo. Cada descarga a mais aumenta o risco de transbordo.",
      },
      {
        titulo: "Avaliação e valor",
        texto:
          "O técnico identifica onde está a obstrução (na louça, no ramal ou na rede) e passa o valor antes de começar.",
      },
      {
        titulo: "Desobstrução sem tirar o vaso",
        texto:
          "Sempre que possível, o vaso é desentupido no lugar. A retirada da louça só acontece quando há objeto preso que não sai de outra forma, e isso é combinado com você.",
      },
      {
        titulo: "Descargas de teste",
        texto: "Várias descargas seguidas para confirmar o escoamento, vedação conferida e banheiro limpo.",
      },
    ],
    prevencao: {
      titulo: "Para não entupir de novo",
      itens: [
        "Deixe um lixinho com tampa ao lado do vaso: lenço umedecido e absorvente vão nele.",
        "Se há crianças em casa, mantenha a tampa abaixada.",
        "Descarga fraca constante merece avaliação antes de virar entupimento.",
      ],
    },
    publico: "Residências, comércios, escritórios e condomínios.",
    faq: [
      {
        pergunta: "Lenço umedecido que diz 'pode descartar no vaso' entope?",
        resposta:
          "Pode entupir, sim. Muitos desses lenços demoram muito mais para se desfazer do que o papel higiênico e se acumulam em curvas e caixas. O mais seguro é jogar no lixo.",
      },
      {
        pergunta: "Vai precisar tirar o vaso do lugar?",
        resposta:
          "Na maioria dos atendimentos, não. A retirada só é feita quando há um objeto preso dentro da louça, e você é avisado antes.",
      },
      {
        pergunta: "Tenho só um banheiro e entupiu de madrugada. Vocês vão?",
        resposta: "Vamos. O atendimento da Monaliza funciona 24 horas, todos os dias, inclusive feriados.",
      },
    ],
    relacionados: ["desentupimento-de-esgoto", "desentupimento-de-ralo", "desentupimento-de-pia"],
    mensagemWhatsApp: msg("desentupir um vaso sanitário"),
    ilustracao: "vaso",
    palavraChave: "desentupir vaso sanitário Curitiba",
  },
  {
    slug: "desentupimento-de-ralo",
    nome: "Desentupimento de ralo",
    nomeCurto: "Ralo",
    tituloSeo: "Desentupir ralo de box, área e quintal em Curitiba",
    descricaoSeo:
      "Ralo do box com água parada, ralo da área com cheiro ou quintal alagando? Desentupimos ralos em Curitiba e região, 24h, com valor combinado antes.",
    h1: "Desentupimento de ralo",
    problema: "Box com água acumulada, ralo com mau cheiro, área alagando.",
    resumo:
      "Do ralo do box ao ralo do quintal. Tiramos o acúmulo de cabelo e sabão, ou a terra e as folhas, e devolvemos o escoamento.",
    intro: [
      "Ralo entupido tem dois comportamentos clássicos. No banheiro, a água do chuveiro começa a formar uma poça no box, e o cheiro de esgoto aparece quando o ralo seca. Em áreas externas, a água da chuva não desce, o quintal empoça e a garagem vira lago no primeiro temporal.",
      "No box, a causa quase sempre é cabelo preso em sabão e condicionador, formando uma trama dentro da caixa sifonada. Na área externa, terra, folhas e areia descem com a chuva e assentam no fundo da tubulação. A Monaliza limpa o ralo e o trecho de cano que vem depois dele, que é onde o problema costuma morar.",
    ],
    resolve: [
      "Ralo do box com água acumulada durante o banho",
      "Caixa sifonada com mau cheiro",
      "Ralos de lavanderia e área de serviço",
      "Ralos de quintal, garagem e sacada que não escoam a chuva",
      "Grelhas e canaletas de áreas comuns de condomínios",
    ],
    sinais: [
      "Poça no box que demora para sumir depois do banho",
      "Cheiro de esgoto vindo do ralo, principalmente em dias quentes",
      "Insetos saindo pelo ralo",
      "Água da chuva voltando pelo ralo da garagem",
    ],
    procedimento: [
      {
        titulo: "Abertura e inspeção",
        texto:
          "O técnico abre a grelha e a caixa sifonada para ver se o acúmulo está ali ou no cano que liga o ralo à rede.",
      },
      {
        titulo: "Valor combinado",
        texto: "Você recebe o valor do serviço antes de começar.",
      },
      {
        titulo: "Limpeza da caixa e do ramal",
        texto:
          "A caixa sifonada é limpa e o ramal é desobstruído por dentro. Em ralos externos, a terra e a areia acumuladas no fundo do cano são removidas.",
      },
      {
        titulo: "Teste e fechamento",
        texto:
          "Água corrente para conferir o escoamento e o fecho hídrico (a 'água que fica' no sifão e bloqueia o cheiro). Grelha recolocada no lugar.",
      },
    ],
    prevencao: {
      titulo: "Para o ralo durar livre",
      itens: [
        "Use um protetor de ralo no box e limpe o cabelo preso nele toda semana.",
        "Ralos que ficam muito tempo sem uso secam e liberam cheiro: jogue um pouco de água neles de vez em quando.",
        "Varra a área externa antes da chuva para a terra não descer pelo ralo.",
      ],
    },
    publico: "Residências, apartamentos, condomínios e comércios.",
    faq: [
      {
        pergunta: "O ralo não está entupido, mas cheira mal. Vocês resolvem?",
        resposta:
          "Muitas vezes o cheiro vem de uma caixa sifonada suja ou sem água no fecho hídrico. A limpeza da caixa costuma resolver; se o cheiro vier da rede, o técnico explica o que encontrou.",
      },
      {
        pergunta: "A garagem alaga quando chove. Pode ser o ralo?",
        resposta:
          "Pode. Terra e folhas acumuladas reduzem muito a vazão do ralo e da tubulação. A limpeza costuma devolver a capacidade de escoamento.",
      },
      {
        pergunta: "Precisa quebrar o piso do box?",
        resposta:
          "Normalmente não. O acesso é feito pela própria grelha e pela caixa sifonada.",
      },
    ],
    relacionados: ["desentupimento-de-pia", "desentupimento-de-esgoto", "hidrojateamento"],
    mensagemWhatsApp: msg("desentupir um ralo"),
    ilustracao: "ralo",
    palavraChave: "desentupir ralo Curitiba",
  },
  {
    slug: "limpeza-de-caixa-de-gordura",
    nome: "Limpeza de caixa de gordura",
    nomeCurto: "Caixa de gordura",
    tituloSeo: "Limpeza de caixa de gordura em Curitiba e região",
    descricaoSeo:
      "Caixa de gordura cheia ou com cheiro? Limpeza para residências, prédios, restaurantes, hospitais e indústrias em Curitiba e região, 24 horas.",
    h1: "Limpeza de caixa de gordura",
    problema: "Caixa cheia, cheiro forte no quintal, pia da cozinha voltando.",
    resumo:
      "A caixa de gordura existe para segurar o que entope a rede. Quando enche, ela para de funcionar. Esvaziamos, limpamos e deixamos pronta para trabalhar.",
    intro: [
      "A caixa de gordura fica entre a pia da cozinha e o esgoto e tem uma função simples: dar tempo para a gordura esfriar e boiar, para que só a água siga em frente. Com o uso, a camada de gordura e o lodo do fundo vão crescendo até ocupar a caixa toda. A partir daí, a gordura passa direto para a rede, a pia começa a escoar devagar e o cheiro aparece no quintal ou na área de serviço.",
      "Em restaurantes, hospitais e indústrias com cozinha, a caixa enche muito mais rápido e precisa de limpeza com frequência. Em prédios e condomínios, uma caixa coletiva cheia afeta vários apartamentos ao mesmo tempo. A Monaliza faz a limpeza completa e informa o estado da caixa para você planejar a próxima.",
    ],
    resolve: [
      "Caixa de gordura cheia ou transbordando",
      "Cheiro forte de gordura e esgoto na área externa",
      "Pia da cozinha lenta por causa da caixa saturada",
      "Limpeza periódica de caixas de restaurantes e cozinhas industriais",
      "Caixas coletivas de prédios e condomínios",
      "Caixas de hospitais e de indústrias",
    ],
    sinais: [
      "Camada grossa e dura de gordura visível ao abrir a tampa",
      "Cheiro rançoso perto da caixa, mesmo com a tampa fechada",
      "Pia da cozinha escoando devagar sem nada preso no sifão",
      "Gordura escorrendo pela tampa ou pelas bordas",
    ],
    procedimento: [
      {
        titulo: "Abertura e avaliação",
        texto:
          "O técnico abre a caixa, avalia o volume de resíduo e o estado da estrutura (tampa, paredes, entrada e saída).",
      },
      {
        titulo: "Valor antes",
        texto: "Você recebe o valor da limpeza antes do início.",
      },
      {
        titulo: "Remoção e limpeza",
        texto:
          "A gordura e o lodo são retirados e a caixa é limpa. As entradas e a saída são desobstruídas para a água voltar a passar.",
      },
      {
        titulo: "Fechamento e orientação",
        texto:
          "Caixa fechada, área limpa e uma orientação sobre a frequência de limpeza adequada para o seu uso.",
      },
    ],
    prevencao: {
      titulo: "Para a caixa encher menos",
      itens: [
        "Retire o excesso de gordura das panelas com papel-toalha antes de lavar.",
        "Use peneira na pia para os restos de comida não irem para a caixa.",
        "Em cozinhas comerciais, combine uma limpeza periódica em vez de esperar transbordar.",
      ],
    },
    publico: "Residências, prédios, restaurantes, hospitais e indústrias.",
    faq: [
      {
        pergunta: "De quanto em quanto tempo limpar a caixa de gordura?",
        resposta:
          "Depende do volume de uso. Uma casa com pouca fritura leva bem mais tempo para encher do que um restaurante. Na primeira limpeza, o técnico avalia o acúmulo e sugere uma frequência para o seu caso.",
      },
      {
        pergunta: "Vocês fazem a limpeza fora do horário do restaurante?",
        resposta:
          "Sim. Com atendimento 24 horas, a limpeza pode ser feita depois do fechamento ou antes da abertura.",
      },
      {
        pergunta: "Minha casa não tem caixa de gordura. Precisa ter?",
        resposta:
          "Ela protege a rede de esgoto da gordura da cozinha. Se o seu imóvel não tem e a pia entope com frequência, vale conversar com o técnico sobre o caso.",
      },
    ],
    relacionados: ["desentupimento-de-pia", "hidrojateamento", "desentupimento-de-esgoto"],
    mensagemWhatsApp: msg("limpeza de caixa de gordura"),
    ilustracao: "gordura",
    palavraChave: "limpeza de caixa de gordura Curitiba",
  },
  {
    slug: "hidrojateamento",
    nome: "Hidrojateamento",
    nomeCurto: "Hidrojateamento",
    tituloSeo: "Hidrojateamento de tubulações em Curitiba",
    descricaoSeo:
      "Hidrojateamento para tirar gordura endurecida, crostas e resíduos da tubulação de casas, condomínios e empresas em Curitiba e região. Corretivo e preventivo.",
    h1: "Hidrojateamento de tubulações",
    problema: "Cano com crosta, gordura endurecida, entupimento que sempre volta.",
    resumo:
      "Jato de água em alta pressão que limpa a parede interna do cano por inteiro. Para entupimentos teimosos e para manutenção preventiva de redes.",
    intro: [
      "Alguns entupimentos voltam sempre. O cano é desentupido, funciona por algumas semanas e para de novo. Isso acontece porque a desobstrução abriu um caminho no meio do bloqueio, mas a parede interna do tubo continua coberta de gordura endurecida, crosta e sedimento, que seguram tudo o que passa.",
      "O hidrojateamento resolve esse tipo de caso. Uma mangueira com bico especial entra na tubulação e lança jatos de água em alta pressão para trás e para os lados, raspando a parede do cano enquanto avança e empurrando os resíduos para fora. O resultado é um tubo limpo em toda a volta, e não apenas desobstruído. É também a forma mais usada de manutenção preventiva em condomínios, comércios e indústrias.",
    ],
    resolve: [
      "Entupimentos recorrentes no mesmo trecho",
      "Gordura endurecida em ramais de cozinhas comerciais",
      "Crostas e sedimentos em redes de esgoto antigas",
      "Colunas e redes coletivas de condomínios",
      "Manutenção preventiva programada",
    ],
    sinais: [
      "O mesmo ponto entope várias vezes no ano",
      "Escoamento lento em vários pontos ligados à mesma rede",
      "Cheiro persistente vindo das caixas de inspeção",
      "Restaurante ou prédio sem histórico de limpeza da rede",
    ],
    procedimento: [
      {
        titulo: "Mapeamento do trecho",
        texto:
          "O técnico identifica os acessos (caixas de inspeção, bocas de limpeza) e o trecho que vai ser jateado.",
      },
      {
        titulo: "Valor e combinado",
        texto:
          "Você recebe o valor e as condições antes do início. Em condomínios e empresas, dá para combinar o horário de menor uso.",
      },
      {
        titulo: "Jateamento em alta pressão",
        texto:
          "A mangueira avança pelo cano lançando jatos que removem a crosta da parede e arrastam os resíduos até a caixa, onde são retirados.",
      },
      {
        titulo: "Conferência do fluxo",
        texto:
          "Água corrente pelo trecho para confirmar o escoamento e retirada dos resíduos arrastados. Área limpa ao final.",
      },
    ],
    prevencao: {
      titulo: "Quando pensar em hidrojateamento preventivo",
      itens: [
        "Prédios com muitas unidades ligadas à mesma coluna.",
        "Cozinhas comerciais com uso diário de fritura.",
        "Imóveis antigos com histórico de entupimentos.",
      ],
    },
    publico: "Condomínios, restaurantes, comércios, indústrias e residências.",
    faq: [
      {
        pergunta: "O hidrojateamento danifica o cano?",
        resposta:
          "Em tubulações em bom estado, não. A pressão e o bico são escolhidos conforme o material e o diâmetro do cano. Se a tubulação estiver muito deteriorada, o técnico avisa antes.",
      },
      {
        pergunta: "Qual a diferença entre desentupir e hidrojatear?",
        resposta:
          "Desentupir abre passagem no bloqueio. Hidrojatear limpa a parede interna do cano em toda a volta, o que reduz a chance de o entupimento voltar.",
      },
      {
        pergunta: "Atendem condomínio com manutenção periódica?",
        resposta:
          "Sim. A periodicidade é combinada conforme o uso do prédio, e a limpeza pode ser feita no horário de menor movimento.",
      },
    ],
    relacionados: ["desentupimento-de-esgoto", "limpeza-de-caixa-de-gordura", "desentupimento-de-pia"],
    mensagemWhatsApp: msg("hidrojateamento"),
    ilustracao: "hidrojato",
    palavraChave: "hidrojateamento Curitiba",
  },
  {
    slug: "limpeza-de-fossa",
    nome: "Limpeza de fossa",
    nomeCurto: "Fossa",
    tituloSeo: "Limpa-fossa em Curitiba: limpeza de fossa séptica",
    descricaoSeo:
      "Fossa cheia, cheiro no quintal ou vaso descendo devagar? Limpeza de fossa séptica com caminhão limpa-fossa em Curitiba e região, 24 horas.",
    h1: "Limpeza de fossa séptica",
    problema: "Fossa cheia, cheiro forte no terreno, vasos e ralos descendo devagar.",
    resumo:
      "A fossa séptica guarda o lodo do esgoto do imóvel e precisa ser esvaziada de tempos em tempos. Fazemos a limpeza com caminhão limpa-fossa.",
    intro: [
      "Onde não há rede pública de esgoto, ou onde o imóvel foi construído com fossa, todo o esgoto passa por ela. Lá dentro, a parte sólida assenta no fundo e vira lodo, a gordura e a espuma ficam por cima e o líquido segue adiante. Com o tempo, o lodo ocupa o espaço da fossa e ela deixa de funcionar: o esgoto começa a voltar pelos ralos, o vaso desce devagar e o cheiro aparece no terreno.",
      "A Monaliza faz a limpeza com caminhão limpa-fossa, que aspira o conteúdo pela tampa da fossa. Atendemos residências, prédios, restaurantes, hospitais e indústrias em Curitiba e região, 24 horas.",
    ],
    resolve: [
      "Fossa séptica cheia ou transbordando",
      "Esgoto voltando pelos ralos e vasos do imóvel",
      "Cheiro forte de esgoto no quintal ou perto da tampa",
      "Limpeza periódica de fossas de prédios, restaurantes, hospitais e indústrias",
    ],
    sinais: [
      "Vasos e ralos de todo o imóvel descendo devagar ao mesmo tempo",
      "Cheiro de esgoto no terreno, principalmente perto da tampa",
      "Chão úmido ou esgoto aparecendo na superfície perto da fossa",
      "Muito tempo desde a última limpeza, ou ninguém sabe quando foi",
    ],
    procedimento: [
      {
        titulo: "Localização e avaliação",
        texto: "O técnico localiza a tampa, abre a fossa e avalia o nível de lodo e o acesso para o caminhão.",
      },
      {
        titulo: "Valor antes",
        texto: "Você recebe o valor da limpeza antes do início.",
      },
      {
        titulo: "Esvaziamento com caminhão",
        texto: "A mangueira do caminhão limpa-fossa entra pela tampa e aspira o lodo e o líquido acumulados.",
      },
      {
        titulo: "Fechamento e orientação",
        texto: "Fossa fechada, área limpa e uma orientação sobre quando fazer a próxima limpeza para o seu uso.",
      },
    ],
    prevencao: {
      titulo: "Para a fossa durar mais entre uma limpeza e outra",
      itens: [
        "Não jogue gordura, óleo de cozinha, lenço umedecido, absorvente ou fio dental no vaso e na pia.",
        "Evite despejar produtos químicos fortes, como soda cáustica, em grande quantidade: eles atrapalham a decomposição dentro da fossa.",
        "Anote a data de cada limpeza para saber quando fazer a próxima.",
      ],
    },
    publico: "Residências, prédios, restaurantes, hospitais e indústrias.",
    faq: [
      {
        pergunta: "De quanto em quanto tempo limpar a fossa?",
        resposta:
          "Depende do tamanho da fossa e de quantas pessoas usam o imóvel. Na limpeza, o técnico avalia o acúmulo e sugere uma frequência para o seu caso.",
      },
      {
        pergunta: "Vocês atendem prédios, hospitais e indústrias?",
        resposta: "Sim. Atendemos residências, prédios, restaurantes, hospitais e indústrias em Curitiba e região.",
      },
      {
        pergunta: "E se eu não souber onde fica a tampa da fossa?",
        resposta:
          "Avise no contato. O técnico ajuda a localizar a tampa antes da limpeza. Se ela estiver coberta por terra ou piso, é preciso descobrir o acesso primeiro.",
      },
      {
        pergunta: "Atendem à noite e no fim de semana?",
        resposta: "Sim. O atendimento da Monaliza funciona 24 horas, todos os dias.",
      },
    ],
    relacionados: ["desentupimento-de-esgoto", "limpeza-de-caixa-de-gordura", "hidrojateamento"],
    mensagemWhatsApp: msg("limpeza de fossa"),
    ilustracao: "fossa",
    palavraChave: "limpa fossa Curitiba",
  },
  {
    slug: "limpeza-de-rede-de-esgoto",
    nome: "Limpeza de rede de esgoto",
    nomeCurto: "Rede de esgoto",
    tituloSeo: "Limpeza de rede de esgoto em Curitiba e região",
    descricaoSeo:
      "Limpeza da rede de esgoto de casas, prédios e empresas em Curitiba. Tiramos gordura, lodo e resíduo da tubulação antes que ela entupa. Valor combinado antes.",
    h1: "Limpeza de rede de esgoto",
    problema: "Rede que entope de novo, cheiro constante, tubulação tomada por gordura e lodo.",
    resumo:
      "Não é só abrir um entupimento: é limpar a rede inteira, trecho a trecho, para o esgoto voltar a correr com folga e o problema parar de se repetir.",
    intro: [
      "Toda tubulação de esgoto acumula alguma coisa com o tempo: gordura que endurece na parede do cano, lodo que assenta nas partes mais baixas, areia, resto de obra. No começo ninguém percebe. Depois o esgoto passa a descer mais devagar, o cheiro aparece nas caixas e, um dia, vem o entupimento. Desentupir resolve aquele dia; limpar a rede resolve o motivo.",
      "Na limpeza de rede, a Monaliza percorre a tubulação pelas caixas de inspeção e tira o que está grudado e acumulado, de ponta a ponta, até a saída para a rua. Atendemos casas, prédios, comércios e indústrias em Curitiba e região metropolitana, 24 horas.",
    ],
    resolve: [
      "Rede que já foi desentupida e voltou a entupir",
      "Tubulação com camada de gordura ou crosta nas paredes",
      "Caixas de inspeção com lodo, areia ou resto de obra",
      "Cheiro de esgoto que volta mesmo com tudo escoando",
      "Limpeza antes de ocupar um imóvel novo ou depois de uma reforma",
    ],
    sinais: [
      "O mesmo ponto entope de novo poucas semanas depois",
      "Caixas de inspeção sempre cheias até perto da tampa",
      "Esgoto descendo devagar em vários pontos, mesmo sem entupir de vez",
      "Imóvel antigo em que ninguém sabe quando a rede foi limpa",
    ],
    procedimento: [
      {
        titulo: "Mapa da rede",
        texto:
          "O técnico abre as caixas de inspeção e segue o caminho do esgoto para saber por onde a rede passa, onde estão os acessos e quais trechos estão mais carregados.",
      },
      {
        titulo: "Valor antes de começar",
        texto: "Com a rede avaliada, você recebe a explicação e o valor. O serviço só começa com a sua aprovação.",
      },
      {
        titulo: "Limpeza trecho a trecho",
        texto:
          "A limpeza é feita por dentro do cano, de caixa em caixa, com o método certo para o tipo de resíduo, como o jato de água em alta pressão para gordura e crosta.",
      },
      {
        titulo: "Teste e caixas limpas",
        texto:
          "No fim, a água corre pela rede para conferir o fluxo, as caixas ficam limpas e fechadas, e você recebe uma orientação sobre quando repetir a limpeza.",
      },
    ],
    prevencao: {
      titulo: "Para a rede ficar limpa por mais tempo",
      itens: [
        "Mantenha a caixa de gordura limpa: quando ela enche, a gordura passa direto para a rede.",
        "Depois de obra ou reforma, peça uma limpeza: areia e cimento assentam no fundo do cano.",
        "Em prédios, comércios e indústrias, uma limpeza preventiva programada sai mais barata que um entupimento de emergência.",
      ],
    },
    publico: "Residências, condomínios, comércios e indústrias.",
    faq: [
      {
        pergunta: "Qual a diferença entre desentupir e limpar a rede?",
        resposta:
          "Desentupir abre a passagem no ponto que travou. A limpeza de rede tira o que está acumulado ao longo da tubulação, para que ela não volte a entupir logo depois.",
      },
      {
        pergunta: "Precisa quebrar alguma coisa?",
        resposta:
          "Normalmente não. A limpeza é feita pelas caixas de inspeção que já existem. Se faltar acesso em algum trecho, isso é explicado antes, com o valor, e você decide.",
      },
      {
        pergunta: "Vocês atendem empresas e condomínios?",
        resposta: "Sim. Atendemos casas, condomínios, comércios e indústrias em Curitiba e região, 24 horas.",
      },
    ],
    relacionados: ["hidrojateamento", "desentupimento-de-esgoto", "inspecao-com-camera"],
    mensagemWhatsApp: msg("limpeza de rede de esgoto"),
    ilustracao: "rede",
    palavraChave: "limpeza de rede de esgoto Curitiba",
  },
  {
    slug: "desentupimento-de-calha-e-rede-pluvial",
    nome: "Desentupimento de calha e rede pluvial",
    nomeCurto: "Calha e pluvial",
    tituloSeo: "Desentupimento de calha e rede pluvial em Curitiba",
    descricaoSeo:
      "Calha transbordando, ralo de chuva parado ou quintal alagando? Desentupimos calha, condutor e rede de água da chuva em Curitiba e região, 24 horas.",
    h1: "Desentupimento de calha e rede pluvial",
    problema: "Calha transbordando, ralo de chuva parado, quintal ou garagem alagando quando chove.",
    resumo:
      "A água da chuva tem caminho próprio: calha, condutor, ralos e caixas pluviais. Quando esse caminho entope, a água procura outro, e quase sempre é por dentro de casa.",
    intro: [
      "Folha, galho, barro e ninho de passarinho vão se juntando na calha e no condutor sem ninguém ver. Aí chega a primeira chuva forte: a água transborda pela beira do telhado, escorre pela parede, alaga a garagem ou volta pelo ralo do quintal. Muitas vezes a infiltração na parede começa justamente aí.",
      "A Monaliza desentope a calha, o condutor que desce do telhado, os ralos e as caixas de água da chuva até a saída, para a água voltar a ir embora pelo caminho certo. Atendemos casas, prédios, galpões e comércios em Curitiba e região, 24 horas.",
    ],
    resolve: [
      "Calha transbordando em dia de chuva",
      "Condutor (cano que desce do telhado) entupido",
      "Ralo de quintal, garagem ou área externa que não escoa",
      "Caixa pluvial cheia de barro e folhas",
      "Rede de água da chuva de prédio ou galpão obstruída",
    ],
    sinais: [
      "Água caindo pela beira do telhado em vez de descer pelo condutor",
      "Poça que demora a sumir no quintal ou na garagem depois da chuva",
      "Mancha de umidade na parede perto do condutor",
      "Barulho de água empoçada na calha ou plantas crescendo nela",
    ],
    procedimento: [
      {
        titulo: "Achar onde a água para",
        texto:
          "O técnico confere calha, condutores, ralos e caixas pluviais para saber em que ponto a água da chuva deixa de correr.",
      },
      {
        titulo: "Valor antes",
        texto: "Você recebe a explicação do que foi encontrado e o valor antes de qualquer serviço.",
      },
      {
        titulo: "Desentupimento do caminho todo",
        texto:
          "Retiramos folhas, barro e resíduos da calha e desobstruímos o condutor, os ralos e a rede até a saída, com o método adequado para cada trecho.",
      },
      {
        titulo: "Teste com água",
        texto: "Jogamos água na calha e nos ralos para conferir que tudo escoa antes de ir embora.",
      },
    ],
    prevencao: {
      titulo: "Para a calha não entupir na próxima chuva",
      itens: [
        "Se há árvores perto do telhado, limpe a calha antes da época de chuva.",
        "Uma tela na boca do condutor segura folhas e galhos.",
        "Não use o ralo de chuva para jogar entulho, terra ou água de lavar o carro com barro.",
      ],
    },
    publico: "Residências, condomínios, galpões e comércios.",
    faq: [
      {
        pergunta: "Rede pluvial é a mesma coisa que esgoto?",
        resposta:
          "Não. A rede pluvial leva só água da chuva; o esgoto leva o que sai de pias, vasos e chuveiros. São caminhos separados, e os dois podem entupir.",
      },
      {
        pergunta: "Vocês sobem no telhado?",
        resposta:
          "O acesso à calha é avaliado na visita. Se houver alguma limitação de acesso, isso é explicado antes, junto com o valor.",
      },
      {
        pergunta: "Atendem durante a chuva, à noite?",
        resposta: "Sim. O atendimento da Monaliza funciona 24 horas, todos os dias.",
      },
    ],
    relacionados: ["desentupimento-de-ralo", "limpeza-de-rede-de-esgoto", "hidrojateamento"],
    mensagemWhatsApp: msg("desentupimento de calha ou rede pluvial"),
    ilustracao: "calha",
    palavraChave: "desentupimento de calha Curitiba",
  },
  {
    slug: "inspecao-com-camera",
    nome: "Inspeção de tubulação com câmera",
    nomeCurto: "Inspeção com câmera",
    tituloSeo: "Inspeção de tubulação com câmera em Curitiba",
    descricaoSeo:
      "Entupimento que sempre volta ou cano que você não sabe onde passa? Inspeção com câmera dentro da tubulação em Curitiba e região, sem quebrar para procurar.",
    h1: "Inspeção de tubulação com câmera",
    problema: "Entupimento que sempre volta, suspeita de cano quebrado, rede sem planta.",
    resumo:
      "Uma câmera entra pelo cano e mostra o que está lá dentro: onde está o entupimento, se tem raiz, se o cano está quebrado ou amassado. Você vê antes de decidir.",
    intro: [
      "Tem entupimento que é desfeito e volta. Tem cano que ninguém sabe por onde passa. E tem a dúvida de sempre: precisa quebrar ou não? Sem enxergar por dentro, a resposta é chute, e chute em tubulação costuma virar piso quebrado no lugar errado.",
      "Na inspeção com câmera, a Monaliza leva a câmera por dentro da tubulação, a partir das caixas e acessos que já existem, e mostra o que há no caminho: acúmulo, raiz, objeto preso, cano rompido ou desencaixado. Atendemos casas, prédios, comércios e indústrias em Curitiba e região.",
    ],
    resolve: [
      "Entupimento que volta mesmo depois de desentupido",
      "Suspeita de cano quebrado, amassado ou desencaixado",
      "Raiz de árvore entrando na tubulação",
      "Objeto preso que não sai com desentupimento comum",
      "Saber por onde a rede passa antes de uma reforma ou compra de imóvel",
    ],
    sinais: [
      "Já desentupiu o mesmo ponto mais de uma vez",
      "Afundamento ou umidade no piso por cima do caminho do cano",
      "Esgoto voltando sem motivo aparente",
      "Ninguém sabe onde ficam os canos do imóvel",
    ],
    procedimento: [
      {
        titulo: "Escolha do acesso",
        texto: "O técnico escolhe por qual caixa ou abertura a câmera vai entrar, sem quebrar nada para isso.",
      },
      {
        titulo: "Valor antes",
        texto: "Você recebe o valor da inspeção antes de começar.",
      },
      {
        titulo: "Câmera dentro do cano",
        texto:
          "A câmera percorre a tubulação e mostra, na hora, o estado do cano e o que está no caminho. Você pode acompanhar junto.",
      },
      {
        titulo: "O que fazer em seguida",
        texto:
          "Com o problema visto, o técnico explica a solução: desentupimento, limpeza da rede ou, se o cano estiver rompido, o ponto exato que precisa de reparo.",
      },
    ],
    prevencao: {
      titulo: "Quando vale fazer uma inspeção",
      itens: [
        "Antes de comprar ou reformar um imóvel antigo.",
        "Depois do segundo entupimento no mesmo ponto.",
        "Quando há árvores grandes perto do caminho do esgoto.",
      ],
    },
    publico: "Residências, condomínios, comércios e indústrias.",
    faq: [
      {
        pergunta: "A inspeção já desentope o cano?",
        resposta:
          "A inspeção serve para ver o problema. Com ele localizado, o técnico explica o serviço indicado e o valor, e você decide se faz na sequência.",
      },
      {
        pergunta: "Precisa quebrar para a câmera entrar?",
        resposta: "Não. A câmera entra pelas caixas de inspeção e acessos que já existem no imóvel.",
      },
      {
        pergunta: "Serve para achar vazamento de água?",
        resposta:
          "Não. A inspeção da Monaliza é para tubulação de esgoto e de água da chuva: entupimento, raiz, cano quebrado ou desencaixado.",
      },
    ],
    relacionados: ["desentupimento-de-esgoto", "limpeza-de-rede-de-esgoto", "hidrojateamento"],
    mensagemWhatsApp: msg("inspeção de tubulação com câmera"),
    ilustracao: "camera",
    palavraChave: "inspeção de tubulação com câmera Curitiba",
  },
  {
    slug: "desentupimento-para-condominios-e-empresas",
    nome: "Desentupimento para condomínios e empresas",
    nomeCurto: "Condomínios e empresas",
    tituloSeo: "Desentupidora para condomínios e empresas em Curitiba",
    descricaoSeo:
      "Desentupimento, limpeza de rede, caixa de gordura e fossa para condomínios, restaurantes, comércios e indústrias em Curitiba. 24 horas e manutenção preventiva.",
    h1: "Desentupimento para condomínios e empresas",
    problema: "Coluna de prédio entupida, cozinha industrial parada, rede de empresa sem manutenção.",
    resumo:
      "Em prédio, restaurante ou indústria, um entupimento atinge muita gente de uma vez. Atendemos a emergência e também a manutenção preventiva, para ela não acontecer.",
    intro: [
      "Quando a coluna de esgoto de um prédio entope, não é um apartamento que sofre: são todos os que estão abaixo do ponto travado. Num restaurante, a caixa de gordura cheia pode parar a cozinha no meio do serviço. Numa indústria, uma rede parada atrasa a produção. Nesses lugares, o entupimento custa mais que o serviço.",
      "A Monaliza atende síndicos, administradoras, restaurantes, comércios e indústrias em Curitiba e região com todos os serviços de desentupimento: coluna e rede de esgoto, caixa de gordura, fossa, hidrojateamento, rede pluvial e inspeção com câmera. Atendemos a emergência 24 horas e também combinamos manutenção preventiva.",
    ],
    resolve: [
      "Coluna de esgoto de prédio entupida",
      "Caixa de gordura de restaurante ou cozinha industrial cheia",
      "Rede de esgoto de empresa ou galpão parada",
      "Fossa de prédio, hospital ou indústria cheia",
      "Manutenção preventiva da rede, das caixas e da fossa",
    ],
    sinais: [
      "Moradores de andares diferentes reclamando do mesmo problema",
      "Cheiro de esgoto na garagem, no hall ou na área da cozinha",
      "Caixa de gordura que enche cada vez mais rápido",
      "Entupimentos repetidos e sem manutenção programada",
    ],
    procedimento: [
      {
        titulo: "Atendimento da emergência",
        texto:
          "Se o problema já está acontecendo, a prioridade é liberar o esgoto e proteger as áreas comuns e as unidades afetadas.",
      },
      {
        titulo: "Valor antes, por escrito",
        texto:
          "O síndico ou responsável recebe a explicação do que foi encontrado e o valor antes de começar, para aprovar e repassar a quem precisar.",
      },
      {
        titulo: "Serviço com o mínimo de transtorno",
        texto:
          "A equipe trabalha pelas caixas e acessos existentes, combina o horário com a portaria ou a gerência e deixa as áreas usadas limpas.",
      },
      {
        titulo: "Plano de manutenção",
        texto:
          "Se fizer sentido, propomos uma rotina de limpeza preventiva da rede, da caixa de gordura e da fossa, para evitar a próxima emergência.",
      },
    ],
    prevencao: {
      titulo: "Para o prédio ou a empresa não parar",
      itens: [
        "Combine limpezas periódicas da caixa de gordura, principalmente em restaurantes e condomínios grandes.",
        "Avise os moradores ou funcionários sobre o que não vai no vaso e na pia (óleo, lenço umedecido, absorvente).",
        "Registre a data de cada limpeza e serviço feito, para saber quando repetir.",
      ],
    },
    publico: "Condomínios, administradoras, restaurantes, comércios, hospitais e indústrias.",
    faq: [
      {
        pergunta: "Vocês atendem fora do horário comercial?",
        resposta: "Sim. O atendimento funciona 24 horas, todos os dias, inclusive fim de semana e feriado.",
      },
      {
        pergunta: "Fazem manutenção preventiva programada?",
        resposta:
          "Sim. A frequência e o que entra na manutenção são combinados com o síndico ou a empresa depois de avaliar o local.",
      },
      {
        pergunta: "O síndico recebe o valor antes?",
        resposta:
          "Sim. Nada começa sem o valor apresentado e aprovado pelo responsável.",
      },
    ],
    relacionados: ["desentupimento-de-esgoto", "limpeza-de-caixa-de-gordura", "limpeza-de-rede-de-esgoto"],
    mensagemWhatsApp: msg("atendimento para condomínio ou empresa"),
    ilustracao: "predio",
    palavraChave: "desentupidora para condomínio Curitiba",
  },
];

export function getServico(slug: string) {
  return servicos.find((s) => s.slug === slug);
}
