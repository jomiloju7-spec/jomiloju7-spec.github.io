// Drawings that sit on the pipe. In-line ones are 520 units wide with the pipe
// at y = 150 (see ART_WIDTH and ART_LINE in lib/router.ts).
import type { Art, StageIcon } from '@/data/content';

const ink = 'var(--ink)';
const pipe = 'var(--pipe)';

// prettier-ignore
const APPLICANTS = [[39,34],[67,35],[90,37],[124,41],[149,35],[172,36],[195,34],[221,42],[253,41],[279,35],[300,39],[330,42],[358,34],[381,40],[406,35],[432,34],[462,42],[42,62],[72,65],[98,67],[120,63],[147,63],[169,62],[201,59],[219,65],[248,64],[276,62],[307,61],[327,61],[355,62],[379,66],[404,65],[436,60],[454,61],[45,91],[65,88],[91,90],[115,92],[150,95],[174,95],[193,88],[229,93],[249,94],[277,93],[300,87],[327,86],[353,95],[378,85],[401,87],[435,89],[456,86],[47,115],[65,112],[90,113],[122,112],[141,116],[169,121],[194,116],[227,115],[255,116],[273,115],[297,115],[325,120],[357,116],[375,114],[403,113],[429,120],[454,112],[46,143],[73,141],[98,144],[123,144],[146,138],[169,146],[202,146],[222,144],[253,143],[279,142],[304,144],[326,146],[359,138],[385,147],[408,137],[436,138],[463,144],[200,204],[288,196],[310,236]];

export function Filter({ label }: { label?: string }) {
  return (
    <div className="filter">
      {label && <p className="note">{label}</p>}
      <svg viewBox="8 8 484 342" data-pipe="drop" aria-hidden="true">
        <path d="M20,12H480V164L269,340H231L20,164Z" fill={pipe} stroke={ink} strokeWidth="7" strokeLinejoin="round" />
        {APPLICANTS.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="7" fill="#fff" />)}
        <path d="M12,166H488" stroke={ink} strokeWidth="14" strokeDasharray="26 12" />
        <circle cx="250" cy="260" r="15" fill="#fff" stroke={ink} strokeWidth="6" />
        <path d="M270,264L382,314" stroke={ink} strokeWidth="2.5" />
        <text x="388" y="322" className="art-text">Selected</text>
        <rect x="225" y="334" width="50" height="12" fill={ink} />
      </svg>
    </div>
  );
}

const Blades = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="blades" data-spin="">
      {[0, 120, 240].map((a) => (
        <path key={a} d={`M-5,0L-9,${-r * 0.3}L0,${-r}L6,${-r * 0.3}L5,0Z`} transform={`rotate(${a})`} fill="#fff" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      ))}
    </g>
    <circle r="9" fill={ink} />
  </g>
);

/** A small turbine, for a badge that has no logo. */
export const TurbineMark = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
    <rect width="44" height="44" fill={pipe} />
    <g fill="#fff">
      <path d="M21,20H23L24.5,42H19.5Z" />
      {[0, 120, 240].map((a) => <path key={a} d="M20.5,18L19,12L22,2L24,12L23.5,18Z" transform={`rotate(${a} 22 18)`} />)}
      <circle cx="22" cy="18" r="2.6" />
    </g>
  </svg>
);

