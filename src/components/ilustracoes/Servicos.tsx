import type { IlustracaoChave } from "@/content/servicos";

/**
 * Pranchas técnicas de cada serviço (desenho autoral, SVG).
 * Canos em linha dupla: traço grosso na cor do traço + traço fino na cor do fundo por cima.
 * Defina --fundo-ilustra no elemento pai para o "miolo" do cano.
 */
type P = { className?: string };

function Cano({ d, w = 16 }: { d: string; w?: number }) {
  return (
    <g data-desenha>
      <path d={d} fill="none" stroke="var(--traco, currentColor)" strokeWidth={w} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="var(--fundo-ilustra, #fff)" strokeWidth={w - 3.2} strokeLinejoin="round" />
    </g>
  );
}

function Svg({ children, className, rotulo }: { children: React.ReactNode; className?: string; rotulo: string }) {
  return (
    <svg viewBox="0 0 240 180" className={`ilustra ${className ?? ""}`} role="img" aria-label={rotulo} data-anima>
      {children}
    </svg>
  );
}

function Esgoto({ className }: P) {
  return (
    <Svg className={className} rotulo="Corte de rede de esgoto com caixa de inspeção">
      <path className="t2" d="M8 62 H232" />
      <text className="cota" x="10" y="56">NÍVEL DO PISO</text>
      <path className="t" d="M150 62 v40 h44 v-40" />
      <text className="cota" x="152" y="54">CX. INSPEÇÃO</text>
      <Cano d="M10 128 L150 118 M194 112 L232 109" />
      <path className="t" d="M40 140 l-6 10 M80 138 l-6 10 M120 134 l-6 10" />
      <path className="agua" d="M18 127 L64 124" data-fluxo />
      <path className="agua" d="M96 121 L140 119" data-fluxo />
      <text className="cota" x="12" y="164">Ø 100 MM · i = 2%</text>
      <path className="t" d="M200 150 h28 m-5 -4 l5 4 -5 4" />
    </Svg>
  );
}

function Pia({ className }: P) {
  return (
    <Svg className={className} rotulo="Pia com sifão e acúmulo de gordura no ramal">
      <path className="t" d="M30 46 H170 M42 46 v12 h104 v-12" />
      <path className="t" d="M150 46 v-22 h14" />
      <path className="t" d="M30 46 V160 M170 46 V160" />
      <Cano d="M94 58 V92 a14 14 0 0 0 28 0 v-6 a8 8 0 0 1 8 -8 H226" w={12} />
      <path className="t2" d="M178 72 V86" />
      <rect x="182" y="73" width="30" height="5" fill="var(--color-sinal)" opacity=".9" data-acumulo />
      <text className="cota" x="176" y="100">GORDURA</text>
      <text className="cota" x="70" y="128">SIFÃO</text>
      <path className="t2" d="M90 120 L104 104" />
    </Svg>
  );
}

function Vaso({ className }: P) {
  return (
    <Svg className={className} rotulo="Vaso sanitário em corte com sifão e ramal de esgoto">
      <path className="t" d="M50 40 h40 v44" />
      <path className="t" d="M44 84 H150 c0 30 -22 44 -46 46 v12 H70 v-12 C54 124 44 104 44 84 Z" />
      <path className="t2" d="M60 92 c6 22 26 30 46 28" />
      <Cano d="M88 150 V158 H230" w={14} />
      <path className="t2" d="M8 166 H232" />
      <path className="agua" d="M96 158 H220" data-fluxo />
      <text className="cota" x="160" y="146">RAMAL Ø 100</text>
      <circle className="sinal" cx="132" cy="158" r="3.5" data-acumulo />
    </Svg>
  );
}

