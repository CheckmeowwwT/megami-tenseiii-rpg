const COMMON = {
  eye: "#E74646",
  bone: "#DDD6C7",
  shadow: "#1B1530",
  cloth: "#564670",
};

const SPRITE_STYLE = {
  width: "100%",
  height: "100%",
  shapeRendering: "crispEdges",
  overflow: "visible",
};

function Outline({ children }) {
  return (
    <g stroke="#0B0910" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {children}
    </g>
  );
}

function RatSprite() {
  return (
    <svg viewBox="0 0 160 120" style={SPRITE_STYLE}>
      <Outline>
        <path d="M28 63 L50 42 L84 38 L117 46 L138 64 L122 80 L87 86 L48 80 Z" fill="#544B45" />
        <path d="M32 52 L40 34 L53 45 Z" fill="#6A625A" />
        <path d="M48 46 L57 30 L67 46 Z" fill="#6A625A" />
        <path d="M116 63 C142 58, 149 42, 147 29" fill="none" stroke="#A27B86" strokeWidth="6" />
        <path d="M45 81 L58 81 L51 104 Z" fill="#3A302B" />
        <path d="M75 83 L88 83 L82 108 Z" fill="#3A302B" />
        <path d="M97 82 L111 82 L105 106 Z" fill="#3A302B" />
      </Outline>
      <circle cx="45" cy="56" r="4" fill={COMMON.eye} />
      <circle cx="60" cy="57" r="4" fill={COMMON.eye} />
      <path d="M34 66 L23 65" stroke="#D9CFC7" strokeWidth="3" />
      <path d="M34 70 L20 72" stroke="#D9CFC7" strokeWidth="3" />
    </svg>
  );
}

function SkeletonSprite() {
  return (
    <svg viewBox="0 0 160 180" style={SPRITE_STYLE}>
      <Outline>
        <path d="M56 22 L103 22 L118 39 L111 58 L93 68 L66 68 L48 57 L42 38 Z" fill={COMMON.bone} />
        <path d="M73 66 L87 66 L90 108 L70 108 Z" fill={COMMON.bone} />
        <path d="M48 80 L112 80 L112 92 L48 92 Z" fill={COMMON.bone} />
        <path d="M45 91 L56 88 L68 138 L56 143 Z" fill={COMMON.bone} />
        <path d="M104 89 L115 92 L103 142 L92 138 Z" fill={COMMON.bone} />
        <path d="M68 106 L80 106 L76 160 L63 160 Z" fill={COMMON.bone} />
        <path d="M88 106 L100 106 L96 160 L84 160 Z" fill={COMMON.bone} />
      </Outline>
      <polygon points="69,40 76,36 77,44 70,47" fill="#121116" />
      <polygon points="91,40 84,36 83,44 90,47" fill="#121116" />
      <path d="M76 55 L84 55 L80 61 Z" fill="#3A2E2E" />
    </svg>
  );
}

function ShadowSprite() {
  return (
    <svg viewBox="0 0 170 180" style={SPRITE_STYLE}>
      <Outline>
        <path d="M84 16 L112 30 L130 58 L128 108 L141 152 L111 144 L93 168 L74 146 L41 156 L47 122 L38 80 L53 38 Z" fill={COMMON.shadow} />
        <path d="M51 118 L36 148 L58 140 Z" fill="#2A2145" />
        <path d="M118 142 L135 150 L122 119 Z" fill="#2A2145" />
      </Outline>
      <polygon points="60,78 73,72 79,82 64,86" fill="#7FCBFF" />
      <polygon points="108,72 120,78 116,86 101,82" fill="#7FCBFF" />
      <path d="M58 116 L81 126 L108 118 L95 134 L69 136 Z" fill="#6B47D8" stroke="#0B0910" strokeWidth="4" />
    </svg>
  );
}