/** The pipe feeds a tank with wind and solar power standing in it. */
export function Energy({ label }: { label?: string }) {
  return (
    <div className="filter">
      {label && <p className="note">{label}</p>}
      <svg viewBox="8 8 484 342" data-pipe="drop" aria-hidden="true">
        <rect x="12" y="12" width="476" height="328" rx="26" fill="#fff" stroke={ink} strokeWidth="7" />
        <circle cx="262" cy="84" r="32" fill="var(--valve)" stroke={ink} strokeWidth="6" />
        <g stroke={ink} strokeWidth="6" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M262,38V29" transform={`rotate(${a} 262 84)`} />)}
        </g>
        <path d="M94,130H106L112,280H88Z" fill="#fff" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M185,172H195L200,280H180Z" fill="#fff" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <g stroke={ink} strokeWidth="6" strokeLinejoin="round">
          <path d="M352,214V280M412,214V280" />
          <path d="M306,238L332,158H462L436,238Z" fill={pipe} />
          <path d="M371,238L397,158M319,198H449" strokeWidth="4" />
        </g>
        <path d="M15.5,270Q45,256 75,270T135,270T195,270T255,270T315,270T375,270T435,270T484.5,270V314A22,22 0 0 1 462,336.5H38A22,22 0 0 1 15.5,314Z" fill={pipe} stroke={ink} strokeWidth="5" />
        <Blades x={100} y={122} r={84} />
        <Blades x={190} y={166} r={62} />
        <rect x="225" y="334" width="50" height="12" fill={ink} />
      </svg>
    </div>
  );
}

const Flange = ({ x, y = 150 }: { x: number; y?: number }) => <rect x={x - 6} y={y - 25} width="12" height="50" fill={ink} />;

const Handle = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g stroke={ink} fill="#fff">
    <path d={`M${x - r},${y}H${x + r}`} strokeWidth="2.5" />
    <circle cx={x - r} cy={y} r="8" strokeWidth="4" />
    <circle cx={x + r} cy={y} r="8" strokeWidth="4" />
    <rect x={x - 12} y={y - 12} width="24" height="24" strokeWidth="5" />
  </g>
);

function Tube({ x, foot, level }: { x: number; foot: number; level: number }) {
  return (
    <>
      <path d={`M${x - 9},${foot}V16H${x + 9}V${foot}`} fill="#fff" stroke={ink} strokeWidth="5" />
      <rect x={x - 6.5} y={level} width="13" height={foot + 8 - level} fill={pipe} />
    </>
  );
}

function Dial() {
  return (
    <>
      <path d="M260,110V136" stroke={ink} strokeWidth="14" />
      <circle cx="260" cy="66" r="48" fill="#fff" stroke={ink} strokeWidth="7" />
      <path d="M226,82A38,38 0 1 1 294,82" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="3 12.5" />
      <path d="M260,66L282,46" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <circle cx="260" cy="66" r="7" fill={ink} />
      <Flange x={214} />
      <Flange x={306} />
    </>
  );
}

const DRAWINGS: Record<Exclude<Art, 'filter' | 'energy'> | 'plain', { height: number; body: React.ReactNode }> = {
  camera: {
    height: 250,
    body: (
      <g data-body="">
        <rect x="302" y="41" width="136" height="40" rx="6" fill={ink} />
        <rect x="250" y="71" width="260" height="170" rx="14" fill="#fff" stroke={ink} strokeWidth="7" />
        <rect x="462" y="89" width="30" height="18" fill={ink} />
        <circle cx="370" cy="157" r="66" fill={pipe} stroke={ink} strokeWidth="7" />
        <circle cx="370" cy="157" r="40" fill={ink} />
        <circle cx="356" cy="143" r="10" fill="#fff" />
        <Flange x={244} />
      </g>
    ),
  },
  pen: {
    height: 250,
    body: (
      <>
        <Handle x={400} y={45} r={96} />
        <Handle x={150} y={225} r={104} />
      </>
    ),
  },
  step: {
    height: 430,
    body: (
      <>
        <g fill="none" stroke={ink} strokeWidth="3">
          <path d="M36,392V92M24,380H510M28,106L36,90L44,106M496,372L512,380L496,388" />
          <path d="M50,130H510" strokeWidth="2.5" strokeDasharray="10 9" />
        </g>
        <text x="54" y="88" className="art-text">Temperature</text>
        <text x="510" y="118" textAnchor="end" className="art-text">Hot bath</text>
        <text x="222" y="262" className="art-text">Thermometer reading</text>
        <text x="510" y="412" textAnchor="end" className="art-text">Time</text>
      </>
    ),
  },
  venturi: {
    height: 274,
    body: (
      <>
        {/* Hides the full-width pipe so the narrow throat shows. */}
        <rect x="136" y="124" width="248" height="52" fill="var(--ground)" />
        <path
          d="M142,134H172L232,143H272L348,134H378V166H348L272,157H232L172,166H142Z"
          fill={pipe}
          stroke={ink}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <Tube x={156} foot={136} level={52} />
        <Tube x={252} foot={142} level={106} />
        <Tube x={366} foot={136} level={70} />
        <Flange x={136} />
        <Flange x={384} />
        <path d="M252,170V206" stroke={ink} strokeWidth="2.5" />
        <text x="252" y="228" textAnchor="middle" className="art-text">Where the pipe narrows, liquid</text>
        <text x="252" y="258" textAnchor="middle" className="art-text">speeds up and pressure drops</text>
      </>
    ),
  },
  plain: { height: 190, body: <Dial /> },
};