function Ralo({ className }: P) {
  return (
    <Svg className={className} rotulo="Ralo do box com caixa sifonada em corte">
      <path className="t" d="M8 60 H96 M144 60 H232" />
      <path className="t" d="M96 60 h48" strokeDasharray="4 3" />
      <text className="cota" x="100" y="52">GRELHA</text>
      <path className="t" d="M96 64 v54 h48 v-54" />
      <path className="t2" d="M96 96 h48" />
      <path className="t" d="M112 64 v34 M128 64 v34" />
      <text className="cota" x="150" y="96">CX. SIFONADA</text>
      <Cano d="M144 108 H232" w={12} />
      <path className="t" d="M104 106 q8 -6 16 0 t16 0" />
      <path className="t" d="M20 44 q4 -10 8 0 M40 38 q4 -10 8 0" />
      <path className="agua" d="M150 108 H226" data-fluxo />
    </Svg>
  );
}

function Gordura({ className }: P) {
  return (
    <Svg className={className} rotulo="Caixa de gordura em corte com camadas de gordura e sedimento">
      <path className="t" d="M60 40 h120" strokeDasharray="6 3" />
      <path className="t" d="M60 40 V150 H180 V40" />
      <Cano d="M8 70 H82 V104" w={12} />
      <Cano d="M232 76 H158 V112" w={12} />
      <rect x="62" y="66" width="116" height="14" fill="var(--color-sinal)" opacity=".85" data-acumulo />
      <path className="t2" d="M62 100 H178" />
      <path className="t" d="M64 140 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0" />
      <text className="cota" x="186" y="64">GORDURA</text>
      <text className="cota" x="186" y="140">LODO</text>
      <text className="cota" x="12" y="60">ENTRADA</text>
      <text className="cota" x="190" y="100">SAÍDA</text>
    </Svg>
  );
}

function Hidrojato({ className }: P) {
  return (
    <Svg className={className} rotulo="Bico de hidrojateamento limpando a parede interna do cano">
      <path className="t" d="M8 58 H232 M8 122 H232" />
      <path className="t" d="M8 64 H120 M8 116 H120" strokeWidth="5" opacity=".35" />
      <path className="t" d="M150 90 H232" />
      <path className="t" d="M132 82 h18 v16 h-18 l-8 -8 Z" />
      <g data-jato>
        <path className="agua" d="M132 84 L104 64" />
        <path className="agua" d="M132 96 L104 116" />
        <path className="agua" d="M128 88 L98 76" />
        <path className="agua" d="M128 92 L98 104" />
      </g>
      <text className="cota" x="10" y="48">CROSTA REMOVIDA ←</text>
      <text className="cota" x="96" y="140">BICO DE ALTA PRESSÃO</text>
      <path className="t" d="M200 104 h24 m-5 -4 l5 4 -5 4" />
    </Svg>
  );
}


function Fossa({ className }: P) {
  return (
    <Svg className={className} rotulo="Fossa séptica em corte com lodo no fundo e mangueira do caminhão limpa-fossa pela tampa">
      <path className="t2" d="M8 50 H232" />
      <text className="cota" x="10" y="44">TERRENO</text>
      <path className="t" d="M70 50 V150 H186 V50" />
      <path className="t" d="M114 50 v-10 h30 v10" />
      <text className="cota" x="148" y="36">TAMPA</text>
      <Cano d="M8 78 H74" w={12} />
      <path className="t" d="M129 30 V120" strokeWidth="5" />
      <path className="t" d="M129 30 q0 -18 -20 -18 H40" strokeWidth="5" />
      <text className="cota" x="40" y="10">CAMINHÃO</text>
      <path className="t2" d="M72 70 H184" />
      <path className="agua" d="M74 96 H182" data-fluxo />
      <rect x="72" y="124" width="112" height="24" fill="var(--color-sinal)" opacity=".85" data-acumulo />
      <text className="cota" x="192" y="72">ESCUMA</text>
      <text className="cota" x="192" y="140">LODO</text>
      <text className="cota" x="12" y="72">ESGOTO</text>
    </Svg>
  );
}