function GolemSprite() {
  return (
    <svg viewBox="0 0 180 180" style={SPRITE_STYLE}>
      <Outline>
        <path d="M52 22 L124 22 L138 40 L130 70 L104 82 L74 82 L48 68 L40 42 Z" fill="#8B877F" />
        <path d="M36 72 L144 72 L152 90 L146 132 L36 132 L28 90 Z" fill="#747067" />
        <path d="M24 80 L42 78 L46 140 L30 146 L19 108 Z" fill="#625D55" />
        <path d="M136 78 L156 82 L160 108 L149 146 L134 140 Z" fill="#625D55" />
        <path d="M58 130 L80 130 L82 170 L62 170 Z" fill="#625D55" />
        <path d="M100 130 L122 130 L118 170 L98 170 Z" fill="#625D55" />
      </Outline>
      <polygon points="70,46 78,42 82,50 74,54" fill="#F0C563" />
      <polygon points="108,42 116,46 112,54 104,50" fill="#F0C563" />
      <path d="M60 96 L120 96" stroke="#595349" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function VampireSprite() {
  return (
    <svg viewBox="0 0 170 190" style={SPRITE_STYLE}>
      <Outline>
        <path d="M84 14 L103 19 L117 38 L114 68 L94 89 L74 88 L55 68 L52 36 L66 18 Z" fill="#E7DAD6" />
        <path d="M47 69 L59 37 L84 27 L110 36 L124 68 L111 78 L101 59 L66 60 L57 78 Z" fill="#1C1628" />
        <path d="M64 89 L106 89 L121 173 L90 163 L85 183 L80 163 L50 172 Z" fill="#251521" />
        <path d="M45 95 L34 121 L46 125 L61 109 L64 92 Z" fill="#4A1F31" />
        <path d="M123 95 L106 92 L110 110 L126 125 L138 121 Z" fill="#4A1F31" />
        <path d="M64 91 L84 121 L104 91" fill="#9E1D30" />
      </Outline>
      <polygon points="69,54 75,49 80,54 75,59" fill="#97253B" />
      <polygon points="96,54 91,49 86,54 91,59" fill="#97253B" />
    </svg>
  );
}

function DemonKingSprite() {
  return (
    <svg viewBox="0 0 190 210" style={SPRITE_STYLE}>
      <Outline>
        <path d="M58 41 L68 10 L88 36 Z" fill="#731212" />
        <path d="M132 41 L122 10 L102 36 Z" fill="#731212" />
        <path d="M71 24 L118 24 L133 46 L127 81 L108 94 L82 94 L61 80 L55 47 Z" fill="#8F2A17" />
        <path d="M53 95 L76 79 L114 79 L137 95 L156 181 L127 176 L114 190 L95 204 L76 191 L61 177 L35 181 Z" fill="#301011" />
        <path d="M68 99 L95 134 L122 99" fill="#E86A20" />
        <path d="M48 107 L68 107 L69 173 L52 173 Z" fill="#171415" />
        <path d="M122 107 L141 107 L139 173 L121 173 Z" fill="#171415" />
        <path d="M72 176 L90 176 L88 202 L72 202 Z" fill="#171415" />
        <path d="M101 176 L119 176 L117 202 L101 202 Z" fill="#171415" />
      </Outline>
      <polygon points="80,57 87,50 93,57 87,64" fill="#FFD55B" />
      <polygon points="109,57 102,50 96,57 102,64" fill="#FFD55B" />
    </svg>
  );
}

export function EnemySprite({ enemyId }) {
  switch (enemyId) {
    case "rat":
      return <RatSprite />;
    case "skeleton":
      return <SkeletonSprite />;
    case "shadow":
      return <ShadowSprite />;
    case "golem":
      return <GolemSprite />;
    case "vampire":
      return <VampireSprite />;
    case "demon_king":
      return <DemonKingSprite />;
    default:
      return (
        <svg viewBox="0 0 160 160" style={{ width:"100%", height:"100%" }}>
          <circle cx="80" cy="80" r="48" fill="#6A5A48" />
          <circle cx="62" cy="72" r="6" fill={COMMON.eye} />
          <circle cx="98" cy="72" r="6" fill={COMMON.eye} />
        </svg>
      );
  }
}