export function Drawing({ art }: { art?: Art }) {
  const kind = !art || art === 'filter' || art === 'energy' ? 'plain' : art;
  const { height, body } = DRAWINGS[kind];
  return (
    <svg className={`drawing drawing-${kind}`} data-slot={kind} viewBox={`0 0 520 ${height}`} aria-hidden="true">
      {kind === 'plain' ? <g data-body="">{body}</g> : body}
    </svg>
  );
}

const ICONS: Record<StageIcon, React.ReactNode> = {
  lock: (
    <>
      <path d="M-20,-6V-26A20,20 0 0 1 20,-26V-6" fill="none" strokeWidth="8" />
      <rect x="-32" y="-6" width="64" height="48" rx="4" strokeWidth="6" />
      <circle cy="14" r="6" fill={ink} stroke="none" />
      <path d="M0,14V30" strokeWidth="5" />
    </>
  ),
  bars: (
    <g strokeWidth="5">
      <rect x="-46" y="10" width="18" height="26" />
      <rect x="-22" y="-10" width="18" height="46" />
      <rect x="2" y="2" width="18" height="34" />
      <rect x="26" y="-32" width="18" height="68" />
    </g>
  ),
  branch: (
    <g transform="translate(-16)">
      <path d="M0,-48V48M0,20Q36,12 36,-22" fill="none" strokeWidth="6" />
      {[[0, -42], [0, 0], [0, 42], [36, -28]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="11" strokeWidth="5" />)}
    </g>
  ),
  gauge: (
    <>
      <path d="M-40,22A46,46 0 1 1 40,22" fill="none" strokeWidth="6" strokeDasharray="4 14" />
      <path d="M0,6L26,-20" strokeWidth="8" strokeLinecap="round" />
      <circle cy="6" r="10" strokeWidth="5" />
    </>
  ),
};

export function Window({ icon = 'gauge' }: { icon?: StageIcon }) {
  return (
    <svg className="window" data-slot="window" viewBox="-104 -84 208 168" aria-hidden="true">
      <circle r="78" fill="#fff" stroke={ink} strokeWidth="9" />
      <Flange x={-92} y={0} />
      <Flange x={92} y={0} />
      <g fill={pipe} stroke={ink}>{ICONS[icon]}</g>
    </svg>
  );
}

export function Porthole() {
  return (
    <svg className="porthole" data-pipe="port" viewBox="-195 -195 390 390" role="img" aria-label="Portrait of Oluwajomiloju Dare-Esan">
      <circle r="190" fill={pipe} stroke={ink} strokeWidth="9" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="172" r="8" fill={ink} transform={`rotate(${15 + i * 30})`} />
      ))}
      <clipPath id="porthole"><circle r="152" /></clipPath>
      <image href="/portrait.jpg" x="-245.5" y="-305" width="450" height="600" clipPath="url(#porthole)" />
      <circle r="152" fill="none" stroke={ink} strokeWidth="6" />
    </svg>
  );
}