function Rede({ className }: P) {
  return (
    <Svg className={className} rotulo="Rede de esgoto com várias caixas de inspeção ligadas até a rua">
      <path className="t2" d="M8 50 H232" />
      <text className="cota" x="10" y="44">PISO</text>
      <path className="t" d="M30 50 v28 h30 v-28 M110 50 v34 h30 v-34" />
      <text className="cota" x="30" y="98">CX. 1</text>
      <text className="cota" x="110" y="104">CX. 2</text>
      <Cano d="M60 72 L110 78 M140 80 L232 90" w={14} />
      <Cano d="M12 66 L30 68" w={10} />
      <path className="agua" d="M64 72 L106 77" data-fluxo />
      <path className="agua" d="M146 81 L224 89" data-fluxo />
      <path className="t" d="M196 50 V30 h28" />
      <text className="cota" x="150" y="24">REDE DA RUA</text>
      <path className="t" d="M150 140 h60 m-5 -4 l5 4 -5 4" />
      <text className="cota" x="20" y="146">TRECHO A TRECHO</text>
    </Svg>
  );
}

function Calha({ className }: P) {
  return (
    <Svg className={className} rotulo="Telhado com calha e condutor de água da chuva até a caixa pluvial">
      <path className="t" d="M20 70 L110 24 L200 70" />
      <path className="t" d="M196 70 h26 v12 h-26 z" />
      <text className="cota" x="150" y="62">CALHA</text>
      <rect x="198" y="72" width="22" height="6" fill="var(--color-sinal)" opacity=".85" data-acumulo />
      <text className="cota" x="150" y="96">FOLHAS</text>
      <Cano d="M214 82 V150 H150" w={12} />
      <path className="t" d="M110 150 v-18 h40 v26 h-40 z" />
      <text className="cota" x="70" y="174">CX. PLUVIAL</text>
      <path className="agua" d="M214 90 V144" data-fluxo />
      <path className="t" d="M40 30 l-6 12 M60 22 l-6 12 M80 14 l-6 12" />
    </Svg>
  );
}

function Camera({ className }: P) {
  return (
    <Svg className={className} rotulo="Câmera de inspeção dentro do cano mostrando o ponto entupido">
      <path className="t" d="M8 58 H232 M8 122 H232" />
      <path className="t" d="M8 90 H96" strokeWidth="4" />
      <path className="t" d="M96 80 h26 v20 h-26 z" />
      <circle className="t" cx="126" cy="90" r="5" />
      <path className="t2" d="M131 80 L190 64 M131 100 L190 116" strokeDasharray="4 3" />
      <rect x="196" y="62" width="14" height="56" fill="var(--color-sinal)" opacity=".85" data-acumulo />
      <text className="cota" x="176" y="140">OBSTRUÇÃO</text>
      <text className="cota" x="76" y="140">CÂMERA</text>
      <text className="cota" x="10" y="48">CABO · METRAGEM</text>
    </Svg>
  );
}

function Predio({ className }: P) {
  return (
    <Svg className={className} rotulo="Prédio em corte com coluna de esgoto descendo até a caixa do térreo">
      <path className="t" d="M40 20 H150 V150 H40 Z" />
      <path className="t2" d="M40 52 H150 M40 84 H150 M40 116 H150" />
      <text className="cota" x="46" y="44">3º</text>
      <text className="cota" x="46" y="76">2º</text>
      <text className="cota" x="46" y="108">1º</text>
      <Cano d="M126 24 V150 H200" w={12} />
      <path className="t" d="M100 46 L120 46 M100 78 L120 78 M100 110 L120 110" />
      <path className="agua" d="M126 30 V146" data-fluxo />
      <path className="t" d="M200 150 v-22 h30 v22" />
      <text className="cota" x="172" y="120">CX. GERAL</text>
      <path className="t2" d="M8 150 H232" />
      <text className="cota" x="156" y="40">COLUNA</text>
    </Svg>
  );
}

const mapa: Record<IlustracaoChave, (p: P) => React.ReactElement> = {
  esgoto: Esgoto,
  pia: Pia,
  vaso: Vaso,
  ralo: Ralo,
  gordura: Gordura,
  hidrojato: Hidrojato,
  fossa: Fossa,
  rede: Rede,
  calha: Calha,
  camera: Camera,
  predio: Predio,
};

export function IlustracaoServico({ chave, className }: { chave: IlustracaoChave; className?: string }) {
  const C = mapa[chave];
  return <C className={className} />;
}
