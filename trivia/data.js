// Wonder Quiz — 70 Multi-Topic Educational Trivia Questions for Smart 7-8 Year Olds
// 7 Themes x 10 Questions: real verified photographs, LIVE Leaflet relief maps, and bespoke SVG diagrams
// Every question has 4 or 5 choices, 2 progressive deduction clues on miss, and a surprising "Did You Know?" fact.

window.WQ_DATA = (() => {
  function svgBox(bg, inner) {
    return `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="230" fill="${bg}"/>${inner}</svg>`;
  }

  const SVGS = {
    water_cycle: svgBox('#E2F1FA', `
      <rect x="0" y="168" width="360" height="62" fill="#2A7FB8"/>
      <path d="M0 172 Q90 158 180 172 T360 172 L360 230 L0 230 Z" fill="#1E669A"/>
      <path d="M230 168 L285 88 L355 168 Z" fill="#5D7B63"/>
      <path d="M272 108 L285 88 L299 108 L291 104 L285 110 L279 104 Z" fill="#FFFFFF"/>
      <circle cx="58" cy="48" r="24" fill="#F5B82E"/>
      <path d="M126 88h92a22 22 0 0 0 3-44 32 32 0 0 0-62-8 22 22 0 0 0-33 52Z" fill="#FFFFFF" stroke="#B7D2E6" stroke-width="3"/>
      <g stroke="#2A7FB8" stroke-width="4" stroke-linecap="round" opacity=".8">
        <path d="M84 152v-36m-8 8 8-10 8 10"/><path d="M112 152v-36m-8 8 8-10 8 10"/>
        <path d="M160 100l-4 18M182 100l-4 18M204 100l-4 18"/>
      </g>`),
    prism: svgBox('#141E2B', `
      <line x1="18" y1="146" x2="144" y2="112" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <polygon points="180,38 112,188 248,188" fill="rgba(190,230,255,.22)" stroke="#A7D8F5" stroke-width="4" stroke-linejoin="round"/>
      <line x1="144" y1="112" x2="213" y2="112" stroke="rgba(255,255,255,.65)" stroke-width="5"/>
      <line x1="213" y1="108" x2="344" y2="118" stroke="#EE4B4B" stroke-width="6"/>
      <line x1="215" y1="113" x2="344" y2="132" stroke="#F4922B" stroke-width="6"/>
      <line x1="217" y1="118" x2="344" y2="146" stroke="#F6D03B" stroke-width="6"/>
      <line x1="219" y1="123" x2="344" y2="160" stroke="#45B869" stroke-width="6"/>
      <line x1="221" y1="128" x2="344" y2="174" stroke="#3688D6" stroke-width="6"/>
      <line x1="223" y1="133" x2="344" y2="188" stroke="#9B62DE" stroke-width="6"/>`),
    sound_space: svgBox('#101928', `
      <circle cx="88" cy="115" r="34" fill="#3B8AC4"/><circle cx="78" cy="105" r="8" fill="#63B882"/><circle cx="98" cy="126" r="10" fill="#63B882"/>
      <circle cx="272" cy="115" r="24" fill="#CBD5E1"/><circle cx="264" cy="108" r="5" fill="#94A3B8"/><circle cx="281" cy="122" r="4" fill="#94A3B8"/>
      <g fill="#F8FAFC" opacity=".75"><circle cx="42" cy="42" r="2"/><circle cx="155" cy="36" r="2.5"/><circle cx="212" cy="52" r="2"/><circle cx="322" cy="46" r="2"/><circle cx="195" cy="186" r="2.5"/><circle cx="52" cy="188" r="2"/></g>
      <path d="M144 92a34 34 0 0 1 0 46M162 78a52 52 0 0 1 0 74" fill="none" stroke="#F5B82E" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="6 6"/>
      <line x1="176" y1="84" x2="218" y2="146" stroke="#E04F4F" stroke-width="6" stroke-linecap="round"/>
      <line x1="218" y1="84" x2="176" y2="146" stroke="#E04F4F" stroke-width="6" stroke-linecap="round"/>`),
    skeleton: svgBox('#F6EFE2', `
      <circle cx="116" cy="58" r="24" fill="#FFFFFF" stroke="#3B4D61" stroke-width="4"/>
      <rect x="92" y="92" width="48" height="62" rx="14" fill="#FFFFFF" stroke="#3B4D61" stroke-width="4"/>
      <path d="M98 108h36M98 122h36M98 136h36M116 82v72" stroke="#3B4D61" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 100 L64 146 M140 100 L168 146 M104 154 L96 206 M128 154 L136 206" stroke="#3B4D61" stroke-width="7" stroke-linecap="round"/>
      <rect x="202" y="54" width="122" height="122" rx="22" fill="#FFFFFF" stroke="#D45428" stroke-width="4"/>
      <text x="263" y="108" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" fill="#D45428">?</text>
      <text x="263" y="142" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#5A687A">BONES</text>`),
    music_staff: svgBox('#FBF4E4', `
      <g stroke="#2C3E50" stroke-width="3"><line x1="28" y1="68" x2="332" y2="68"/><line x1="28" y1="88" x2="332" y2="88"/><line x1="28" y1="108" x2="332" y2="108"/><line x1="28" y1="128" x2="332" y2="128"/><line x1="28" y1="148" x2="332" y2="148"/></g>
      <ellipse cx="92" cy="148" rx="13" ry="9" fill="#D45428" transform="rotate(-18 92 148)"/><line x1="104" y1="146" x2="104" y2="92" stroke="#D45428" stroke-width="4"/>
      <ellipse cx="152" cy="128" rx="13" ry="9" fill="#1E669A" transform="rotate(-18 152 128)"/><line x1="164" y1="126" x2="164" y2="72" stroke="#1E669A" stroke-width="4"/>
      <ellipse cx="212" cy="108" rx="13" ry="9" fill="#2A8C53" transform="rotate(-18 212 108)"/><line x1="224" y1="106" x2="224" y2="52" stroke="#2A8C53" stroke-width="4"/>
      <ellipse cx="272" cy="88" rx="13" ry="9" fill="#7D3FC0" transform="rotate(-18 272 88)"/><line x1="284" y1="86" x2="284" y2="38" stroke="#7D3FC0" stroke-width="4"/>
      <text x="180" y="198" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#2C3E50">A  B  C  D  E  F  G  ...  ?</text>`),
    color_wheel: svgBox('#131B26', `
      <circle cx="136" cy="112" r="62" fill="#EF3B3B" opacity=".88"/>
      <circle cx="224" cy="112" r="62" fill="#29C754" opacity=".88"/>
      <ellipse cx="180" cy="112" rx="22" ry="42" fill="#1E293B" stroke="#FFFFFF" stroke-width="3"/>
      <text x="180" y="121" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">?</text>
      <text x="108" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#FF8A8A">RED LIGHT</text>
      <text x="252" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#7BF09B">GREEN LIGHT</text>`),
    palindrome: svgBox('#EBF4FC', `
      <rect x="28" y="64" width="304" height="82" rx="22" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <line x1="180" y1="40" x2="180" y2="170" stroke="#D45428" stroke-width="3.5" stroke-dasharray="7 6"/>
      <text x="108" y="117" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">R A C</text>
      <circle cx="180" cy="105" r="22" fill="#FCEBE2" stroke="#D45428" stroke-width="3"/>
      <text x="180" y="116" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#D45428">E</text>
      <text x="252" y="117" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">C A R</text>
      <path d="M88 184h184M256 174l16 10-16 10M104 174l-16 10 16 10" fill="none" stroke="#2A8C53" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`),
    roman_num: svgBox('#F9F2E4', `
      <rect x="34" y="34" width="292" height="162" rx="20" fill="#FFFFFF" stroke="#B8832E" stroke-width="4"/>
      <text x="180" y="102" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="48" fill="#2C3E50">I  ·  V  ·  X  ·  L</text>
      <text x="180" y="160" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#D45428">XLII = ?</text>`),
    roman_year: svgBox('#F9F2E4', `
      <rect x="26" y="34" width="308" height="162" rx="20" fill="#FFFFFF" stroke="#B8832E" stroke-width="4"/>
      <text x="180" y="98" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="38" fill="#2C3E50">I · X · C · M</text>
      <text x="180" y="158" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#D45428">MCMXCIX = ?</text>`),
    flamingos: svgBox('#FCEAF0', `
      <g fill="#E85A8B" stroke="#A62B5A" stroke-width="2.5">
        <circle cx="96" cy="76" r="14"/><path d="M96 90c-6 18 10 24 14 42h-26c2-18 6-26 12-42Z"/>
        <circle cx="180" cy="64" r="14"/><path d="M180 78c-6 18 10 24 14 42h-26c2-18 6-26 12-42Z"/>
        <circle cx="264" cy="76" r="14"/><path d="M264 90c-6 18 10 24 14 42h-26c2-18 6-26 12-42Z"/>
      </g>
      <g stroke="#A62B5A" stroke-width="3.5" stroke-linecap="round">
        <line x1="94" y1="132" x2="94" y2="186"/><line x1="178" y1="120" x2="178" y2="186"/><line x1="262" y1="132" x2="262" y2="186"/>
      </g>
      <rect x="0" y="182" width="360" height="48" fill="#89C4E1"/>`),
    pangram: svgBox('#F3EEFA', `
      <rect x="24" y="42" width="312" height="146" rx="22" fill="#FFFFFF" stroke="#7342A8" stroke-width="4"/>
      <text x="180" y="92" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">"The quick brown fox</text>
      <text x="180" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">jumps over the lazy dog."</text>
      <text x="180" y="164" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#7342A8">A B C D E F ... X Y Z (26/26)</text>`),
    fibonacci: svgBox('#E9F6EE', `
      <rect x="26" y="34" width="308" height="162" rx="20" fill="#FFFFFF" stroke="#2A8C53" stroke-width="4"/>
      <text x="180" y="92" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E293B">1,  1,  2,  3,  5,  8,  13,  ?</text>
      <path d="M74 134 Q102 108 130 134 M130 134 Q166 104 202 134 M202 134 Q244 100 286 134" fill="none" stroke="#2A8C53" stroke-width="4" stroke-linecap="round"/>
      <text x="180" y="172" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#5A687A">Add the two numbers before it</text>`),
    etymology_dino: svgBox('#FDF2E4', `
      <rect x="24" y="44" width="142" height="106" rx="18" fill="#FFFFFF" stroke="#D45428" stroke-width="4"/>
      <text x="95" y="94" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#D45428">DEINOS</text>
      <text x="95" y="126" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#5A687A">Greek</text>
      <text x="180" y="106" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E293B">+</text>
      <rect x="194" y="44" width="142" height="106" rx="18" fill="#FFFFFF" stroke="#2A8C53" stroke-width="4"/>
      <text x="265" y="94" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#2A8C53">SAUROS</text>
      <text x="265" y="126" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#5A687A">Greek</text>
      <text x="180" y="192" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#1E293B">=  DINOSAUR</text>`),
    silent_letters: svgBox('#EBF4FC', `
      <rect x="30" y="46" width="300" height="138" rx="22" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="180" y="104" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">KNIGHT  ·  GNAT</text>
      <text x="180" y="152" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#D45428">GNAW  ·  WRIST</text>`),
    portmanteau: svgBox('#FCF0D8', `
      <rect x="26" y="46" width="128" height="72" rx="16" fill="#FFFFFF" stroke="#D6921A" stroke-width="4"/>
      <text x="90" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#1E293B">BREAKFAST</text>
      <text x="180" y="92" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#D45428">+</text>
      <rect x="206" y="46" width="128" height="72" rx="16" fill="#FFFFFF" stroke="#2A8C53" stroke-width="4"/>
      <text x="270" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#1E293B">LUNCH</text>
      <rect x="94" y="140" width="172" height="54" rx="16" fill="#D45428"/>
      <text x="180" y="176" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">=  BRUNCH</text>`),
    chess_grid: svgBox('#F5EFE4', `
      <defs>
        <pattern id="cb8" width="44" height="44" patternUnits="userSpaceOnUse" x="92" y="27">
          <rect width="44" height="44" fill="#FFFFFF"/>
          <rect x="22" width="22" height="22" fill="#3B5369"/>
          <rect y="22" width="22" height="22" fill="#3B5369"/>
        </pattern>
      </defs>
      <rect x="92" y="27" width="176" height="176" fill="url(#cb8)" stroke="#2C3E50" stroke-width="3"/>
      <rect x="114" y="92" width="132" height="46" rx="12" fill="rgba(255,255,255,.94)" stroke="#2C3E50" stroke-width="2.5"/>
      <text x="180" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#C85A27">8 x 8 = ?</text>`),
    anagram: svgBox('#E9F6EE', `
      <rect x="28" y="38" width="304" height="68" rx="18" fill="#FFFFFF" stroke="#2A8C53" stroke-width="4"/>
      <text x="180" y="83" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#2A8C53">L  I  S  T  E  N</text>
      <path d="M180 112v20m-10-8 10 10 10-10" fill="none" stroke="#D45428" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="28" y="140" width="304" height="62" rx="18" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="180" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">S  I  L  E  N  T</text>`),
    paint_easy: svgBox('#FBF6EC', `
      <circle cx="94" cy="112" r="48" fill="#E63946"/>
      <text x="160" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" fill="#1E293B">+</text>
      <circle cx="222" cy="112" r="48" fill="#F4C430"/>
      <text x="282" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="36" fill="#1E293B">=</text>
      <circle cx="322" cy="112" r="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
      <text x="322" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E293B">?</text>
      <text x="94" y="186" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#B91C1C">RED</text>
      <text x="222" y="186" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#A16207">YELLOW</text>`),
    shapes_easy: svgBox('#EEF6FC', `
      <polygon points="74,66 34,154 114,154" fill="#2A8C53"/>
      <rect x="142" y="70" width="78" height="78" rx="6" fill="#1E669A"/>
      <polygon points="292,58 336,84 336,136 292,162 248,136 248,84" fill="#D45428" stroke="#1E293B" stroke-width="4"/>
      <text x="292" y="120" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">6?</text>
      <text x="74" y="188" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#1E293B">3 sides</text>
      <text x="181" y="188" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#1E293B">4 sides</text>
      <text x="292" y="188" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#D45428">6 sides</text>`),
    rhyme_easy: svgBox('#FDF1F5', `
      <rect x="24" y="64" width="96" height="90" rx="18" fill="#FFFFFF" stroke="#C44569" stroke-width="4"/>
      <text x="72" y="120" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E293B">STAR</text>
      <rect x="132" y="64" width="96" height="90" rx="18" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="180" y="120" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E293B">CAR</text>
      <rect x="240" y="64" width="96" height="90" rx="18" fill="#FCEBE2" stroke="#D45428" stroke-width="4" stroke-dasharray="8 6"/>
      <text x="288" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" fill="#D45428">?</text>
      <text x="180" y="190" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="17" fill="#586678">Words that end with the same sound</text>`),
    count_legs: svgBox('#EEF8F1', `
      <ellipse cx="180" cy="118" rx="46" ry="30" fill="#2A8C53"/>
      <circle cx="118" cy="116" r="22" fill="#2A8C53"/>
      <circle cx="110" cy="110" r="4" fill="#FFFFFF"/><circle cx="109" cy="110" r="2" fill="#1E293B"/>
      <path d="M104 98l-16-22M116 94l-6-26" stroke="#1E5B32" stroke-width="4" stroke-linecap="round"/>
      <g stroke="#1E5B32" stroke-width="5" stroke-linecap="round">
        <path d="M150 144l-14 38M180 148v38M210 144l14 38"/>
        <path d="M150 92l-14-34M180 88V52M210 92l14-34" opacity=".45"/>
      </g>
      <text x="292" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" fill="#D45428">?</text>`),
    clock_easy: svgBox('#F4F0FA', `
      <circle cx="180" cy="115" r="82" fill="#FFFFFF" stroke="#6E3A99" stroke-width="6"/>
      <text x="180" y="54" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">12</text>
      <text x="242" y="123" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">3</text>
      <text x="180" y="188" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">6</text>
      <text x="118" y="123" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">9</text>
      <line x1="180" y1="115" x2="180" y2="66" stroke="#1E669A" stroke-width="6" stroke-linecap="round"/>
      <line x1="180" y1="115" x2="222" y2="115" stroke="#D45428" stroke-width="8" stroke-linecap="round"/>
      <circle cx="180" cy="115" r="7" fill="#1E293B"/>`),
    compass_rose: svgBox('#F7F1E3', `
      <circle cx="180" cy="115" r="72" fill="#FFFFFF" stroke="#B84E1F" stroke-width="4"/>
      <polygon points="180,48 194,104 180,115 166,104" fill="#D45428"/>
      <polygon points="180,182 194,126 180,115 166,126" fill="#3B5369"/>
      <polygon points="247,115 191,129 180,115 191,101" fill="#1E669A"/>
      <polygon points="113,115 169,129 180,115 169,101" fill="#E6B23A"/>
      <text x="180" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#D45428">N</text>
      <text x="180" y="212" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#3B5369">S</text>
      <text x="272" y="123" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E669A">E</text>
      <text x="86" y="123" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#A16207">?</text>`),
    periodic_au: svgBox('#182230', `
      <rect x="108" y="32" width="144" height="166" rx="18" fill="#233245" stroke="#F4C430" stroke-width="5"/>
      <text x="128" y="64" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#F4C430">79</text>
      <text x="180" y="132" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="68" fill="#FFFFFF">Au</text>
      <text x="180" y="174" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="20" fill="#CBD5E1">? (196.97)</text>`),
    morse_sos: svgBox('#141E2B', `
      <rect x="20" y="54" width="320" height="122" rx="22" fill="#1F2D40" stroke="#58A8E0" stroke-width="4"/>
      <g fill="#F4C430">
        <circle cx="52" cy="110" r="8"/><circle cx="74" cy="110" r="8"/><circle cx="96" cy="110" r="8"/>
        <rect x="122" y="102" width="28" height="16" rx="8"/><rect x="158" y="102" width="28" height="16" rx="8"/><rect x="194" y="102" width="28" height="16" rx="8"/>
        <circle cx="248" cy="110" r="8"/><circle cx="270" cy="110" r="8"/><circle cx="292" cy="110" r="8"/>
      </g>
      <text x="180" y="156" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="18" fill="#CBD5E1">3 dots · 3 dashes · 3 dots</text>`),
    prime_seq: svgBox('#EBF4FC', `
      <rect x="24" y="42" width="312" height="146" rx="22" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="180" y="106" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E293B">2, 3, 5, 7, 11, 13, ?</text>
      <text x="180" y="152" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="18" fill="#586678">Prime numbers</text>`),
    binary_bits: svgBox('#121B26', `
      <text x="180" y="58" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#94A3B8">8          4          2          1</text>
      <rect x="38" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="67" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <rect x="112" y="76" width="58" height="72" rx="14" fill="#1E293B" stroke="#475569" stroke-width="3"/><text x="141" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#64748B">0</text>
      <rect x="186" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="215" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <rect x="260" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="289" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <text x="180" y="190" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#F4C430">1011 in binary = ?</text>`)
  };

  const LEVELS = [
    { id: 'easy', name: 'Easy', age: 'Ages 4–6', desc: 'Short, playful questions for curious young explorers. Tap the speaker beside any answer to hear it read aloud.' },
    { id: 'medium', name: 'Medium', age: 'Ages 7–8', desc: 'All topics shuffled together: animals, nature, space, live maps, history, art, and word puzzles.' },
    { id: 'hard', name: 'Hard', age: 'Ages 9–11', desc: 'Deeper science, geography, history, art, and logic with trickier choices and two helpful clues.' },
    { id: 'extra', name: 'Extra Hard', age: 'Ages 11+', desc: 'A tough challenge packed with surprising facts and tricky questions that stump plenty of grown-ups.' }
  ];

  const THEMES = [
    { id: 'animals', name: 'Animals', color: '#247A48', darkColor: '#5CD18D', icon: 'th_animals' },
    { id: 'nature', name: 'Earth & Nature', color: '#1B6E63', darkColor: '#56CFC0', icon: 'th_nature' },
    { id: 'science', name: 'Space & Science', color: '#1C5E8F', darkColor: '#69B6EB', icon: 'th_science' },
    { id: 'geo', name: 'World Maps', color: '#B84E1F', darkColor: '#F28B5E', icon: 'th_geo' },
    { id: 'history', name: 'History', color: '#995D12', darkColor: '#F0B85A', icon: 'th_history' },
    { id: 'art', name: 'Art & Music', color: '#6E3A99', darkColor: '#C196EE', icon: 'th_art' },
    { id: 'words', name: 'Words & Logic', color: '#B33B5D', darkColor: '#F082A2', icon: 'th_words' }
  ];

  const QUESTIONS = [
    // ==================== 1. ANIMALS & WILDLIFE (10) ====================
    {
      id: 'ani_octopus', level: 'medium', theme: 'animals', media: 'photo', img: 'img/octopus.jpg', cap: 'Common octopus on the ocean floor', chip: 'Three hearts',
      q: 'An octopus has blue blood and an unusual body plan. How many hearts beat inside a single octopus?',
      opts: ['Three hearts', 'One giant heart', 'Two hearts', 'Eight hearts', 'Zero hearts'],
      answer: 'Three hearts',
      clue1: 'It needs extra pumping power because its copper-based blue blood carries less oxygen than red blood.',
      clue2: 'Two hearts pump blood to its gills, and one more pumps blood to the rest of its body.',
      fact: 'An octopus has three hearts and copper-based blue blood. Even stranger, the heart that pumps blood to its body stops beating while it swims, which is why octopuses prefer crawling.'
    },
    {
      id: 'ani_axolotl', level: 'hard', theme: 'animals', media: 'photo', img: 'img/axolotl.jpg', cap: 'Axolotl salamander native to lakes near Mexico City', chip: 'Regrowing limbs',
      q: 'This smiling amphibian from Mexico is famous among scientists for what superpower?',
      opts: ['Regrowing lost legs, tail, and even parts of its heart', 'Changing its skin color to match mossy lake stones', 'Producing a bright electric shock in muddy lakes', 'Gliding between tall trees using wide webbed feet'],
      answer: 'Regrowing lost legs, tail, and even parts of its heart',
      clue1: 'Doctors study this animal to learn how living bodies can repair serious injuries without leaving scars.',
      clue2: 'Think of regeneration — growing back missing body parts cleanly.',
      fact: 'Axolotls are salamanders that keep their feathery gills their whole lives. They can regrow entire limbs, spinal cord tissue, and parts of their heart and brain without scarring.'
    },
    {
      id: 'ani_hummingbird', level: 'medium', theme: 'animals', media: 'photo', img: 'img/hummingbird.jpg', cap: 'Ruby-throated hummingbird hovering in midair', chip: 'Hover & fly backward',
      q: 'Hummingbirds beat their wings over 50 times every second. What flight trick can they do that almost no other bird can?',
      opts: ['Hover in place and fly straight backward', 'Glide nonstop across the Pacific Ocean', 'Dive 500 feet deep underwater for fish', 'Sleep while soaring high above the clouds'],
      answer: 'Hover in place and fly straight backward',
      clue1: 'Their shoulder joints swivel like a tiny helicopter rotor so their wings push air on both the forward and back strokes.',
      clue2: 'Think about how they pull their long beak neatly back out of a narrow flower.',
      fact: 'Hummingbirds rotate their wings in a figure-eight pattern, giving them lift on every stroke so they can hover motionless, fly sideways, and even zoom backward.'
    },
    {
      id: 'ani_penguin', level: 'medium', theme: 'animals', media: 'photo', img: 'img/penguin.jpg', cap: 'Emperor penguins with a chick on Antarctic sea ice', chip: 'Father penguin',
      q: 'In the freezing Antarctic winter, which parent balances the Emperor penguin\'s single egg on its feet for two months without eating?',
      opts: ['The father penguin', 'The mother penguin', 'They swap turns every single day', 'An older brother penguin'],
      answer: 'The father penguin',
      clue1: 'One parent treks far back to the open sea to hunt fish right after the egg is laid.',
      clue2: 'He tucks the egg under a warm belly flap on top of his feet while huddling against blizzards.',
      fact: 'Male Emperor penguins fast for over two months in temperatures below -40 degrees Fahrenheit, balancing the egg off the ice on top of their feet until the mother returns.'
    },
    {
      id: 'ani_narwhal', level: 'hard', theme: 'animals', media: 'photo', img: 'img/narwhal.jpg', cap: 'Arctic narwhal surfacing with its spiral tusk', chip: 'Giant spiral tooth',
      q: 'The Arctic narwhal looks like a unicorn of the sea. What is its long spiral tusk actually made of?',
      opts: ['A giant spiral tooth growing through its lip', 'A hardened bone horn growing from its brow', 'A hollow breathing snorkel made of cartilage', 'A long spear-shaped nose bone from its skull'],
      answer: 'A giant spiral tooth growing through its lip',
      clue1: 'It is packed with millions of tiny nerve endings, just like something inside your own mouth when you bite into ice cream.',
      clue2: 'It is actually an overgrown left canine tooth that spirals up to 10 feet long.',
      fact: 'A narwhal\'s tusk is an inside-out spiral tooth packed with millions of nerve endings. Scientists think narwhals use it to sense water temperature, saltiness, and nearby fish.'
    },
    {
      id: 'ani_pangolin', level: 'hard', theme: 'animals', media: 'photo', img: 'img/pangolin.jpg', cap: 'Ground pangolin covered in overlapping scales', chip: 'Keratin scales',
      q: 'This shy mammal curls into an armored ball when scared. What are its tough overlapping scales made of?',
      opts: ['Keratin scales', 'Limestone rock plates', 'Beetle-shell chitin', 'Bony turtle plates'],
      answer: 'Keratin scales',
      clue1: 'Human hair, claws, and rhino horns are all built out of this exact same tough protein.',
      clue2: 'It is the same flexible material that forms your own fingernails — starting with K.',
      fact: 'Pangolins are the only mammals completely covered in scales. Their scales are made of keratin — the same protein found in human fingernails — and make up about 20% of their weight.'
    },
    {
      id: 'ani_cheetah', level: 'medium', theme: 'animals', media: 'photo', img: 'img/cheetah.jpg', cap: 'Cheetah scanning the African savanna', chip: 'Absorb sun glare',
      q: 'Cheetahs are the fastest land animals on Earth. Why do they have dark black tear-stripe marks running down from their eyes?',
      opts: ['To absorb bright sunlight glare while hunting', 'To warn hungry lions that they are venomous', 'To trap rainwater to drink in the dry desert', 'To help other cheetahs spot them in the dark'],
      answer: 'To absorb bright sunlight glare while hunting',
      clue1: 'Baseball and football players sometimes paint dark black strips right under their eyes for the exact same reason.',
      clue2: 'Unlike most big cats, cheetahs hunt in bright daytime sun and need clear vision.',
      fact: 'Those black tear marks soak up harsh daytime glare from the sun, working like natural anti-glare eye black so cheetahs can focus while sprinting up to 60 miles per hour.'
    },
    {
      id: 'ani_honeybee', level: 'medium', theme: 'animals', media: 'photo', img: 'img/honeybee.jpg', cap: 'Honeybee collecting golden pollen from a flower', chip: 'Waggle dance',
      q: 'When a scout honeybee finds a patch of great flowers, how does it tell the rest of the hive the exact direction and distance?',
      opts: ['By performing a figure-eight "waggle dance"', 'By buzzing in rapid Morse-code wing clicks', 'By painting arrows on wax with yellow pollen', 'By flying back and tapping each bee\'s wings', 'By leaving glowing scent trails in the air'],
      answer: 'By performing a figure-eight "waggle dance"',
      clue1: 'The scout moves across the vertical honeycomb inside the dark hive, angling its body relative to the sun.',
      clue2: 'Scientists named this famous bee signal after the shaking dance step it does in the middle.',
      fact: 'The angle of a bee\'s waggle dance shows the direction to the flowers compared to the sun, and the length of the waggle tells hive-mates how far away the flowers are.'
    },
    {
      id: 'ani_blue_whale', level: 'medium', theme: 'animals', media: 'photo', img: 'img/blue_whale.jpg', cap: 'Blue whale surfacing in the open ocean', chip: 'Tiny krill',
      q: 'The blue whale is the largest animal ever known to live on Earth — bigger than any dinosaur. What is its main food?',
      opts: ['Tiny shrimp-like krill', 'Giant deep-sea squids', 'Thick ocean kelp forests', 'Large schools of tuna'],
      answer: 'Tiny shrimp-like krill',
      clue1: 'Instead of sharp teeth, blue whales have comb-like baleen plates that act like a giant kitchen strainer.',
      clue2: 'Surprisingly, the biggest animal in the ocean eats some of the tiniest ocean creatures.',
      fact: 'A blue whale gulps huge mouthfuls of seawater and pushes the water out through comb-like baleen plates, trapping up to 4 tons of tiny krill every single day in summer.'
    },
    {
      id: 'ani_chameleon', level: 'medium', theme: 'animals', media: 'photo', img: 'img/chameleon.jpg', cap: 'Veiled chameleon standing on a rock', chip: 'Independent eyes',
      q: 'Chameleons are famous for changing color, but what is another astonishing thing their eyes can do?',
      opts: ['Look in two directions at once', 'See right through wooden bark', 'Glow like flashlights in darkness', 'Zoom in from half a mile away'],
      answer: 'Look in two directions at once',
      clue1: 'Each cone-shaped eyelid swivels on its own, giving the chameleon almost a full 360-degree view around its body.',
      clue2: 'One eye can look forward at a bug while the other checks behind for a hungry bird.',
      fact: 'Chameleon eyes swivel separately to scan all around, then lock both eyes forward at the same instant to judge exact distance before firing their sticky tongue.'
    },

    // ==================== 2. EARTH & NATURE (10) ====================
    {
      id: 'nat_volcano', level: 'medium', theme: 'nature', media: 'photo', img: 'img/volcano.jpg', cap: 'Glowing molten lava erupting from a volcano', chip: 'Magma vs. lava',
      q: 'Geologists use two different words for melted rock: magma and lava. What is the difference between them?',
      opts: ['Magma is underground; lava has reached the surface', 'Lava is hotter and blue; magma is cooler and grey', 'Magma comes from oceans; lava comes from mountains', 'Lava is solid grey ash; magma is melted rock'],
      answer: 'Magma is underground; lava has reached the surface',
      clue1: 'Both are the exact same molten rock — the name simply changes based on where the rock is located.',
      clue2: 'Think of the moment it breaks out of a volcano into the open air.',
      fact: 'Deep inside Earth\'s crust, molten rock is called magma. The instant it erupts onto Earth\'s surface or ocean floor, scientists call it lava.'
    },
    {
      id: 'nat_aurora', level: 'medium', theme: 'nature', media: 'photo', img: 'img/aurora.jpg', cap: 'Green and violet aurora ribbons glowing across a night sky', chip: 'Solar particles',
      q: 'What causes the shimmering green and purple curtains of the Northern Lights (aurora borealis) near the poles?',
      opts: ['Solar particles hitting gases in Earth\'s atmosphere', 'Moonlight reflecting off giant floating sea icebergs', 'High-altitude lightning shining through icy clouds', 'Volcanic gases glowing in the cold polar night air'],
      answer: 'Solar particles hitting gases in Earth\'s atmosphere',
      clue1: 'Earth\'s magnetic field funnels invisible streams of energy from the Sun toward the North and South Poles.',
      clue2: 'When those fast particles collide with oxygen and nitrogen high up in the air, the gases glow like a giant neon sign.',
      fact: 'Streams of charged particles from the Sun are steered by Earth\'s magnetic field toward the poles. Colliding with oxygen gives off bright green or red light, while nitrogen glows purple and blue.'
    },
    {
      id: 'nat_sequoia', level: 'medium', theme: 'nature', media: 'photo', img: 'img/sequoia.jpg', cap: 'Giant sequoia trees in California\'s Sierra Nevada', chip: 'Forest fires',
      q: 'Giant sequoia trees in California can live over 3,000 years. Surprisingly, what natural event helps their cones open and release seeds?',
      opts: ['Forest fires that heat their woody cones open', 'Heavy summer hailstorms that crack their cones', 'Strong earthquakes that shake their seeds loose', 'Hungry mountain bears that chew open each cone'],
      answer: 'Forest fires that heat their woody cones open',
      clue1: 'Their spongy bark is over two feet thick and flame-resistant, protecting the adult tree while clearing away shady brush.',
      clue2: 'The heat dries and pops open the woody cones so seeds can drop into fresh sunny ash.',
      fact: 'Thick fire-resistant bark protects giant sequoias during low forest fires. The rising heat dries out their cones so seeds rain down onto sunlit, nutrient-rich ash.'
    },
    {
      id: 'nat_flytrap', level: 'hard', theme: 'nature', media: 'photo', img: 'img/venus_flytrap.jpg', cap: 'Venus flytrap showing tiny trigger hairs inside its open leaf', chip: 'Nutrient-poor soil',
      q: 'Why do Venus flytraps catch and digest insects even though they are green plants that use sunlight?',
      opts: ['Their boggy soil lacks key nutrients like nitrogen', 'They grow only in dark shady forest hollows', 'Their shallow roots cannot soak up fresh rainwater', 'Trapped insects carry pollen to their lower stems'],
      answer: 'Their boggy soil lacks key nutrients like nitrogen',
      clue1: 'Plants make sugar from sunlight, air, and water — but they still need mineral building blocks from the soil.',
      clue2: 'Wet acidic bogs in North and South Carolina have almost no nitrogen, so bugs act like tiny fertilizer packets.',
      fact: 'Venus flytraps are native to poor, swampy soils in the Carolinas. A leaf only snaps shut if a bug bumps two tiny trigger hairs within about 20 seconds, avoiding false alarms from raindrops.'
    },
    {
      id: 'nat_coral', level: 'medium', theme: 'nature', media: 'photo', img: 'img/coral_reef.jpg', cap: 'Colorful coral colonies at Flynn Reef on the Great Barrier Reef', chip: 'Tiny living animals',
      q: 'Coral reefs look like colorful underwater rocks and plants, but what are corals actually?',
      opts: ['Colonies of thousands of tiny living animals', 'Hardened ocean mushrooms and sea fungi', 'Painted volcanic stones shaped by tides', 'Underwater cactus trees with rocky bark'],
      answer: 'Colonies of thousands of tiny living animals',
      clue1: 'Each tiny polyp has a ring of stinging tentacles — making corals close cousins of jellyfish and sea anemones.',
      clue2: 'They build hard limestone skeletons around their soft animal bodies over centuries.',
      fact: 'Reef-building corals are colonies of tiny animals called polyps. Microscopic algae live right inside their tissues, giving corals bright colors and making food from sunlight.'
    },
    {
      id: 'nat_ammonite', level: 'hard', theme: 'nature', media: 'photo', img: 'img/ammonite.jpg', cap: 'Spiral ammonite fossil preserved in stone', chip: 'Rising seafloors',
      q: 'Spiral ammonite fossils are sometimes found high up on snowy mountain peaks like the Himalayas. How did sea shells end up on mountaintops?',
      opts: ['Moving continents pushed ancient seafloors upward', 'Flooding oceans covered Everest 1,000 years ago', 'Glaciers carried shells up from coastal beaches', 'Ancient hikers buried millions of shells in rock'],
      answer: 'Moving continents pushed ancient seafloors upward',
      clue1: 'Earth\'s outer shell is broken into slow-moving tectonic plates that collide over millions of years.',
      clue2: 'Before India crashed into Asia, the rocks at the top of Mount Everest sat beneath an ancient ocean.',
      fact: 'Earth\'s continents slowly drift on tectonic plates. When plates collide, ancient seafloors full of marine fossils crumple and rise thousands of feet into the sky.'
    },
    {
      id: 'nat_geyser', level: 'medium', theme: 'nature', media: 'photo', img: 'img/geyser.jpg', cap: 'Old Faithful geyser erupting in Yellowstone National Park', chip: 'Volcanic steam',
      q: 'What shoots boiling water over 100 feet into the air at Yellowstone\'s Old Faithful geyser?',
      opts: ['Underground water heated by volcanic rock into steam', 'High-pressure ocean tides flowing beneath Wyoming', 'Hidden water pipes pumped by park rangers underground', 'Melting glacier rivers rushing through narrow caves'],
      answer: 'Underground water heated by volcanic rock into steam',
      clue1: 'Yellowstone sits right on top of a huge hot volcanic chamber deep beneath the ground.',
      clue2: 'When trapped water boils into expanding steam inside narrow rocky pipes, it blasts out like a shaken soda bottle.',
      fact: 'Rain and snow seep down cracks in Yellowstone\'s rock, heat up above volcanic magma, and flash into steam that blasts boiling water skyward roughly every 90 minutes.'
    },
    {
      id: 'nat_quartz', level: 'hard', theme: 'nature', media: 'photo', img: 'img/quartz.jpg', cap: 'Crystalline purple amethyst quartz geode', chip: 'Diamond',
      q: 'Minerals like this sparkling quartz crystal are ranked from 1 to 10 on the Mohs hardness scale. Which natural mineral scores a perfect 10 as the hardest on Earth?',
      opts: ['Diamond', 'Quartz', 'Gold', 'Topaz', 'Iron'],
      answer: 'Diamond',
      clue1: 'It scores a 10 out of 10 on the Mohs scale and is made of pure carbon squeezed under immense pressure deep inside Earth.',
      clue2: 'It is famous both as a sparkling gemstone and on industrial drill bits because almost nothing can scratch it.',
      fact: 'Diamonds form about 100 miles underground where carbon atoms lock into a super-tight crystal grid. Only another diamond can easily scratch a diamond.'
    },
    {
      id: 'nat_ring', level: 'medium', theme: 'nature', media: 'map', map: { lat: 24, lon: 134, zoom: 1.7, pin: [35.36, 138.73], pins: [[43.0, 144.0], [35.36, 138.73], [24.0, 121.5], [14.6, 121.0], [1.5, 127.4]], label: 'Pacific Ring of Fire' }, chip: 'Pacific Ocean',
      q: 'Around 75% of all active volcanoes on Earth sit in a giant horseshoe-shaped belt bordering which ocean?',
      opts: ['The Pacific Ocean', 'The Atlantic Ocean', 'The Indian Ocean', 'The Arctic Ocean'],
      answer: 'The Pacific Ocean',
      clue1: 'This volcanic horseshoe borders Japan, the Philippines, and Indonesia on one side, and stretches across to Alaska and South America on the other.',
      clue2: 'Scientists call this volcanic horseshoe the "Ring of Fire" — surrounding Earth\'s biggest ocean.',
      fact: 'The Pacific Ring of Fire traces the edges where the giant Pacific tectonic plate grinds and dives beneath neighboring plates, triggering most of Earth\'s volcanoes and earthquakes.'
    },
    {
      id: 'nat_water', level: 'medium', theme: 'nature', media: 'svg', svg: 'water_cycle', cap: 'Water evaporating, forming clouds, and falling back as rain',
      q: 'In the water cycle, what is the scientific word for invisible water vapor cooling high in the sky to form liquid cloud droplets?',
      opts: ['Condensation', 'Evaporation', 'Erosion', 'Photosynthesis', 'Gravity'],
      answer: 'Condensation',
      clue1: 'It is the exact same thing that makes tiny water drops bead up on the outside of an ice-cold glass on a humid day.',
      clue2: 'Evaporation turns liquid into gas; this word starts with "Con-" and turns gas back into tiny liquid droplets.',
      fact: 'Every cloud is made of billions of microscopic liquid droplets or ice crystals formed by condensation as rising air cools high above Earth.'
    },

    // ==================== 3. SPACE & SCIENCE (10) ====================
    {
      id: 'sci_uranus', level: 'hard', theme: 'science', media: 'photo', img: 'img/uranus.jpg', cap: 'Pale cyan ice giant Uranus photographed by Voyager 2', darkFit: true, chip: 'Uranus',
      q: 'Almost every planet spins upright like a spinning top, except one pale blue ice giant that rolls sideways on its side. Which planet is it?',
      opts: ['Uranus', 'Neptune', 'Mars', 'Jupiter', 'Venus'],
      answer: 'Uranus',
      clue1: 'It orbits far beyond Saturn and gets its pale cyan color from methane gas in its icy atmosphere.',
      clue2: 'Its tilt is an extreme 98 degrees — and its name starts with the letter U.',
      fact: 'Uranus is tilted almost completely sideways, probably from a colossal collision billions of years ago. As a result, each pole gets 42 straight years of sunlight followed by 42 years of darkness.'
    },
    {
      id: 'sci_saturn', level: 'medium', theme: 'science', media: 'photo', img: 'img/saturn.jpg', cap: 'Saturn and its gleaming rings seen by the Cassini spacecraft', darkFit: true, chip: 'Ice & rock rings',
      q: 'Saturn\'s famous gleaming rings stretch nearly three-quarters of the way from Earth to the Moon. What are they mostly made of?',
      opts: ['Billions of chunks of water ice and rock', 'Solid hoops of shiny gold metal', 'Swirling bands of glowing orange fire', 'Thick clouds of swirling yellow dust'],
      answer: 'Billions of chunks of water ice and rock',
      clue1: 'Because they reflect sunlight so brightly, astronomers realized they must be mostly frozen and shiny rather than dark soot.',
      clue2: 'The pieces range from tiny frost grains up to house-sized ice boulders orbiting together.',
      fact: 'Saturn\'s rings are over 90% water ice mixed with rocky dust. Even though they span 175,000 miles across, in most places they are thinner than a tall apartment building.'
    },
    {
      id: 'sci_mars', level: 'medium', theme: 'science', media: 'photo', img: 'img/mars.jpg', cap: 'Rusty red deserts and canyons of Mars', darkFit: true, chip: 'Iron oxide rust',
      q: 'Why does Mars glow rusty red-orange in our night sky?',
      opts: ['Its surface dust is full of iron oxide (rust)', 'Its entire surface is covered in hot lava', 'Thick orange dust storms hide blue oceans', 'Red mineral clouds trap sunlight above it'],
      answer: 'Its surface dust is full of iron oxide (rust)',
      clue1: 'Leave a steel bicycle chain out in the rain and oxygen turns the iron into this exact same reddish compound.',
      clue2: 'Mars is cold and dry today, coated in fine rusty iron dust.',
      fact: 'Martian rocks contain lots of iron that reacted with oxygen billions of years ago, coating the planet in fine iron-oxide dust — literally rust. Mars is also home to Olympus Mons, a volcano nearly three times taller than Mount Everest.'
    },
    {
      id: 'sci_jupiter', level: 'medium', theme: 'science', media: 'photo', img: 'img/jupiter.jpg', cap: 'Swirling clouds and Great Red Spot on Jupiter', darkFit: true, chip: 'Great Red Spot storm',
      q: 'What is the famous Great Red Spot on Jupiter, which is wide enough to swallow the entire planet Earth?',
      opts: ['A giant hurricane-like storm', 'A towering erupting volcano', 'A deep red asteroid crater', 'A frozen sea of red methane'],
      answer: 'A giant hurricane-like storm',
      clue1: 'Jupiter is a gas giant with no solid rocky surface at all — only deep swirling layers of gas and clouds.',
      clue2: 'Astronomers with telescopes have watched this towering whirlwind spin for nearly 200 years.',
      fact: 'Jupiter\'s Great Red Spot is a colossal high-pressure storm with winds over 250 miles per hour. Because Jupiter has no solid land to slow storms down, it has raged for centuries.'
    },
    {
      id: 'sci_iss', level: 'medium', theme: 'science', media: 'photo', img: 'img/iss.jpg', cap: 'The International Space Station orbiting high above Earth', darkFit: true, chip: '16 sunrises/day',
      q: 'Astronauts aboard the International Space Station orbit Earth at 17,500 miles per hour. Roughly how many sunrises do they see every 24 hours?',
      opts: ['16 sunrises every day', '1 sunrise, just like on Earth', '2 sunrises every day', '100 sunrises every day'],
      answer: '16 sunrises every day',
      clue1: 'One complete lap all the way around Earth takes the Space Station about 90 minutes.',
      clue2: 'Divide 24 hours by 1.5 hours per orbit to find the number of laps.',
      fact: 'Because the Space Station zips around Earth once every 90 minutes, astronauts cross from day to night 16 times every 24 hours — seeing 16 sunrises and 16 sunsets daily.'
    },
    {
      id: 'sci_eclipse', level: 'medium', theme: 'science', media: 'photo', img: 'img/eclipse.jpg', cap: 'Total solar eclipse showing the Sun\'s glowing corona', darkFit: true, chip: 'The Moon',
      q: 'What lines up directly between the Earth and the Sun to cause a total solar eclipse?',
      opts: ['The Moon', 'Venus', 'Mars', 'Halley\'s Comet', 'A giant storm cloud'],
      answer: 'The Moon',
      clue1: 'Even though the Sun is 400 times wider, this nearby neighbor happens to be about 400 times closer to Earth.',
      clue2: 'Its shadow sweeps across Earth in daylight, turning noon into twilight for a few minutes.',
      fact: 'A remarkable cosmic coincidence makes total solar eclipses possible: the Sun is roughly 400 times larger than the Moon, and also about 400 times farther away, so they look the same size in our sky.'
    },
    {
      id: 'sci_prism', level: 'hard', theme: 'science', media: 'svg', svg: 'prism', cap: 'Glass prism bending white light into a rainbow spectrum', chip: 'Prism spectrum',
      q: 'When white sunlight passes through a glass prism, it fans out into a full rainbow. Why does that happen?',
      opts: ['White light holds all rainbow colors, each bending differently', 'Glass crystals add colored mineral tint as light passes through', 'Sunlight heats the glass edges until they glow in colored bands', 'Static electricity inside the glass sparks into bright colors'],
      answer: 'White light holds all rainbow colors, each bending differently',
      clue1: 'Isaac Newton proved this by shining the rainbow through a second prism and combining it right back into white light.',
      clue2: 'Violet light bends the most in glass and red bends the least, separating the hidden colors already inside white light.',
      fact: 'White sunlight is a blend of every color of the rainbow. Raindrops act like millions of tiny prisms after a storm, bending each wavelength slightly differently to paint a rainbow.'
    },
    {
      id: 'sci_sound', level: 'hard', theme: 'science', media: 'svg', svg: 'sound_space', cap: 'Outer space is a near-empty vacuum between Earth and the Moon', chip: 'Vacuum of space',
      q: 'In outer space, even a gigantic rocket explosion would be completely silent to a nearby astronaut floating outside. Why?',
      opts: ['Sound needs air or matter to vibrate, and space is empty', 'Outer space is far too cold for sound waves to keep moving', 'Gravity from nearby planets pulls all sound waves downward', 'Thick astronaut helmets bounce every space noise right back'],
      answer: 'Sound needs air or matter to vibrate, and space is empty',
      clue1: 'Think about how sound actually travels from a ringing bell to your eardrum.',
      clue2: 'Light can travel across empty space, but sound is a chain reaction of bumping molecules — and space has almost none.',
      fact: 'Sound travels as vibrations bumping from one molecule to the next through air, water, or solid rock. Because space is an almost empty vacuum, astronauts rely on radio waves (a form of light) to talk.'
    },
    {
      id: 'sci_bones', level: 'medium', theme: 'science', media: 'svg', svg: 'skeleton', cap: 'Human skeletal system', chip: 'Newborn baby',
      q: 'Surprising human-body fact: who actually has more separate bones inside their skeleton?',
      opts: ['A newborn baby', 'A full-grown adult', 'Both have the exact same number', 'A teenager has twice as many as a baby'],
      answer: 'A newborn baby',
      clue1: 'As kids grow up, many smaller soft bones and cartilage pieces slowly join together into larger solid bones.',
      clue2: 'Adults end up with 206 bones because nearly 100 smaller bones fuse together as you grow.',
      fact: 'Newborn babies start with around 300 bones and cartilage pieces — including separate skull plates that help them grow — which fuse into 206 sturdy adult bones.'
    },
    {
      id: 'sci_microscope', level: 'medium', theme: 'science', media: 'photo', img: 'img/dna.jpg', cap: 'Optical laboratory microscope', chip: 'Living cells',
      q: 'Under a microscope like this one, scientists can see the tiny living building blocks that make up every plant, animal, and person. What are they called?',
      opts: ['Cells', 'Crystals', 'Spores', 'Fibers', 'Pollen'],
      answer: 'Cells',
      clue1: 'Scientist Robert Hooke named them in 1665 after looking at thin cork under a microscope and thinking the tiny boxes looked like monks\' rooms.',
      clue2: 'Your own body is built out of roughly 30 trillion of these microscopic units.',
      fact: 'Every living organism is made of one or more cells. Some living things, like bacteria, are just one single cell, while a human body contains tens of trillions working together.'
    },

    // ==================== 4. WORLD GEOGRAPHY (10 — 6 LIVE LEAFLET MAPS + 4 LANDMARK PHOTOS) ====================
    {
      id: 'geo_amazon', level: 'medium', theme: 'geo', media: 'map', map: { lat: -10, lon: -60, zoom: 1.9, pin: [-3.1, -60.0], label: 'Amazon River, South America' },
      q: 'Look at this South American map pin. Which mighty river here carries more fresh water to the ocean than any other river on Earth?',
      opts: ['The Amazon River', 'The Nile River', 'The Mississippi River', 'The Danube River', 'The Yangtze River'],
      answer: 'The Amazon River',
      clue1: 'It winds eastward from the Andes Mountains right through the world\'s largest tropical rainforest in Brazil.',
      clue2: 'It shares its name with a giant rainforest — and starts with the first letter of the alphabet.',
      fact: 'The Amazon discharges about one-fifth of all river water entering Earth\'s oceans. It is so wide in places during the rainy season that you cannot see the opposite bank.'
    },
    {
      id: 'geo_sahara', level: 'medium', theme: 'geo', media: 'map', map: { lat: 21, lon: 13, zoom: 2.0, pin: [23.4, 12.0], label: 'Sahara Desert, North Africa' },
      q: 'This pin marks Earth\'s largest hot desert, roughly the size of the entire United States. What is its name?',
      opts: ['The Sahara Desert', 'The Gobi Desert', 'The Mojave Desert', 'The Atacama Desert'],
      answer: 'The Sahara Desert',
      clue1: 'It stretches across 11 countries in northern Africa from the Atlantic Ocean all the way to the Red Sea.',
      clue2: 'Its name comes from the Arabic word "sahra", which literally means "desert".',
      fact: 'The Sahara spans over 3.5 million square miles across North Africa. Scientists have found ancient rock paintings of hippos and giraffes proving parts of it were lush green grasslands 7,000 years ago.'
    },
    {
      id: 'geo_greenland', level: 'medium', theme: 'geo', media: 'map', map: { lat: 64, lon: -42, zoom: 1.9, pin: [70.0, -40.0], label: 'Greenland' },
      q: 'This massive icy land in the far North Atlantic is the largest island on Earth (since Australia counts as a continent). What is it called?',
      opts: ['Greenland', 'Iceland', 'Madagascar', 'New Guinea', 'Borneo'],
      answer: 'Greenland',
      clue1: 'Despite its colorful name, about 80% of this island is covered by a mile-thick sheet of white ice.',
      clue2: 'Viking explorer Erik the Red gave it an inviting leafy-sounding name to attract settlers.',
      fact: 'Greenland is the world\'s largest island and is covered by an enormous ice sheet up to two miles thick. Viking sagas say Erik the Red named it "Greenland" to encourage settlers to move there.'
    },
    {
      id: 'geo_panama', level: 'hard', theme: 'geo', media: 'map', map: { lat: 10, lon: -80, zoom: 3.2, pin: [9.08, -79.68], label: 'Panama Canal' },
      q: 'Ships save an 8,000-mile voyage around the bottom of South America by sailing through a famous shortcut at this narrow strip of land. What is it called?',
      opts: ['The Panama Canal', 'The Suez Canal', 'The Erie Canal', 'The Strait of Gibraltar'],
      answer: 'The Panama Canal',
      clue1: 'Giant water elevators called locks lift cargo ships 85 feet up over Central America between the Atlantic and Pacific Oceans.',
      clue2: 'It is named after the narrow Central American country it cuts across.',
      fact: 'Opened in 1914, the 51-mile Panama Canal connects the Atlantic and Pacific Oceans. Huge locks fill with fresh lake water to lift ships up and over the central hills.'
    },
    {
      id: 'geo_australia', level: 'medium', theme: 'geo', media: 'map', map: { lat: -25, lon: 134, zoom: 2.2, pin: [-25.3, 131.0], label: 'Australia' },
      q: 'Which place shown on this map is BOTH a single country AND its own continent?',
      opts: ['Australia', 'Antarctica', 'Brazil', 'India', 'New Zealand'],
      answer: 'Australia',
      clue1: 'It sits in the Southern Hemisphere and is home to kangaroos, koalas, platypuses, and the Great Barrier Reef.',
      clue2: 'It is the smallest of the seven continents — and one entire nation covers it.',
      fact: 'Australia is the only country that takes up an entire continent. Because it drifted isolated for millions of years, over 80% of its mammals — including kangaroos and wombats — live nowhere else on Earth.'
    },
    {
      id: 'geo_iceland', level: 'hard', theme: 'geo', media: 'map', map: { lat: 62, lon: -16, zoom: 2.7, pin: [64.9, -19.0], label: 'Iceland' },
      q: 'Nicknamed the "Land of Fire and Ice", this volcanic island just south of the Arctic Circle heats most of its homes with underground hot springs. Which country is it?',
      opts: ['Iceland', 'Norway', 'Ireland', 'Finland'],
      answer: 'Iceland',
      clue1: 'Its capital, Reykjavik, is the northernmost capital of any sovereign country in the world.',
      clue2: 'Look at this island sitting in the North Atlantic between Greenland and Great Britain.',
      fact: 'Iceland sits right on the crack where the North American and Eurasian tectonic plates pull apart, giving it both huge glaciers and steaming geothermal springs that heat nearly all its homes.'
    },
    {
      id: 'geo_everest', level: 'medium', theme: 'geo', media: 'photo', img: 'img/everest.jpg', cap: 'Mount Everest rising above the Himalayas',
      q: 'Mount Everest rises 29,032 feet above sea level, making it the tallest mountain above sea level on Earth. Which Asian mountain range is it part of?',
      opts: ['The Himalayas', 'The Alps', 'The Andes', 'The Rocky Mountains', 'The Appalachians'],
      answer: 'The Himalayas',
      clue1: 'This giant mountain wall stretches along the border between Nepal, Tibet, and India.',
      clue2: 'Its name comes from ancient Sanskrit words meaning "Home of Snow" — starting with H.',
      fact: 'Mount Everest sits in the Himalayas on the border of Nepal and Tibet. In Nepali it is called Sagarmatha, and in Tibetan it is called Chomolungma ("Goddess Mother of the World").'
    },
    {
      id: 'geo_machu', level: 'medium', theme: 'geo', media: 'photo', img: 'img/machu_picchu.jpg', cap: 'Stone terraces of Machu Picchu high in Peru\'s Andes Mountains', chip: 'The Inca',
      q: 'High in the misty Andes Mountains of Peru, which ancient civilization built this famous stone city of Machu Picchu?',
      opts: ['The Inca', 'The Maya', 'The Aztec', 'The Ancient Egyptians'],
      answer: 'The Inca',
      clue1: 'Their empire stretched along the west coast of South America and used knotted strings called quipu to keep records.',
      clue2: 'They fitted giant stones together so tightly without mortar that not even a thin knife blade fits between them.',
      fact: 'Built by the Inca Empire in the 1400s, Machu Picchu sits nearly 8,000 feet high in the Peruvian Andes. Its interlocking stones were designed to wiggle slightly and survive earthquakes.'
    },
    {
      id: 'geo_petra', level: 'hard', theme: 'geo', media: 'photo', img: 'img/petra.jpg', cap: 'The Monastery (Ad-Deir) carved straight into rose-pink sandstone cliffs at Petra, Jordan', chip: 'Carved into cliffs',
      q: 'Nicknamed the "Rose City", Petra in Jordan is famous because its ancient buildings were made in what extraordinary way?',
      opts: ['Carved straight into pink sandstone cliffs', 'Stacked from giant blocks of white marble', 'Built on wooden stilts over a desert lake', 'Molded from sun-dried desert mud bricks'],
      answer: 'Carved straight into pink sandstone cliffs',
      clue1: 'Look closely at the cliff face surrounding the doorway and columns in the photograph.',
      clue2: 'Ancient Nabataean sculptors chiseled from the top down straight into the canyon rock wall.',
      fact: 'Over 2,000 years ago, the Nabataeans carved Petra\'s temples, tombs, and water channels directly into rose-colored canyon cliffs in southern Jordan, creating an oasis along desert spice routes.'
    },
    {
      id: 'geo_venice', level: 'medium', theme: 'geo', media: 'photo', img: 'img/venice.jpg', cap: 'Boats gliding down the Grand Canal in Venice, Italy',
      q: 'This famous Italian city is built across over 100 small islands where boats and water buses replace cars along winding canals. Which city is it?',
      opts: ['Venice', 'Rome', 'Florence', 'Milan', 'Naples'],
      answer: 'Venice',
      clue1: 'Over 400 footbridges link its islands together, and sleek black rowing boats called gondolas glide past its palaces.',
      clue2: 'It sits in a sheltered lagoon in northeastern Italy and starts with the letter V.',
      fact: 'Venice is built on millions of wooden tree trunks driven deep into the lagoon mud centuries ago. Underwater without oxygen, the wood hardened almost like stone.'
    },

    // ==================== 5. HISTORY & INVENTIONS (10) ====================
    {
      id: 'his_pyramids', level: 'medium', theme: 'history', media: 'photo', img: 'img/pyramids.jpg', cap: 'The Great Pyramid of Giza near Cairo, Egypt',
      q: 'Built over 4,500 years ago, the Great Pyramid of Giza is the ONLY one of the Seven Wonders of the Ancient World still standing. Which river flows near it?',
      opts: ['The Nile River', 'The Amazon River', 'The Tigris River', 'The Thames River'],
      answer: 'The Nile River',
      clue1: 'Ancient Egyptians floated massive limestone blocks on barges along this famous river flowing north through Egypt.',
      clue2: 'It is the longest river in Africa and starts with the letter N.',
      fact: 'The Great Pyramid was built for Pharaoh Khufu out of more than two million stone blocks. For over 3,800 years, it was the tallest human-made structure on Earth.'
    },
    {
      id: 'his_rosetta', level: 'hard', theme: 'history', media: 'photo', img: 'img/rosetta_stone.jpg', cap: 'The Rosetta Stone, carved with three scripts in 196 BCE', chip: 'Rosetta Stone',
      q: 'Why was discovering the Rosetta Stone in 1799 such a huge breakthrough for historians?',
      opts: ['It held the same message in three scripts, unlocking hieroglyphs', 'It was the first carved stone map of the Mediterranean Sea', 'It listed the secret formula for making ancient Roman concrete', 'It was the oldest stone calendar predicting solar eclipses'],
      answer: 'It held the same message in three scripts, unlocking hieroglyphs',
      clue1: 'Scholars could already read Ancient Greek at the bottom of the slab, so they could compare it line by line with the picture writing at the top.',
      clue2: 'Before this discovery, nobody on Earth had been able to read Ancient Egyptian tomb inscriptions for over 1,400 years.',
      fact: 'The Rosetta Stone carries the same royal decree in three scripts: Egyptian hieroglyphs, everyday Demotic, and Ancient Greek. Using royal names in ovals called cartouches, scholar Jean-François Champollion cracked the code in 1822.'
    },
    {
      id: 'his_gutenberg', level: 'medium', theme: 'history', media: 'photo', img: 'img/printing_press.jpg', cap: 'Historic wooden printing press with movable metal type', chip: 'Copied by hand',
      q: 'In the 1440s, Johannes Gutenberg changed world history by building a mechanical printing press with movable metal letters. Before that, how were books in Europe made?',
      opts: ['Copied one page at a time by hand', 'Typed on early brass typewriters', 'Printed with giant rubber stamps', 'Photographed onto glass plates'],
      answer: 'Copied one page at a time by hand',
      clue1: 'Before the press, producing even a single copy of a book took months, so only wealthy libraries could afford them.',
      clue2: 'Trained scribes sat at wooden desks carefully writing every single line in ink with a quill.',
      fact: 'Movable type printing let workshops produce hundreds of books in the time it once took to copy one by hand — spreading science, maps, and stories across the world. (Woodblock and clay movable type had already been invented even earlier in China and Korea.)'
    },
    {
      id: 'his_wright', level: 'medium', theme: 'history', media: 'photo', img: 'img/wright_flyer.jpg', cap: 'The Wright Flyer lifting off at Kitty Hawk, North Carolina, 1903',
      q: 'In December 1903, Orville and Wilbur Wright made the first powered airplane flight at Kitty Hawk, North Carolina. What did they build and repair for a living before airplanes?',
      opts: ['Bicycles', 'Steam locomotives', 'Sailing ships', 'Grand pianos', 'Pocket watches'],
      answer: 'Bicycles',
      clue1: 'Their shop in Dayton, Ohio taught them how to build super-light frames, chains, and how leaning helps steer a balancing machine.',
      clue2: 'Think of a two-wheeled human-powered vehicle.',
      fact: 'The Wright brothers ran a bicycle shop in Dayton, Ohio. Their first flight lasted just 12 seconds and covered 120 feet — shorter than the wingspan of a modern jumbo jet.'
    },
    {
      id: 'his_apollo', level: 'medium', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Apollo 11 astronauts walking on the Moon in July 1969', darkFit: true, chip: 'Neil Armstrong',
      q: 'In July 1969, who became the first human being to step onto the surface of the Moon during Apollo 11?',
      opts: ['Neil Armstrong', 'Yuri Gagarin', 'Sally Ride', 'Galileo Galilei', 'John Glenn'],
      answer: 'Neil Armstrong',
      clue1: 'As his boot touched the dusty lunar soil, he spoke the famous words: "That\'s one small step for a man, one giant leap for mankind."',
      clue2: 'He landed the Eagle module alongside Buzz Aldrin, and his last name means "strong arm".',
      fact: 'Neil Armstrong and Buzz Aldrin explored the Moon\'s Sea of Tranquility while Michael Collins orbited above. Because there is no wind or rain on the Moon, their footprints could last millions of years.'
    },
    {
      id: 'his_terracotta', level: 'hard', theme: 'history', media: 'photo', img: 'img/terracotta.jpg', cap: 'Rows of life-sized clay soldiers in Xi\'an, China', chip: 'Emperor Qin Shi Huang',
      q: 'In 1974, farmers digging a well in China accidentally uncovered thousands of life-sized clay soldiers buried underground. Who were they built to guard?',
      opts: ['China\'s first emperor, Qin Shi Huang', 'Kublai Khan of the Mongol Empire', 'Chinese explorer Admiral Zheng He', 'Ancient Silk Road merchant princes'],
      answer: 'China\'s first emperor, Qin Shi Huang',
      clue1: 'They were sculpted over 2,200 years ago near his giant underground tomb to protect him in the afterlife.',
      clue2: 'He was the ruler who first united China into one empire and connected early sections of the Great Wall.',
      fact: 'The Terracotta Army includes over 8,000 clay soldiers, 130 chariots, and 670 horses made for Emperor Qin Shi Huang — the ruler who unified China and linked early sections of the Great Wall.'
    },
    {
      id: 'his_colosseum', level: 'medium', theme: 'history', media: 'photo', img: 'img/colosseum.jpg', cap: 'The Colosseum amphitheater in Rome, Italy', chip: 'Sunshade awning',
      q: 'Finished in 80 CE, the Roman Colosseum could seat over 50,000 spectators — and it even had a giant retractable canvas awning overhead. What was the awning for?',
      opts: ['To shade the crowd from the hot Italian sun', 'To catch rainwater for indoor swimming races', 'To launch hot-air balloons above the stadium', 'To bounce echoes so speakers sounded louder'],
      answer: 'To shade the crowd from the hot Italian sun',
      clue1: 'Roman sailors from the navy were specially stationed on the top rim to pull ropes and rigging across the open roof.',
      clue2: 'Sitting in an outdoor stadium in summer in Rome gets scorching hot without shade.',
      fact: 'Called the velarium, the Colosseum\'s huge retractable sunshade was operated by Roman navy sailors using ropes and masts. Beneath the arena floor was a maze of trapdoors and elevators for animals and scenery.'
    },
    {
      id: 'his_trex', level: 'hard', theme: 'history', media: 'photo', img: 'img/trex.jpg', cap: 'Fossilized skeleton of Tyrannosaurus rex', chip: 'Cretaceous Period',
      q: 'Many movies lump all dinosaurs together, but Tyrannosaurus rex actually lived during which prehistoric period — closer in time to humans than to Stegosaurus?',
      opts: ['The Cretaceous Period', 'The Jurassic Period', 'The Ice Age', 'The Bronze Age'],
      answer: 'The Cretaceous Period',
      clue1: 'Stegosaurus lived in the Jurassic Period and had already been extinct for over 80 million years before T. rex ever walked Earth.',
      clue2: 'This was the final age of non-bird dinosaurs, ending 66 million years ago with an asteroid impact — starting with C.',
      fact: 'Tyrannosaurus rex lived near the very end of the Cretaceous Period, about 68 to 66 million years ago. That means T. rex is closer in time to you today than it was to Stegosaurus.'
    },
    {
      id: 'his_silkroad', level: 'medium', theme: 'history', media: 'map', map: { lat: 36, lon: 68, zoom: 1.4, pin: [39.65, 66.96], route: [[34.26, 108.94], [40.14, 94.66], [39.47, 75.99], [39.65, 66.96], [35.69, 51.39], [41.01, 28.98]], label: 'The Silk Road' }, chip: 'The Silk Road',
      q: 'For over 1,500 years, camel caravans carried silk, spices, paper, and ideas across Asia between China and the Mediterranean. What were these famous trade routes called?',
      opts: ['The Silk Road', 'The Oregon Trail', 'The Pony Express', 'The Spice Highway'],
      answer: 'The Silk Road',
      clue1: 'Explorer Marco Polo famously wrote about traveling along branches of these Asian trade routes in the 1200s.',
      clue2: 'They were named after China\'s most prized luxury fabric, spun from the cocoons of tiny caterpillars.',
      fact: 'The Silk Road was a giant network of desert and mountain trails linking China, Central Asia, India, Persia, and Europe. Along with silk and spices, travelers shared paper, compasses, astronomy, and music.'
    },
    {
      id: 'his_olympics', level: 'medium', theme: 'history', media: 'map', map: { lat: 38.5, lon: 22.0, zoom: 3.4, pin: [37.64, 21.63], label: 'Olympia, Greece' },
      q: 'The very first Olympic Games were held nearly 2,800 years ago at this site shown on the map — where winners received a wreath of olive leaves. Which country is it?',
      opts: ['Greece', 'Egypt', 'Spain', 'Turkey', 'Sweden'],
      answer: 'Greece',
      clue1: 'The festival took place in a sanctuary called Olympia every four years in honor of Zeus.',
      clue2: 'Look at the sunny Mediterranean peninsula south of the Balkans.',
      fact: 'Beginning around 776 BCE in Olympia, Greece, the ancient Olympics inspired a temporary peace truce so athletes and spectators could travel safely. Modern Olympic Games revived the tradition in Athens in 1896.'
    },

    // ==================== 6. ART, MUSIC & MYTH (10) ====================
    {
      id: 'art_starry', level: 'medium', theme: 'art', media: 'photo', img: 'img/starry_night.jpg', cap: 'The Starry Night (1889), oil on canvas',
      q: 'Who painted this swirling night sky masterpiece, "The Starry Night", in 1889?',
      opts: ['Vincent van Gogh', 'Pablo Picasso', 'Claude Monet', 'Frida Kahlo', 'Michelangelo'],
      answer: 'Vincent van Gogh',
      clue1: 'This Dutch artist loved thick, energetic brushstrokes of bright yellow and deep cobalt blue — and also painted famous sunflowers.',
      clue2: 'His last name starts with "van" and is pronounced "van Go" in English.',
      fact: 'Dutch painter Vincent van Gogh painted "The Starry Night" from memory looking out his window in southern France. Amazingly, scientists found that his swirling sky closely matches real mathematical patterns of wind turbulence.'
    },
    {
      id: 'art_wave', level: 'hard', theme: 'art', media: 'photo', img: 'img/great_wave.jpg', cap: 'The Great Wave off Kanagawa (c. 1831) by Katsushika Hokusai',
      q: 'In this famous Japanese woodblock print by Hokusai, a towering blue ocean wave rises over fishing boats. What famous landmark peeks out in the background?',
      opts: ['Mount Fuji', 'Mount Everest', 'The Eiffel Tower', 'The Great Wall'],
      answer: 'Mount Fuji',
      clue1: 'Look low near the center under the giant claw-like crest of foam for a snow-capped cone.',
      clue2: 'It is Japan\'s tallest and most iconic volcanic peak.',
      fact: 'Katsushika Hokusai carved "The Great Wave" as part of a series called "Thirty-Six Views of Mount Fuji". Because woodblocks could be inked and stamped repeatedly, thousands of prints were sold for the price of a bowl of noodles.'
    },
    {
      id: 'art_mona', level: 'medium', theme: 'art', media: 'photo', img: 'img/mona_lisa.jpg', cap: 'Mona Lisa (c. 1503–1519) by Leonardo da Vinci',
      q: 'Leonardo da Vinci painted the mysterious smile of the "Mona Lisa" over 500 years ago. Which world-famous museum in Paris displays it today?',
      opts: ['The Louvre', 'The Smithsonian', 'The British Museum', 'The Prado'],
      answer: 'The Louvre',
      clue1: 'This enormous former royal palace in France has a famous glass pyramid right in its courtyard.',
      clue2: 'Its name starts with "The L..." and it is the most visited art museum on Earth.',
      fact: 'Leonardo da Vinci kept the Mona Lisa with him for years, adding ultra-thin layers of paint to blend soft shadows around her eyes and smile. Today millions of visitors see it behind bulletproof glass at the Louvre in Paris.'
    },
    {
      id: 'art_parthenon', level: 'medium', theme: 'art', media: 'photo', img: 'img/parthenon.jpg', cap: 'The Parthenon temple atop the Acropolis in Athens', chip: 'Athena',
      q: 'Built on a rocky hilltop in Athens, the ancient Parthenon honored which Greek goddess of wisdom and crafts?',
      opts: ['Athena', 'Artemis', 'Hera', 'Aphrodite', 'Demeter'],
      answer: 'Athena',
      clue1: 'In Greek myth, her sacred bird was the wise owl and she gifted the city an olive tree.',
      clue2: 'The city of Athens itself is named directly after her.',
      fact: 'Myth says Athena won the honor of naming Athens by gifting the people an olive tree, which gave them food, oil, and wood. The Parthenon\'s marble columns curve slightly outward so they look perfectly straight from afar.'
    },
    {
      id: 'art_sagrada', level: 'hard', theme: 'art', media: 'photo', img: 'img/sagrada.jpg', cap: 'The Sagrada Familia basilica designed by Antoni Gaudi in Barcelona', chip: '140+ years building',
      q: 'Architect Antoni Gaudí designed this extraordinary church in Barcelona with stone columns that branch like forest trees. What is unusual about its construction?',
      opts: ['Builders have been working on it for over 140 years', 'Every stone wall was shipped piece by piece from Egypt', 'Its tallest spires are cast entirely out of hammered bronze', 'It was originally constructed as a medieval royal castle'],
      answer: 'Builders have been working on it for over 140 years',
      clue1: 'Work began way back in 1882 — and Gaudí knew he would never live to see the final towers finished.',
      clue2: 'Even today, cranes still lift carved stones into place on its soaring spires.',
      fact: 'Construction on the Sagrada Família began in 1882 — taking longer than Egypt\'s Great Pyramid. Gaudí modeled its soaring interior columns after branching trees so stained-glass light feels like sunlight filtering through a forest.'
    },
    {
      id: 'art_cello', level: 'medium', theme: 'art', media: 'photo', img: 'img/cello.jpg', cap: 'Wooden orchestral cello shown front and side', chip: 'The double bass',
      q: 'This cello is much larger than a violin, so it plays deep notes — but one even bigger cousin in the string family plays the lowest notes of all. Which instrument is it?',
      opts: ['The double bass', 'The concert harp', 'The viola', 'The acoustic guitar'],
      answer: 'The double bass',
      clue1: 'In music physics, bigger instruments with longer, thicker strings vibrate more slowly and make lower pitches.',
      clue2: 'This giant instrument is so tall that musicians stand up or sit on a high stool to play it.',
      fact: 'The double bass stands over six feet tall and anchors both symphony orchestras and jazz bands with deep, booming notes. Longer strings vibrate more slowly, creating lower sounds.'
    },
    {
      id: 'art_marimba', level: 'medium', theme: 'art', media: 'photo', img: 'img/marimba.jpg', cap: 'Wooden-bar marimba with resonator tubes underneath', chip: 'Percussion',
      q: 'You play a marimba or xylophone by tapping tuned wooden bars with mallets. Which instrument family do they belong to?',
      opts: ['Percussion', 'Woodwinds', 'Brass', 'Strings'],
      answer: 'Percussion',
      clue1: 'Even though its bars are made of wood, instrument families are grouped by how you make them vibrate.',
      clue2: 'Any instrument you strike, shake, or scrape — from drums to triangles to xylophones — belongs to this family.',
      fact: 'The marimba is a pitched percussion instrument with roots in Africa and Central America. Hanging metal pipes under the rosewood bars amplify each note so it rings warmly.'
    },
    {
      id: 'art_origami', level: 'medium', theme: 'art', media: 'photo', img: 'img/origami.jpg', cap: 'Paper cranes folded using Japanese origami', chip: 'A special wish',
      q: 'The Japanese word "origami" comes from two words: "ori" (folding) and "kami" (paper). According to Japanese tradition, what happens if you fold 1,000 paper cranes?',
      opts: ['You are granted a special wish', 'You unlock a secret royal palace', 'It summons rain for the harvest', 'You earn the title of Grand Master'],
      answer: 'You are granted a special wish',
      clue1: 'Cranes are symbols of peace, hope, and long life in Japan, and strings of 1,000 are called "senbazuru".',
      clue2: 'People often fold them together for friends or family hoping for healing or a heartfelt wish.',
      fact: 'Traditional origami uses a single uncut square of paper. Even NASA engineers now borrow origami folding math to pack giant solar panels tightly inside rockets so they can unfold smoothly in space.'
    },
    {
      id: 'art_notes', level: 'medium', theme: 'art', media: 'svg', svg: 'music_staff', cap: 'The seven letter names of the Western musical alphabet', chip: 'The note A',
      q: 'In Western music, the musical alphabet uses seven letter names from A to G. What note comes immediately after G?',
      opts: ['The note A', 'The note H', 'The note M', 'The note Z', 'A silent beat'],
      answer: 'The note A',
      clue1: 'Look at a piano keyboard — the exact same pattern of white and black keys repeats over and over from left to right.',
      clue2: 'When you reach G, the cycle loops right back to the very first letter.',
      fact: 'Every time you step seven white piano keys up — from A to the next A — the sound wave vibrates exactly twice as fast. Musicians call that matching jump an octave.'
    },
    {
      id: 'art_colors', level: 'hard', theme: 'art', media: 'svg', svg: 'color_wheel', cap: 'Additive color mixing: red light plus green light makes bright yellow', chip: 'Bright yellow',
      q: 'Mixing red and green paint makes muddy brown. But when you shine red and green LIGHT beams onto the exact same spot on a wall (like pixels on a TV screen), what bright color appears?',
      opts: ['Yellow', 'Purple', 'Brown', 'Sky blue'],
      answer: 'Yellow',
      clue1: 'Mixing light works differently from paint: adding red and green light together stimulates both red and green color sensors in your eyes at once.',
      clue2: 'Your brain reads equal red plus green light as the bright color of a banana or sunshine.',
      fact: 'Paint absorbs light, whereas screens and stage spotlights ADD colored light together. Every digital screen builds millions of colors using just tiny red, green, and blue lights — and red plus green light makes vivid yellow.'
    },

    // ==================== 7. WORDS, LOGIC & ODD FACTS (10 — ALL CRISP CUSTOM SVG PUZZLES) ====================
    {
      id: 'wrd_palindrome', level: 'medium', theme: 'words', media: 'svg', svg: 'palindrome', cap: 'Words that read identically forward and backward',
      q: 'Words like "racecar", "level", and "kayak" spell the exact same thing forward and backward. What is the special name for a word like that?',
      opts: ['A palindrome', 'A synonym', 'An acronym', 'A metaphor', 'A tongue-twister'],
      answer: 'A palindrome',
      clue1: 'Its name comes from ancient Greek words meaning "running back again".',
      clue2: 'Numbers like 12321 and whole sentences like "Taco cat" can be one too — and the word starts with P.',
      fact: 'Palindromes work with words, dates, and even whole phrases like "Never odd or even" and "Was it a car or a cat I saw?".'
    },
    {
      id: 'wrd_roman', level: 'medium', theme: 'words', media: 'svg', svg: 'roman_num', cap: 'Roman numerals I (1), V (5), X (10), L (50)',
      q: 'In Roman numerals, I = 1, V = 5, X = 10, and L = 50. When a smaller numeral sits BEFORE a larger one, you subtract it. What number is XLII?',
      opts: ['42', '62', '52', '38', '44'],
      answer: '42',
      clue1: 'Break it into two chunks: XL (10 before 50) plus II (1 + 1).',
      clue2: '50 minus 10 equals 40, plus 2 more.',
      fact: 'Roman numerals are still used on clock faces, Super Bowl titles, book chapters, and movie sequels. Putting X before L subtracts 10 from 50 to make 40.'
    },
    {
      id: 'wrd_flamingos', level: 'medium', theme: 'words', media: 'svg', svg: 'flamingos', cap: 'A colorful group of pink flamingos standing in shallow water', chip: 'A flamboyance',
      q: 'English has wonderfully strange names for animal groups — a "pride" of lions, a "pod" of whales. What is a group of bright pink flamingos called?',
      opts: ['A flamboyance', 'A kaleidoscope', 'A spectacle', 'A procession', 'A constellation'],
      answer: 'A flamboyance',
      clue1: 'It comes from a word meaning showy, bold, and brightly colorful — just like bright pink feathers.',
      clue2: 'It starts with the exact same "flam-" sound as "flamingo".',
      fact: 'A group of flamingos is called a flamboyance. Even cooler, baby flamingos are actually born grey and white — they only turn pink from natural pigments in the tiny shrimp and algae they eat.'
    },
    {
      id: 'wrd_pangram', level: 'hard', theme: 'words', media: 'svg', svg: 'pangram', cap: 'A sentence containing all 26 letters of the alphabet', chip: 'A pangram',
      q: '"The quick brown fox jumps over the lazy dog" uses every single letter of the English alphabet from A to Z. What do word lovers call a sentence like this?',
      opts: ['A pangram', 'A haiku', 'A limerick', 'A riddle'],
      answer: 'A pangram',
      clue1: 'In Greek, "pan" means "all" (just like in panorama or Pangaea) and "gram" means "letter or writing".',
      clue2: 'Put "all" + "letters" together — starting with P.',
      fact: 'Font designers and keyboard testers love pangrams because one short sentence shows off every single letter A through Z. Another fun one is "Sphinx of black quartz, judge my vow."'
    },
    {
      id: 'wrd_fibonacci', level: 'medium', theme: 'words', media: 'svg', svg: 'fibonacci', cap: 'Famous number sequence found in sunflowers and pinecones', chip: '21 (Fibonacci)',
      q: 'In the famous Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, ...), each number is the sum of the two numbers right before it. What number comes right after 13?',
      opts: ['21', '18', '20', '26', '19'],
      answer: '21',
      clue1: 'Look at the last two numbers in the list: 8 and 13.',
      clue2: 'Add 8 + 13 carefully.',
      fact: 'Fibonacci numbers pop up all over nature — if you count the spirals of seeds on a sunflower head or the scales on a pinecone, the counts are almost always Fibonacci numbers like 13, 21, or 34.'
    },
    {
      id: 'wrd_dino', level: 'medium', theme: 'words', media: 'svg', svg: 'etymology_dino', cap: 'Greek word roots deinos + sauros', chip: 'Terrible lizard',
      q: 'In 1842, scientist Richard Owen invented the word "dinosaur" from two Greek words: "deinos" and "sauros". What does "dinosaur" literally translate to?',
      opts: ['Terrible lizard', 'Thunder lizard', 'Giant dragon', 'Ancient monster'],
      answer: 'Terrible lizard',
      clue1: '"Sauros" means "lizard" (you can spot it at the end of Tyrannosaurus and Stegosaurus).',
      clue2: '"Deinos" meant "fearfully great" or "terrible" in Ancient Greek.',
      fact: 'Even though "dinosaur" means "terrible lizard", dinosaurs were not actually lizards — their legs stood straight underneath their bodies rather than sprawling out to the sides, and birds are living dinosaurs today.'
    },
    {
      id: 'wrd_silent', level: 'medium', theme: 'words', media: 'svg', svg: 'silent_letters', cap: 'English words with silent opening letters', chip: 'Silent letters',
      q: 'Why do English words like "knight", "knee", and "know" start with a silent letter K that nobody pronounces today?',
      opts: ['People actually pronounced the K centuries ago', 'Early printers added K by mistake to use ink', 'A medieval king added K to all brave words', 'It was borrowed from silent letters in Spanish'],
      answer: 'People actually pronounced the K centuries ago',
      clue1: 'English spelling froze in place around the time printing presses became popular, while spoken pronunciation kept shifting.',
      clue2: 'In Old and Middle English, speakers really did say "k-nee" and "k-night" out loud.',
      fact: 'English spelling is like a fossil museum of older speech. Hundreds of years ago, people really pronounced the "k" in "knight" and the "g" in "gnat" — just as German speakers still pronounce the "k" in "Knie" (knee).'
    },
    {
      id: 'wrd_brunch', level: 'hard', theme: 'words', media: 'svg', svg: 'portmanteau', cap: 'Blending two words into one new word',
      q: 'Words like "brunch" (breakfast + lunch), "smog" (smoke + fog), and "spork" (spoon + fork) blend two words into one. What is this type of blended word called?',
      opts: ['A portmanteau', 'An antonym', 'A homophone', 'A prefix'],
      answer: 'A portmanteau',
      clue1: 'Lewis Carroll popularized this French word in "Through the Looking-Glass", comparing it to a suitcase with two halves packed into one.',
      clue2: 'Think of a fancy French suitcase word starting with "port-".',
      fact: 'In "Through the Looking-Glass", Humpty Dumpty explains that "slithy" packs "lithe" and "slimy" together like a two-sided portmanteau suitcase. Today we use portmanteaus all the time, like "podcast" and "motel".'
    },
    {
      id: 'wrd_chess', level: 'medium', theme: 'words', media: 'svg', svg: 'chess_grid', cap: 'Standard 8 by 8 chessboard grid',
      q: 'A standard chessboard has 8 rows and 8 columns of alternating light and dark squares. How many total squares are on a chessboard (counting individual 1x1 squares)?',
      opts: ['64 squares', '48 squares', '56 squares', '72 squares', '100 squares'],
      answer: '64 squares',
      clue1: 'Multiply the number of rows (8) by the number of squares in each row (8).',
      clue2: 'Half are light (32) and half are dark (32) — add 32 + 32.',
      fact: 'There are 64 single squares on a chessboard (8 x 8). And if you count all the bigger 2x2, 3x3, up to 8x8 squares hidden inside the grid too, there are actually 204 squares in total.'
    },
    {
      id: 'wrd_anagram', level: 'medium', theme: 'words', media: 'svg', svg: 'anagram', cap: 'Rearranging all the exact same letters to form a new word',
      q: 'If you rearrange all the letters in "LISTEN", you get "SILENT" — and "EARTH" rearranges into "HEART". What do word-puzzle fans call a pair like this?',
      opts: ['An anagram', 'A rhyme', 'A syllable', 'A compound word', 'A simile'],
      answer: 'An anagram',
      clue1: 'Every single letter gets reused exactly once, just shuffled into a brand-new order.',
      clue2: 'Its name ends in "-gram" (letter) and starts with "ana-".',
      fact: 'Anagrams shuffle the exact same letters into a brand-new word or phrase. Even "astronomer" rearranges neatly into "moon starer", and "dormitory" rearranges into "dirty room".'
    },

    // ==================== EASY LEVEL (35 — AGES 4-6, 5 PER THEME) ====================
    // --- Easy: Animals (5) ---
    {
      id: 'e_ani_giraffe', level: 'easy', theme: 'animals', media: 'photo', img: 'img/giraffe.jpg', cap: 'Tall giraffe on the African savanna', chip: 'Tall leaves',
      q: 'A giraffe is the tallest animal on land. What does its super-long neck help it reach for lunch?',
      opts: ['Leaves high in trees', 'Fish deep in rivers', 'Bugs under big rocks', 'Berries in deep snow'],
      answer: 'Leaves high in trees',
      clue1: 'Other animals like zebras eat grass near the ground, so giraffes look way up above them.',
      clue2: 'They stretch right up into the sunny green branches.',
      fact: 'A giraffe uses its long neck and purple tongue to nibble tasty leaves from the very tops of thorny acacia trees.'
    },
    {
      id: 'e_ani_elephant', level: 'easy', theme: 'animals', media: 'photo', img: 'img/elephant.jpg', cap: 'African elephant walking on a dirt trail', chip: 'Its trunk',
      q: 'An elephant drinks water, picks up fruit, and gives itself dust baths. Which long body part does it use like a hand?',
      opts: ['Its trunk', 'Its tail', 'Its tusk', 'Its ear'],
      answer: 'Its trunk',
      clue1: 'It hangs right down from the front of the elephant\'s face and can also smell and trumpet loudly.',
      clue2: 'It is actually a super-long nose joined with its upper lip.',
      fact: 'An elephant\'s trunk has over 40,000 tiny muscles — strong enough to lift a heavy log yet gentle enough to pick up a single peanut.'
    },
    {
      id: 'e_ani_octopus', level: 'easy', theme: 'animals', media: 'photo', img: 'img/octopus.jpg', cap: 'Common octopus resting on the sea floor', chip: '8 arms',
      q: 'This clever sea animal loves hiding in rocky caves and squeezing through tiny cracks. How many arms does an octopus have?',
      opts: ['Eight arms', 'Four arms', 'Six arms', 'Ten arms'],
      answer: 'Eight arms',
      clue1: 'It has the exact same number of arms as a spider has legs.',
      clue2: 'The starting sound "octo-" means the number eight.',
      fact: 'An octopus has eight flexible arms lined with hundreds of round suction cups that help it grab, climb, and even taste what it touches.'
    },
    {
      id: 'e_ani_polar', level: 'easy', theme: 'animals', media: 'photo', img: 'img/polar_bear.jpg', cap: 'Polar bear walking across Arctic snow', chip: 'Blend into snow',
      q: 'Polar bears live on the snowy, icy Arctic sea. How does their bright white fur help them out on the ice?',
      opts: ['It helps them hide', 'It helps them fly', 'It makes them glow', 'It keeps them cool'],
      answer: 'It helps them hide',
      clue1: 'Picture trying to spot a white snowball sitting on a wide blanket of white snow.',
      clue2: 'Matching the snow around them is called camouflage.',
      fact: 'A polar bear\'s fur looks white, but each hair is actually clear and hollow — and the skin underneath is black to soak up warmth from the Sun.'
    },
    {
      id: 'e_ani_owl', level: 'easy', theme: 'animals', media: 'photo', img: 'img/owl.jpg', cap: 'Barn owl perched quietly at night', darkFit: true, chip: 'Nocturnal',
      q: 'This barn owl sleeps while the sun is bright and wakes up after dark to go hunting. When do most owls stay awake?',
      opts: ['At night', 'At noon', 'In winter only', 'On rainy mornings'],
      answer: 'At night',
      clue1: 'Look at the dark sky behind this owl — it has huge eyes built for dim moonlight.',
      clue2: 'Animals that sleep all day and wake up under the stars are called nocturnal.',
      fact: 'Owls have soft, fringed feathers that let them swoop through the dark sky almost completely silently.'
    },

    // --- Easy: Earth & Nature (5) ---
    {
      id: 'e_nat_butterfly', level: 'easy', theme: 'nature', media: 'photo', img: 'img/butterfly.jpg', cap: 'Orange and black monarch butterfly on a flower', chip: 'A caterpillar',
      q: 'Before this bright orange monarch butterfly grew wings and learned to fly, what crawling baby did it start out as?',
      opts: ['A caterpillar', 'A tadpole', 'A puppy', 'A ladybug'],
      answer: 'A caterpillar',
      clue1: 'It starts out wiggly and hungry, munching on green milkweed leaves before wrapping into a cozy chrysalis.',
      clue2: 'Its name starts with "cat-" and it crawls on lots of tiny feet.',
      fact: 'A monarch caterpillar grows huge on leaves, tucks inside a green chrysalis for about two weeks, and comes out as a winged butterfly.'
    },
    {
      id: 'e_nat_frog', level: 'easy', theme: 'nature', media: 'photo', img: 'img/tree_frog.jpg', cap: 'Red-eyed tree frog resting on a green leaf', chip: 'A tadpole',
      q: 'Frogs hatch from tiny jelly-like eggs in ponds. What is a baby frog with a wiggly swimming tail called?',
      opts: ['A tadpole', 'A kitten', 'A duckling', 'A worm'],
      answer: 'A tadpole',
      clue1: 'Before it grows hopping legs, it swims underwater using its tail just like a tiny fish.',
      clue2: 'It starts with the sound "tad-".',
      fact: 'As a tadpole grows, it first sprouts back legs, then front legs, and slowly shrinks its tail until it is ready to hop onto land as a frog.'
    },
    {
      id: 'e_nat_rainbow', level: 'easy', theme: 'nature', media: 'photo', img: 'img/rainbow.jpg', cap: 'Bright rainbow arching across a valley sky', chip: 'Sun and rain',
      q: 'What two kinds of weather must happen at the very same time to paint a bright rainbow across the sky?',
      opts: ['Sun and rain', 'Wind and fog', 'Snow and ice', 'Clouds and frost'],
      answer: 'Sun and rain',
      clue1: 'You often spot one right as a storm clears while the sky is half wet and half bright.',
      clue2: 'Bright sunlight shines right through falling raindrops to split into colors.',
      fact: 'Every tiny falling raindrop bends sunlight like a miniature crystal, bouncing all the colors of the rainbow back toward your eyes.'
    },
    {
      id: 'e_nat_sunflower', level: 'easy', theme: 'nature', media: 'photo', img: 'img/sunflower.jpg', cap: 'Golden sunflower facing a bright blue sky', chip: 'Sunflower',
      q: 'This tall yellow flower turns its young face to follow the bright Sun across the sky all day. What is it called?',
      opts: ['A sunflower', 'A rosebud', 'A daisy', 'A tulip'],
      answer: 'A sunflower',
      clue1: 'Its round head of bright golden petals looks just like the glowing star in our daytime sky.',
      clue2: 'Its name is simply "sun" plus "flower".',
      fact: 'What looks like one giant sunflower is actually thousands of tiny flowers packed tightly in the center, and each one can grow into a seed.'
    },
    {
      id: 'e_nat_honeybee', level: 'easy', theme: 'nature', media: 'photo', img: 'img/honeybee.jpg', cap: 'Honeybee gathering golden nectar on a flower', chip: 'Sweet honey',
      q: 'Busy honeybees sip sweet juice called nectar from blooming flowers and carry it home to their hive. What yummy food do they make from it?',
      opts: ['Honey', 'Butter', 'Peanut butter', 'Maple syrup'],
      answer: 'Honey',
      clue1: 'Bears in storybooks love licking this sticky golden treat from wax combs.',
      clue2: 'The first part of the bee\'s own name gives it away.',
      fact: 'Bees flap their tiny wings fast inside the hive to dry out the nectar, turning it into thick golden honey that never spoils.'
    },

    // --- Easy: Space & Science (5) ---
    {
      id: 'e_sci_saturn', level: 'easy', theme: 'science', media: 'photo', img: 'img/saturn.jpg', cap: 'Ringed planet Saturn floating in space', darkFit: true, chip: 'Saturn',
      q: 'Look at this famous giant planet floating in space with huge shiny rings all around its middle. Which planet is it?',
      opts: ['Saturn', 'Earth', 'Mars', 'Mercury'],
      answer: 'Saturn',
      clue1: 'It is the second-biggest planet in our solar system and wears the brightest set of icy rings.',
      clue2: 'Its name starts with the letter S — just like the day Saturday.',
      fact: 'Saturn is made mostly of swirling gas, and its wide rings are built from billions of sparkling pieces of ice and rock.'
    },
    {
      id: 'e_sci_moon', level: 'easy', theme: 'science', media: 'photo', img: 'img/full_moon.jpg', cap: 'Full Moon showing round dark plains and craters', darkFit: true, chip: 'The Moon',
      q: 'You can spot this glowing round ball covered in dusty gray craters shining in our night sky. What travels in a circle around Earth?',
      opts: ['The Moon', 'The Sun', 'A comet', 'A star'],
      answer: 'The Moon',
      clue1: 'Sometimes it looks like a full bright circle, and other nights it looks like a thin curved banana.',
      clue2: 'Astronauts flew rockets all the way there to leave footprints in its gray dust.',
      fact: 'The Moon does not make its own light — it shines bright in our night sky by reflecting sunlight like a giant dusty mirror.'
    },
    {
      id: 'e_sci_water', level: 'easy', theme: 'science', media: 'svg', svg: 'water_cycle', cap: 'Water droplets forming a cloud and falling as rain', chip: 'Rain and snow',
      q: 'Clouds high up in the sky are made of billions of tiny drops of water. What happens when those drops get too heavy to float?',
      opts: ['They fall as rain', 'They turn to leaves', 'They bounce to Mars', 'They glow bright red'],
      answer: 'They fall as rain',
      clue1: 'That is when you put on boots and open an umbrella outside.',
      clue2: 'On very cold winter days, the falling drops freeze into soft snowflakes instead.',
      fact: 'The rain that falls on your yard today has been circling around Earth\'s oceans, clouds, and rivers since the days of the dinosaurs.'
    },
    {
      id: 'e_sci_legs', level: 'easy', theme: 'science', media: 'svg', svg: 'count_legs', cap: 'Insect diagram showing three legs on each side', chip: 'Six legs',
      q: 'Ants, ladybugs, bees, and butterflies are all insects. How many legs does every grown-up insect have?',
      opts: ['Six legs', 'Two legs', 'Four legs', 'Eight legs'],
      answer: 'Six legs',
      clue1: 'Count three legs on the left side and three matching legs on the right side.',
      clue2: 'Add three plus three together.',
      fact: 'Every true insect has six legs and three body parts. Spiders have eight legs, so scientists put them in a different group called arachnids.'
    },
    {
      id: 'e_sci_penguin', level: 'easy', theme: 'science', media: 'photo', img: 'img/penguin.jpg', cap: 'Emperor penguins standing on snowy sea ice', chip: 'Swimming fast',
      q: 'Penguins are birds with feathers and wings, yet they cannot fly up into the sky. What do they use their stiff flipper wings for instead?',
      opts: ['Swimming in water', 'Climbing tall trees', 'Digging deep holes', 'Building mud nests'],
      answer: 'Swimming in water',
      clue1: 'They dive right off the icy edge into the freezing ocean to chase fish.',
      clue2: 'Under the waves, their flippers work just like paddles on a boat.',
      fact: 'Penguins look like they are flying underwater — they flap their flat flippers to zoom quickly past seals and catch slippery fish.'
    },

    // --- Easy: World Maps (5) ---
    {
      id: 'e_geo_earth', level: 'easy', theme: 'geo', media: 'map', map: { lat: 10, lon: -35, zoom: 1.2, pin: [15, -35], label: 'Earth\'s Blue Oceans' }, chip: 'Salty ocean water',
      q: 'Look at this map of our planet Earth. Most of Earth is colored bright blue. What covers most of our planet?',
      opts: ['Ocean water', 'Green forests', 'Yellow sand', 'Snowy grass'],
      answer: 'Ocean water',
      clue1: 'Whales, dolphins, sharks, and sea turtles all swim inside these huge blue spaces.',
      clue2: 'More than two-thirds of Earth is covered by salty seas and oceans.',
      fact: 'About 71% of Earth\'s surface is covered by water — which is why astronauts looking down from space call Earth the Blue Marble.'
    },
    {
      id: 'e_geo_antarctica', level: 'easy', theme: 'geo', media: 'map', map: { lat: -68, lon: 10, zoom: 1.5, pin: [-76, 10], label: 'Antarctica' }, chip: 'Freezing ice',
      q: 'This pin sits at the very bottom of the world in Antarctica, where penguins live. What is the weather like there all year round?',
      opts: ['Freezing and icy', 'Hot and sandy', 'Warm and leafy', 'Sunny and tropical'],
      answer: 'Freezing and icy',
      clue1: 'Notice how Antarctica is painted bright snowy white on the map.',
      clue2: 'It is the coldest, windiest, and iciest place on all of Earth.',
      fact: 'Antarctica sits around the South Pole and is buried under a giant blanket of ice so thick it holds most of the world\'s fresh water.'
    },
    {
      id: 'e_geo_eiffel', level: 'easy', theme: 'geo', media: 'photo', img: 'img/eiffel_tower.jpg', cap: 'The Eiffel Tower rising above Paris, France', chip: 'France (Paris)',
      q: 'This super-tall pointy iron tower is the Eiffel Tower. It sparkles with thousands of lights at night in which country?',
      opts: ['France', 'Brazil', 'Canada', 'Japan'],
      answer: 'France',
      clue1: 'It stands in a famous city called Paris, where people say "bonjour" for hello.',
      clue2: 'That country is in Europe and starts with the letter F.',
      fact: 'Built in 1889, the Eiffel Tower in Paris is made of over 18,000 iron pieces and actually grows a few inches taller on hot summer days when the metal warms up.'
    },
    {
      id: 'e_geo_compass', level: 'easy', theme: 'geo', media: 'svg', svg: 'compass_rose', cap: 'Compass rose showing North, East, South, and West', chip: 'West',
      q: 'Explorers use a compass to find their way. On this compass, N is North, E is East, and S is South. What direction belongs at the question mark?',
      opts: ['West', 'Up', 'Left', 'Down'],
      answer: 'West',
      clue1: 'The four compass directions are North, East, South, and one word starting with W.',
      clue2: 'It is the opposite side of East — where the Sun goes down at bedtime.',
      fact: 'Many kids remember the four directions going clockwise around a compass with the silly sentence: "Never Eat Soggy Waffles."'
    },
    {
      id: 'e_geo_liberty', level: 'easy', theme: 'geo', media: 'photo', img: 'img/statue_liberty.jpg', cap: 'The Statue of Liberty in New York Harbor', chip: 'New York City',
      q: 'This giant green lady holds a glowing torch high up in the air near the ocean. Which famous American city does she welcome visitors to?',
      opts: ['New York City', 'Chicago', 'Miami', 'Seattle'],
      answer: 'New York City',
      clue1: 'She stands on a little island right in a busy harbor filled with bright ferry boats sailing to Manhattan.',
      clue2: 'Her state is New York, and the city has the same name.',
      fact: 'France gave the Statue of Liberty to the United States as a friendship gift in 1886. She started out shiny copper-brown like a penny before ocean air turned her green.'
    },

    // --- Easy: History & Inventions (5) ---
    {
      id: 'e_his_trex', level: 'easy', theme: 'history', media: 'photo', img: 'img/trex.jpg', cap: 'Giant skeleton of Tyrannosaurus rex', chip: 'Dinosaurs',
      q: 'Long before there were cars, houses, or people, huge reptiles like this T. rex stomped across Earth. What were they called?',
      opts: ['Dinosaurs', 'Elephants', 'Kangaroos', 'Crocodiles'],
      answer: 'Dinosaurs',
      clue1: 'Some had long necks to nibble treetops, some had horns, and T. rex had giant chomping jaws.',
      clue2: 'Scientists dig up their stone-hard fossil bones in the ground today.',
      fact: 'Dinosaurs lived on Earth for over 160 million years. T. rex had teeth as long as bananas and tiny two-fingered arms.'
    },
    {
      id: 'e_his_apollo', level: 'easy', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Astronaut wearing a bulky spacesuit on the Moon', darkFit: true, chip: 'To breathe air',
      q: 'This astronaut is walking on the Moon wearing a thick white spacesuit and shiny helmet. Why does an astronaut need to wear a spacesuit in space?',
      opts: ['To bring air along', 'To swim in puddles', 'To hide from birds', 'To look very tall'],
      answer: 'To bring air along',
      clue1: 'Unlike Earth, the Moon has no breeze, no clouds, and no sky full of air to breathe.',
      clue2: 'The big backpack carries fresh oxygen so the astronaut can breathe safely.',
      fact: 'A spacesuit works like a tiny personal spaceship — it gives astronauts air to breathe, water to drink, and keeps them safe from freezing cold and blazing heat.'
    },
    {
      id: 'e_his_pyramids', level: 'easy', theme: 'history', media: 'photo', img: 'img/pyramids.jpg', cap: 'Giant stone Great Pyramid of Giza in Egypt', chip: 'A pyramid',
      q: 'Long ago in sunny Egypt, builders stacked millions of giant heavy stones into this huge pointed mountain. What is this shape called?',
      opts: ['A pyramid', 'A circle', 'A pancake', 'A bridge'],
      answer: 'A pyramid',
      clue1: 'It has a flat square bottom and four triangle sides that meet at a sharp pointy top.',
      clue2: 'Its name starts with "pyra-" and it is one of the oldest buildings in the world.',
      fact: 'The Great Pyramid in Egypt was built over 4,500 years ago as a grand stone resting place for an ancient king called a pharaoh.'
    },
    {
      id: 'e_his_wright', level: 'easy', theme: 'history', media: 'photo', img: 'img/wright_flyer.jpg', cap: 'The Wright brothers first airplane flying in 1903', chip: 'First airplane',
      q: 'Over 100 years ago, two clever brothers built this wooden machine with fabric wings and took off from a sandy beach. What did they invent?',
      opts: ['The first airplane', 'The first sailboat', 'The first bicycle', 'The first subway'],
      answer: 'The first airplane',
      clue1: 'Look at the two long flat wings gliding right up off the ground with a pilot lying flat inside.',
      clue2: 'Today much bigger ones carry people across whole oceans through the clouds.',
      fact: 'Orville and Wilbur Wright flew their first powered airplane in 1903. The very first hop stayed in the air for just 12 seconds.'
    },
    {
      id: 'e_his_wall', level: 'easy', theme: 'history', media: 'photo', img: 'img/great_wall.jpg', cap: 'The Great Wall winding across green mountains in China', chip: 'Great Wall of China',
      q: 'This giant stone wall winds like a long dragon across misty mountain tops for thousands of miles. Which country built it long ago?',
      opts: ['China', 'Italy', 'Mexico', 'Egypt'],
      answer: 'China',
      clue1: 'It is in Asia and is also the home of giant pandas and bamboo forests.',
      clue2: 'Its famous name is the Great Wall of China.',
      fact: 'Built over hundreds of years to guard ancient towns and roads, the Great Wall of China stretches thousands of miles up and down steep hills.'
    },

    // --- Easy: Art & Music (5) ---
    {
      id: 'e_art_paint', level: 'easy', theme: 'art', media: 'svg', svg: 'paint_easy', cap: 'Mixing red and yellow paint makes orange', chip: 'Orange paint',
      q: 'When you swirl bright red paint and bright yellow paint together in a cup, what brand-new color do you get?',
      opts: ['Orange', 'Purple', 'Green', 'Brown'],
      answer: 'Orange',
      clue1: 'Think of the bright color of a pumpkin, a carrot, or a traffic cone.',
      clue2: 'It is also the name of a sweet juicy round fruit.',
      fact: 'Red, yellow, and blue are magic painter colors — mix red and yellow for orange, blue and yellow for green, and red and blue for purple.'
    },
    {
      id: 'e_art_origami', level: 'easy', theme: 'art', media: 'photo', img: 'img/origami.jpg', cap: 'Two folded paper cranes', chip: 'Paper',
      q: 'Origami is a fun Japanese art where you fold one flat square into cute birds, frogs, or boats without using glue. What is it folded from?',
      opts: ['Paper', 'Clay', 'Wood', 'Glass'],
      answer: 'Paper',
      clue1: 'It is thin, smooth, and easy to crease sharply with your fingers.',
      clue2: 'You draw on sheets of it with crayons and markers.',
      fact: 'In Japanese, "ori" means folding and "kami" means paper — so origami literally means folding paper.'
    },
    {
      id: 'e_art_marimba', level: 'easy', theme: 'art', media: 'photo', img: 'img/marimba.jpg', cap: 'Wooden marimba played with soft mallets', chip: 'Tapping the bars',
      q: 'Look at this musical instrument with rows of smooth wooden bars from big to small. How do you make music come out of it?',
      opts: ['Tap it with mallets', 'Blow air inside it', 'Shake it upside down', 'Press brass pedals'],
      answer: 'Tap it with mallets',
      clue1: 'It plays just like a giant toy xylophone — shorter bars make high sounds and longer bars make low sounds.',
      clue2: 'Musicians hold little sticks with soft round balls on the ends.',
      fact: 'A marimba is a big wooden xylophone. When you tap a wooden bar, the metal tube hanging underneath helps the note ring out loud and warm.'
    },
    {
      id: 'e_art_starry', level: 'easy', theme: 'art', media: 'photo', img: 'img/starry_night.jpg', cap: 'The Starry Night painting showing a swirling night sky', chip: 'Nighttime',
      q: 'Artist Vincent van Gogh painted this famous picture filled with bright yellow swirls and a glowing crescent moon. What time of day does it show?',
      opts: ['Nighttime', 'Morning', 'Lunchtime', 'Afternoon'],
      answer: 'Nighttime',
      clue1: 'Look at the deep dark blue sky and the glowing yellow stars shining over the sleepy town.',
      clue2: 'Its famous title is "The Starry Night".',
      fact: 'Vincent van Gogh loved painting thick swirls of bright blue and yellow so the wind in the sky almost looks like it is moving.'
    },
    {
      id: 'e_art_cello', level: 'easy', theme: 'art', media: 'photo', img: 'img/cello.jpg', cap: 'Wooden orchestral cello showing its curved shape', chip: 'Strings',
      q: 'Look closely at this tall shiny wooden cello. Musicians pull a bow across its thin tight lines to make warm notes. What family is it in?',
      opts: ['Strings', 'Drums', 'Horns', 'Bells'],
      answer: 'Strings',
      clue1: 'You can also pluck them gently with your fingers, just like a guitar or a harp.',
      clue2: 'Violins, guitars, and cellos all belong to the string family.',
      fact: 'A cello is so big that musicians sit in a chair and rest it upright between their knees while playing its four long strings.'
    },

    // --- Easy: Words & Logic (5) ---
    {
      id: 'e_wrd_shapes', level: 'easy', theme: 'words', media: 'svg', svg: 'shapes_easy', cap: 'Triangle (3 sides), square (4 sides), and hexagon (6 sides)', chip: 'A hexagon',
      q: 'A triangle has 3 sides and a square has 4 sides. What is the special name for a six-sided shape like a bee\'s honeycomb cell?',
      opts: ['A hexagon', 'A circle', 'A triangle', 'A rectangle'],
      answer: 'A hexagon',
      clue1: 'It has six straight edges and six corners all the way around.',
      clue2: 'Both "six" and this shape\'s name have the letter X inside them.',
      fact: 'Honeybees build their wax honeycombs out of hexagons because six-sided shapes fit together snugly with zero wasted gaps.'
    },
    {
      id: 'e_wrd_rhyme', level: 'easy', theme: 'words', media: 'svg', svg: 'rhyme_easy', cap: 'Rhyming words star, car, and jar', chip: 'Jar',
      q: 'Listen to the ending sound of these two words: "star" and "car". Which word below rhymes with both of them?',
      opts: ['Jar', 'Dog', 'Hat', 'Moon'],
      answer: 'Jar',
      clue1: 'Say "star, car" out loud and listen for the "-ar" sound at the end.',
      clue2: 'It is a round glass container that holds jam or peanut butter.',
      fact: 'Rhyming words share the exact same ending sound — like star, car, jar, and far — which makes poems and songs fun to remember.'
    },
    {
      id: 'e_wrd_clock', level: 'easy', theme: 'words', media: 'svg', svg: 'clock_easy', cap: 'Clock showing three o-clock', chip: 'Three o-clock',
      q: 'Look at this friendly clock. The short red hour hand points right at the 3, and the tall blue minute hand points straight up to 12. What time is it?',
      opts: ['Three o\'clock', 'Six o\'clock', 'Nine o\'clock', 'Twelve o\'clock'],
      answer: 'Three o\'clock',
      clue1: 'Whenever the tall minute hand points straight up to 12, it is an exact "o\'clock" hour.',
      clue2: 'Look at the number the short red hand is pointing right toward.',
      fact: 'The short hand always tells the hour, and the long hand tells the minutes. It takes the short hand 12 hours to walk all the way around the clock once.'
    },
    {
      id: 'e_wrd_opp', level: 'easy', theme: 'words', media: 'photo', img: 'img/tortoise.jpg', cap: 'Giant tortoise strolling slowly across the ground', chip: 'Fast',
      q: 'A giant tortoise walks very, very slowly. What word means the exact OPPOSITE of "slow"?',
      opts: ['Fast', 'Tall', 'Soft', 'Blue'],
      answer: 'Fast',
      clue1: 'Think of a word that describes a zooming race car or a sprinting cheetah.',
      clue2: 'It starts with the letter F and means moving very quickly.',
      fact: 'Giant tortoises take their time and can live for well over 100 years — some live longer than any other land animal with a backbone.'
    },
    {
      id: 'e_wrd_cheetah', level: 'easy', theme: 'words', media: 'photo', img: 'img/cheetah.jpg', cap: 'Spotted cheetah scanning the savanna', chip: 'Spots',
      q: 'Tigers wear long stripes, while this speedy cheetah wears lots of little round dark dots on its golden fur. What are those round dots called?',
      opts: ['Spots', 'Stripes', 'Swirls', 'Squares'],
      answer: 'Spots',
      clue1: 'Ladybugs and Dalmatian puppies are covered in these too.',
      clue2: 'The word starts with "sp-" and rhymes with "dots".',
      fact: 'Every single cheetah has its own one-of-a-kind pattern of around 2,000 dark round spots — no two cheetahs match, just like human fingerprints.'
    },

    // ==================== HARD LEVEL ADDITIONS (15 NEW + 20 PROMOTED = 35, 5 PER THEME) ====================
    {
      id: 'h_ani_jellyfish', level: 'hard', theme: 'animals', media: 'photo', img: 'img/jellyfish.jpg', cap: 'Translucent jellyfish drifting in ocean water', chip: 'No brain or heart',
      q: 'Jellyfish have drifted through Earth\'s oceans for over 500 million years — longer than dinosaurs. Which set of organs do jellyfish completely lack?',
      opts: ['Brain, heart, and bones', 'Skin, mouth, and tentacles', 'Nerves, stomach, and bell', 'Cells, water, and muscles'],
      answer: 'Brain, heart, and bones',
      clue1: 'Instead of a central control center inside a skull, they rely on a loose net of nerves spread through their soft body.',
      clue2: 'Their bell is roughly 95% water, so oxygen diffuses straight through their thin skin without blood pumping.',
      fact: 'Jellyfish have no brain, no heart, no blood, and no bones. A simple nerve net lets them sense light, touch, and drifting currents.'
    },
    {
      id: 'h_ani_giraffe', level: 'hard', theme: 'animals', media: 'photo', img: 'img/giraffe.jpg', cap: 'Giraffe with its towering neck on the savanna', chip: 'Seven neck bones',
      q: 'A giraffe\'s neck can measure over six feet long. How many neck bones (vertebrae) does a giraffe have compared to a human?',
      opts: ['The exact same: seven', 'About four times as many', 'Around fifty small bones', 'One single flexible bone'],
      answer: 'The exact same: seven',
      clue1: 'Almost every mammal on Earth — from tiny mice to whales — shares the exact same blueprint for neck bone count.',
      clue2: 'Instead of adding extra bones, each giraffe neck vertebra simply grows over 10 inches tall.',
      fact: 'Both humans and giraffes have exactly seven neck vertebrae. Each bone in a giraffe\'s neck is simply stretched to roughly the length of a dinner plate.'
    },
    {
      id: 'h_nat_lightning', level: 'hard', theme: 'nature', media: 'photo', img: 'img/lightning.jpg', cap: 'Bright lightning bolts flashing across a storm sky', chip: 'Five times hotter',
      q: 'A bolt of lightning heats the narrow channel of air around it to around 50,000 degrees Fahrenheit. How does that compare to the surface of the Sun?',
      opts: ['Roughly five times hotter', 'About half as hot', 'Nearly the exact same', 'Ten times cooler'],
      answer: 'Roughly five times hotter',
      clue1: 'The glowing visible surface of the Sun sits around 10,000 degrees Fahrenheit — much cooler than the Sun\'s core.',
      clue2: 'Divide 50,000 degrees by 10,000 degrees to compare them.',
      fact: 'A lightning bolt briefly spikes to about five times the temperature of the Sun\'s surface. That sudden explosive heating causes the air to expand faster than sound, creating thunder.'
    },
    {
      id: 'h_nat_monarch', level: 'hard', theme: 'nature', media: 'photo', img: 'img/butterfly.jpg', cap: 'Monarch butterfly resting on wildflowers', chip: 'Central Mexico',
      q: 'Every autumn, millions of eastern North American monarch butterflies migrate up to 3,000 miles south to spend winter in cool mountain fir forests in which country?',
      opts: ['Mexico', 'Brazil', 'Argentina', 'Colombia', 'Peru'],
      answer: 'Mexico',
      clue1: 'Even though none of the migrating butterflies have ever made the trip before, they cluster on the same oyamel fir trees every year.',
      clue2: 'They fly across Texas and keep heading south into the highlands west of Mexico City.',
      fact: 'Eastern monarchs fly up to 3,000 miles to central Mexico each fall — guided by the Sun\'s position and an internal magnetic compass — taking three to four generations to make the round trip back north.'
    },
    {
      id: 'h_sci_tardigrade', level: 'hard', theme: 'science', media: 'photo', img: 'img/tardigrade.jpg', cap: 'Microscopic tardigrade imaged by an electron microscope', chip: 'Tardigrade survival',
      q: 'Seen under an electron microscope, this microscopic "water bear" (tardigrade) can survive boiling heat, deep freezing, and even the vacuum of outer space. How?',
      opts: ['Curled into a dry dormant state', 'Protected by a thick iron shell', 'Powered by glowing solar panels', 'Hidden inside a frozen ice bubble'],
      answer: 'Curled into a dry dormant state',
      clue1: 'When its mossy puddle dries up, it squeezes out nearly all the water from its body and slows its metabolism almost to zero.',
      clue2: 'Scientists call this dried-out, paused survival ball a "tun".',
      fact: 'Tardigrades tuck in their eight stubby legs, dry out almost completely, and enter a paused state called cryptobiosis. Add a drop of water years later and they wake right back up.'
    },
    {
      id: 'h_sci_liberty', level: 'hard', theme: 'science', media: 'photo', img: 'img/statue_liberty.jpg', cap: 'Green oxidized copper surface of the Statue of Liberty', chip: 'Copper patina',
      q: 'When the Statue of Liberty arrived in New York in 1886, she was shiny reddish-brown like a new penny. Why is she pale green today?',
      opts: ['Air and rain oxidized her copper', 'Builders repainted her in 1906', 'Green ocean moss grew on her skin', 'Saltwater bleached her brass plates'],
      answer: 'Air and rain oxidized her copper',
      clue1: 'Just like iron forms orange rust in damp air, copper reacts slowly with oxygen, water, and carbon dioxide.',
      clue2: 'That thin greenish layer — called a patina — actually shields the copper underneath from wearing away.',
      fact: 'The Statue of Liberty\'s outer skin is thin sheets of copper. Over about 20 years, weathering formed a protective green mineral coating called patina that prevents further corrosion.'
    },
    {
      id: 'h_geo_madagascar', level: 'hard', theme: 'geo', media: 'map', map: { lat: -19, lon: 45, zoom: 2.8, pin: [-18.9, 46.8], label: 'Madagascar' }, chip: 'Madagascar',
      q: 'This huge island off the southeastern coast of Africa is the ONLY place on Earth where wild lemurs live. What is its name?',
      opts: ['Madagascar', 'Sri Lanka', 'Tasmania', 'Borneo', 'Cuba'],
      answer: 'Madagascar',
      clue1: 'It split away from Africa and India tens of millions of years ago, so most of its wildlife evolved nowhere else.',
      clue2: 'It is the world\'s fourth-largest island — sitting in the Indian Ocean across from Mozambique.',
      fact: 'Because Madagascar has been isolated for roughly 88 million years, about 90% of its native wildlife — including over 100 species of lemurs — is found nowhere else on Earth.'
    },
    {
      id: 'h_geo_suez', level: 'hard', theme: 'geo', media: 'map', map: { lat: 29.8, lon: 32.5, zoom: 3.9, pin: [30.45, 32.35], label: 'Suez Canal, Egypt' }, chip: 'The Suez Canal',
      q: 'This artificial waterway in Egypt lets ships sail straight between the Mediterranean Sea and the Red Sea without circling all of Africa. What is it called?',
      opts: ['The Suez Canal', 'The Panama Canal', 'The Strait of Hormuz', 'The Grand Canal'],
      answer: 'The Suez Canal',
      clue1: 'Unlike the Panama Canal, both seas sit at nearly the same height, so ships glide straight through without locks.',
      clue2: 'Opened in 1869, it separates mainland Egypt from the Sinai Peninsula and starts with S.',
      fact: 'Roughly 12% of global seaborne trade passes through the 120-mile Suez Canal each year, shaving thousands of miles off voyages between Europe and Asia.'
    },
    {
      id: 'h_his_stonehenge', level: 'hard', theme: 'history', media: 'photo', img: 'img/stonehenge.jpg', cap: 'Prehistoric stone ring of Stonehenge in England', chip: 'Summer solstice',
      q: 'Built in southern England over 4,000 years ago, the giant stones of Stonehenge are carefully lined up with what yearly sky event?',
      opts: ['Sunrise on the summer solstice', 'A total eclipse of planet Mars', 'The annual appearance of snow', 'The full moon of every October'],
      answer: 'Sunrise on the summer solstice',
      clue1: 'Stand inside the stone circle on the longest day of the year in June and look straight down the main entrance avenue.',
      clue2: 'The Heel Stone lines up directly with the rising Sun on June 21 — the solstice.',
      fact: 'Some of Stonehenge\'s towering sarsen stones weigh over 25 tons, and its smaller bluestones were hauled over 140 miles from Wales. Its axis tracks the midsummer sunrise and midwinter sunset.'
    },
    {
      id: 'h_his_taj', level: 'hard', theme: 'history', media: 'photo', img: 'img/taj_mahal.jpg', cap: 'White marble Taj Mahal and reflecting pool in Agra, India', chip: 'Mughal marble tomb',
      q: 'Completed in Agra, India in the mid-1600s out of gleaming white marble, why did Mughal Emperor Shah Jahan build the Taj Mahal?',
      opts: ['As a tomb for his beloved wife', 'As a giant fort guarding a river', 'As an observatory for tracking stars', 'As a university for royal scholars'],
      answer: 'As a tomb for his beloved wife',
      clue1: 'Although it looks like a glowing palace, it was built to honor Empress Mumtaz Mahal after she died in 1631.',
      clue2: 'A grand monument built as a resting place is called a mausoleum or tomb.',
      fact: 'Over 20,000 artisans spent roughly two decades crafting the Taj Mahal from white Makrana marble inlaid with semiprecious stones like jade, jasper, and lapis lazuli.'
    },
    {
      id: 'h_art_angkor', level: 'hard', theme: 'art', media: 'photo', img: 'img/angkor_wat.jpg', cap: 'Lotus-shaped stone towers of Angkor Wat in Cambodia', chip: 'Cambodia',
      q: 'Covering over 400 acres, Angkor Wat is the largest religious monument on Earth — and even appears on its country\'s national flag. Which country is it in?',
      opts: ['Cambodia', 'Thailand', 'Vietnam', 'Indonesia', 'Nepal'],
      answer: 'Cambodia',
      clue1: 'Built in the 1100s by the Khmer Empire, its five central towers are shaped like unopened lotus buds.',
      clue2: 'It sits in Southeast Asia between Thailand and Vietnam, and its country name starts with C.',
      fact: 'Originally built in the early 1100s as a Hindu temple and later transformed into a Buddhist temple, Angkor Wat is surrounded by a wide rectangular moat symbolizing the cosmic ocean.'
    },
    {
      id: 'h_art_eiffel', level: 'hard', theme: 'art', media: 'photo', img: 'img/eiffel_tower.jpg', cap: 'Wrought-iron latticework of the Eiffel Tower in Paris', chip: 'About 6 inches taller',
      q: 'Because the Eiffel Tower is built of wrought iron, what surprisingly happens to its height on hot summer days compared to freezing winter days?',
      opts: ['It grows about 6 inches taller', 'It shrinks about 6 inches shorter', 'It leans strictly to the east', 'It stays exact to the millimeter'],
      answer: 'It grows about 6 inches taller',
      clue1: 'Think about what happens to metal atoms when heat gives them more energy to jiggle — the same reason bridges have expansion joints.',
      clue2: 'Warming metal expands slightly across all 1,000 feet of iron latticework.',
      fact: 'Thermal expansion makes the Eiffel Tower roughly 6 inches (15 cm) taller in summer heat than in winter cold. The sunny side also expands slightly more, tilting the tip away from the Sun.'
    },
    {
      id: 'h_wrd_prime', level: 'hard', theme: 'words', media: 'svg', svg: 'prime_seq', cap: 'Sequence of prime numbers: 2, 3, 5, 7, 11, 13, 17', chip: '17 (prime)',
      q: 'A prime number can only be divided evenly by 1 and itself. In the sequence 2, 3, 5, 7, 11, 13, what is the very next prime number?',
      opts: ['17', '15', '16', '19', '14'],
      answer: '17',
      clue1: 'Check each number right after 13: can 14, 15, or 16 be split into smaller equal groups?',
      clue2: '15 equals 3 times 5, so skip 15 and 16 to test the next odd number.',
      fact: '17 is the seventh prime number. Two is the only even prime number in all of mathematics because every larger even number divides evenly by two.'
    },
    {
      id: 'h_wrd_morse', level: 'hard', theme: 'words', media: 'svg', svg: 'morse_sos', cap: 'International Morse code distress signal SOS', chip: 'SOS distress signal',
      q: 'In Morse code, three short dots, three long dashes, and three short dots make the famous international emergency signal. What three letters does it spell?',
      opts: ['S-O-S', 'H-E-L', 'A-I-D', 'E-N-D'],
      answer: 'S-O-S',
      clue1: 'Ships at sea can tap it by radio, flash it with a lantern, or whistle it because the pattern is impossible to mistake.',
      clue2: 'People later made up "Save Our Ship" to remember it, even though the letters were picked simply for their easy rhythm.',
      fact: 'Adopted worldwide in 1906, SOS does not actually stand for any words — it was chosen because three dots, three dashes, three dots is quick to send and unmistakable in static.'
    },
    {
      id: 'h_wrd_compass', level: 'hard', theme: 'words', media: 'svg', svg: 'compass_rose', cap: 'Compass rose and global map grid', chip: 'Latitude lines',
      q: 'On a globe, flat lines run side-to-side parallel to the Equator to measure how far north or south a place is. What are those lines called?',
      opts: ['Latitude lines', 'Longitude lines', 'Tropic meridians', 'Compass vectors'],
      answer: 'Latitude lines',
      clue1: 'Long vertical lines stretching from pole to pole are called longitude — remember "long" for tall lines.',
      clue2: 'Many people remember these horizontal rungs with the rhyme: "___ is flatitude" or steps of a ladder.',
      fact: 'The Equator is 0 degrees latitude, and the North and South Poles sit at 90 degrees north and south. Combined with longitude, any spot on Earth gets an exact address.'
    },

    // ==================== EXTRA HARD LEVEL (30 — AGES 11+) ====================
    {
      id: 'x_ani_polar', level: 'extra', theme: 'animals', media: 'photo', img: 'img/polar_bear.jpg', cap: 'Polar bear with hollow translucent fur over black skin', chip: 'Black skin',
      q: 'A polar bear looks snow-white from afar, yet its fur is actually clear and hollow. What color is the polar bear\'s skin underneath?',
      opts: ['Jet black', 'Pale pink', 'Snow white', 'Soft gray', 'Dark blue'],
      answer: 'Jet black',
      clue1: 'Think about what color T-shirt feels warmest when you stand outside in bright sunlight.',
      clue2: 'The dark skin absorbs solar heat efficiently while thick blubber traps it inside.',
      fact: 'Polar bears have jet-black skin (just like their noses and paw pads) hidden under colorless, hollow guard hairs that scatter visible light to appear white.'
    },
    {
      id: 'x_ani_tortoise', level: 'extra', theme: 'animals', media: 'photo', img: 'img/tortoise.jpg', cap: 'Galapagos giant tortoise', chip: 'Shell shape',
      q: 'When Charles Darwin visited the Galápagos Islands in 1835, he learned locals could tell which exact island a giant tortoise came from just by looking at what?',
      opts: ['The shape of its shell', 'The color of its claws', 'The number of its toes', 'The length of its tail'],
      answer: 'The shape of its shell',
      clue1: 'On lush islands, tortoises grazed low grass; on dry islands, they had to stretch their necks up to reach tall cactus pads.',
      clue2: 'Some evolved low round domes while dry-island tortoises evolved a raised "saddleback" opening at the front.',
      fact: 'Comparing dome-shaped and saddleback Galápagos tortoises — alongside differently beaked finches — helped inspire Darwin\'s theory of evolution by natural selection.'
    },
    {
      id: 'x_ani_owl', level: 'extra', theme: 'animals', media: 'photo', img: 'img/owl.jpg', cap: 'Barn owl with forward-facing tubular eyes', darkFit: true, chip: 'Cannot move eyeballs',
      q: 'Owls can twist their heads around 270 degrees largely because they CANNOT do what simple thing with their eyeballs?',
      opts: ['Roll them side to side', 'Blink their upper lids', 'See in dim twilight', 'Focus on close branches'],
      answer: 'Roll them side to side',
      clue1: 'Instead of round spheres like human eyes, owl eyes are elongated tubes locked tightly inside bony rings in the skull.',
      clue2: 'Because their gaze is aimed straight ahead like fixed binoculars, they must turn their whole neck to look around.',
      fact: 'Owl eyes are huge elongated tubes giving sharp night vision, locked in place inside the skull. To compensate, owls have 14 neck vertebrae — twice as many as humans — to spin their heads.'
    },
    {
      id: 'x_ani_octopus', level: 'extra', theme: 'animals', media: 'photo', img: 'img/octopus.jpg', cap: 'Octopus with decentralized nervous system', chip: 'Inside its arms',
      q: 'An octopus has roughly 500 million neurons — similar to a dog. Where are about two-thirds of those neurons actually located?',
      opts: ['Inside its eight arms', 'Packed behind its eyes', 'Ringed around its beak', 'Lining its skin mantle'],
      answer: 'Inside its eight arms',
      clue1: 'The central brain sends broad goals like "explore that crevice", while individual limbs solve the fine details themselves.',
      clue2: 'Each limb can taste, touch, grasp, and open a clam shell almost independently.',
      fact: 'Roughly two-thirds of an octopus\'s neurons sit in nerve cords running through its eight arms, giving it a decentralized nervous system where each arm has a mini-brain of its own.'
    },
    {
      id: 'x_nat_trench', level: 'extra', theme: 'nature', media: 'map', map: { lat: 16, lon: 140, zoom: 2.3, pin: [11.35, 142.2], label: 'Mariana Trench' }, chip: 'Mariana Trench',
      q: 'Nearly 36,000 feet deep — deeper than Mount Everest is tall — the Challenger Deep marks the deepest known point in Earth\'s oceans. Which trench holds it?',
      opts: ['The Mariana Trench', 'The Tonga Trench', 'The Puerto Rico Trench', 'The Java Trench'],
      answer: 'The Mariana Trench',
      clue1: 'It forms a deep curved scar in the western Pacific Ocean east of the Philippines and near Guam.',
      clue2: 'It is named after a nearby chain of Pacific islands starting with M.',
      fact: 'At the bottom of the Mariana Trench, water pressure is over 1,000 times greater than at sea level — like balancing roughly 50 jumbo jets on top of one person — yet specialized fish and amphipods live there.'
    },
    {
      id: 'x_nat_rainbow', level: 'extra', theme: 'nature', media: 'photo', img: 'img/rainbow.jpg', cap: 'Double rainbow displaying reversed color bands', chip: 'Reversed colors',
      q: 'Look closely whenever a fainter secondary rainbow appears outside a bright primary rainbow. How do the colors in the outer rainbow compare?',
      opts: ['Their order is reversed', 'Only blue and green show', 'Their order stays identical', 'Red shifts to the middle'],
      answer: 'Their order is reversed',
      clue1: 'Sunlight bounces once inside each raindrop for the inner rainbow, and bounces twice for the fainter outer bow.',
      clue2: 'That extra bounce flips the arc like a mirror — putting violet on the outside and red on the inside.',
      fact: 'In a double rainbow, the extra internal reflection reverses the spectrum so the outer bow goes violet-to-red from top to bottom. The darker sky band between them is called Alexander\'s band.'
    },
    {
      id: 'x_nat_maunakea', level: 'extra', theme: 'nature', media: 'photo', img: 'img/everest.jpg', cap: 'Mount Everest compared with taller underwater volcanoes', chip: 'Mauna Kea',
      q: 'Mount Everest is highest above sea level. Measured from its true base on the ocean floor to its summit (about 33,500 feet), which Hawaiian volcano is actually taller?',
      opts: ['Mauna Kea', 'Mount Kilimanjaro', 'Mount Fuji', 'Mount Rainier', 'K2'],
      answer: 'Mauna Kea',
      clue1: 'More than half of this dormant shield volcano lies completely hidden underwater on the Pacific Ocean floor.',
      clue2: 'Its Hawaiian name means "White Mountain" because snow often caps its summit on the Big Island.',
      fact: 'Mauna Kea rises only 13,803 feet above sea level, yet nearly 20,000 more feet lie beneath the ocean — making it over 4,400 feet taller from base to peak than Mount Everest.'
    },
    {
      id: 'x_nat_helio', level: 'extra', theme: 'nature', media: 'photo', img: 'img/sunflower.jpg', cap: 'Sunflower tracking sunlight across the sky', chip: 'Heliotropism',
      q: 'Young sunflower buds follow the Sun from east to west every day, then turn back east overnight. What is the scientific term for this sun-tracking behavior?',
      opts: ['Heliotropism', 'Photosynthesis', 'Transpiration', 'Geomagnetism'],
      answer: 'Heliotropism',
      clue1: 'Its Greek roots mean "sun" (same root as helium) plus "turning".',
      clue2: 'Look for the term starting with "helio-" and ending in "-tropism".',
      fact: 'Heliotropism is driven by a sunflower\'s internal circadian clock, which makes the east side of its stem grow slightly faster by day and the west side faster at night. Mature blooms lock facing east.'
    },
    {
      id: 'x_sci_au', level: 'extra', theme: 'science', media: 'svg', svg: 'periodic_au', cap: 'Periodic table tile for gold (Au, atomic number 79)', chip: 'Latin "aurum"',
      q: 'On the periodic table, gold has atomic number 79 and the chemical symbol Au. Where does the symbol Au come from?',
      opts: ['Latin "aurum" for gold', 'Australia\'s giant mines', 'An astronomer named Aulus', 'French "azur" for shine'],
      answer: 'Latin "aurum" for gold',
      clue1: 'Several ancient metals keep symbols from their classical Latin names — like Fe (ferrum) for iron and Ag (argentum) for silver.',
      clue2: 'The Latin word literally means "shining dawn".',
      fact: 'Chemist Jöns Jacob Berzelius standardized element symbols in the 1800s using Latin names so scientists everywhere shared one language — giving us Au for gold, Na for sodium, and Pb for lead.'
    },
    {
      id: 'x_sci_galaxy', level: 'extra', theme: 'science', media: 'photo', img: 'img/galaxy.jpg', cap: 'The Andromeda spiral galaxy about 2.5 million light-years away', darkFit: true, chip: 'Andromeda Galaxy',
      q: 'Lying about 2.5 million light-years away and packed with roughly a trillion stars, which spiral galaxy is the closest major neighbor to our Milky Way?',
      opts: ['Andromeda', 'Centaurus A', 'Sombrero', 'Whirlpool', 'Orion'],
      answer: 'Andromeda',
      clue1: 'Under very dark skies, it is the farthest object most humans can spot with the naked eye — appearing as a faint fuzzy smudge.',
      clue2: 'It is named after a princess in Greek mythology, starting with the letter A.',
      fact: 'The Andromeda Galaxy is slowly approaching the Milky Way at about 68 miles per second. In roughly 4.5 billion years, the two spiral galaxies will merge into one giant elliptical galaxy.'
    },
    {
      id: 'x_sci_marsmoons', level: 'extra', theme: 'science', media: 'photo', img: 'img/mars.jpg', cap: 'Planet Mars, orbited by two tiny potato-shaped moons', darkFit: true, chip: 'Phobos and Deimos',
      q: 'Mars is named after the Roman god of war. Its two tiny, potato-shaped moons are named after the Greek twin gods of fear and dread. What are they called?',
      opts: ['Phobos and Deimos', 'Europa and Ganymede', 'Titan and Enceladus', 'Io and Callisto'],
      answer: 'Phobos and Deimos',
      clue1: 'The English word "phobia" (a strong fear) comes straight from the name of the larger, closer moon.',
      clue2: 'The other three answer choices belong to Jupiter and Saturn.',
      fact: 'Phobos orbits so close to Mars that it whips around the planet three times a day — rising in the west and setting in the east, unlike Earth\'s Moon.'
    },
    {
      id: 'x_sci_lightspeed', level: 'extra', theme: 'science', media: 'photo', img: 'img/lightning.jpg', cap: 'Lightning flash arrives before the rumble of thunder', chip: 'Nearly a million times',
      q: 'You see a flash of lightning before you hear thunder. Roughly how much faster does light travel through air than sound?',
      opts: ['Nearly a million times', 'About ten times faster', 'About a thousand times', 'About fifty times faster'],
      answer: 'Nearly a million times',
      clue1: 'Sound creeps along at roughly 343 meters per second, while light zips at nearly 300,000,000 meters per second.',
      clue2: 'Counting 5 seconds between flash and thunder means the strike was about 1 mile away — light took essentially zero time.',
      fact: 'Light moves roughly 874,000 times faster than sound in air. That is why counting seconds from flash to thunder and dividing by five gives your distance from a lightning strike in miles.'
    },
    {
      id: 'x_sci_moonlock', level: 'extra', theme: 'science', media: 'photo', img: 'img/full_moon.jpg', cap: 'Near side of the tidally locked Moon', darkFit: true, chip: 'Tidal locking',
      q: 'No matter when or where you look up from Earth, you always see the exact same face of the Moon. Why?',
      opts: ['It spins once per orbit', 'It never rotates at all', 'Clouds hide its back half', 'Earth only orbits one side'],
      answer: 'It spins once per orbit',
      clue1: 'Try walking in a circle around a chair while keeping your face pointed at the chair — by the time you finish one lap, you have turned around once.',
      clue2: 'Earth\'s gravity matched the Moon\'s spin period to its 27.3-day orbital period, called tidal locking.',
      fact: 'The Moon does rotate — just at the exact same speed it orbits Earth. Humans never saw the Moon\'s far side until the Soviet Luna 3 spacecraft photographed it in 1959.'
    },
    {
      id: 'x_geo_nz', level: 'extra', theme: 'geo', media: 'map', map: { lat: -41, lon: 162, zoom: 3.1, pin: [-41.29, 174.78], label: 'Wellington, New Zealand' }, chip: 'Wellington',
      q: 'Sitting at 41 degrees south latitude across the Cook Strait, which city is the southernmost capital of a sovereign nation?',
      opts: ['Wellington', 'Auckland', 'Canberra', 'Buenos Aires', 'Cape Town'],
      answer: 'Wellington',
      clue1: 'It is the capital of New Zealand — not its largest city — and sits at the windy southern tip of the North Island.',
      clue2: 'Canberra (Australia) and Buenos Aires (Argentina) both sit closer to the Equator near 35 degrees south.',
      fact: 'Wellington sits at 41 degrees south and is often called the windiest city on Earth because strong Southern Ocean winds funnel straight through the narrow Cook Strait.'
    },
    {
      id: 'x_geo_istanbul', level: 'extra', theme: 'geo', media: 'map', map: { lat: 41, lon: 29, zoom: 4.1, pin: [41.01, 28.98], label: 'Istanbul, Turkey' }, chip: 'Istanbul',
      q: 'Divided by the narrow Bosphorus Strait, which historic city of over 15 million people sits partly in Europe and partly in Asia?',
      opts: ['Istanbul', 'Ankara', 'Athens', 'Cairo', 'Bucharest'],
      answer: 'Istanbul',
      clue1: 'Known centuries ago as Byzantium and then Constantinople, it is Turkey\'s largest city (though not its capital).',
      clue2: 'Commuters ride ferries and trains across the Bosphorus from one continent to the other every morning.',
      fact: 'Istanbul is the world\'s most populous transcontinental city. Historically the eastern capital of the Roman Empire and then the Ottoman Empire, it links the Black Sea to the Mediterranean.'
    },
    {
      id: 'x_geo_baikal', level: 'extra', theme: 'geo', media: 'map', map: { lat: 53.5, lon: 106, zoom: 3.1, pin: [53.5, 108.1], label: 'Lake Baikal, Siberia' }, chip: 'Lake Baikal',
      q: 'Over a mile deep and 25 million years old, this crescent-shaped rift lake in Siberia holds roughly 20% of all unfrozen fresh surface water on Earth. What is it?',
      opts: ['Lake Baikal', 'Lake Superior', 'Lake Tanganyika', 'Lake Victoria'],
      answer: 'Lake Baikal',
      clue1: 'It contains more fresh water than all five of North America\'s Great Lakes combined, and is home to the world\'s only exclusively freshwater seal.',
      clue2: 'Located in southern Russia just north of Mongolia, its name starts with B.',
      fact: 'At 5,387 feet deep, Lake Baikal is both the deepest and oldest lake on Earth. Its crystal-clear water freezes into thick turquoise ice sheets every winter.'
    },
    {
      id: 'x_geo_gibraltar', level: 'extra', theme: 'geo', media: 'map', map: { lat: 36, lon: -5.5, zoom: 4.1, pin: [35.97, -5.55], label: 'Strait of Gibraltar' }, chip: 'Strait of Gibraltar',
      q: 'Only about 9 miles wide at its narrowest point, which famous strait separates southern Spain from Morocco and connects the Atlantic Ocean to the Mediterranean Sea?',
      opts: ['Strait of Gibraltar', 'Strait of Malacca', 'Bering Strait', 'Strait of Dover'],
      answer: 'Strait of Gibraltar',
      clue1: 'On a clear day, you can stand in Europe and see the mountains of Africa right across the water.',
      clue2: 'It is named after a towering limestone rock rising on its northern shore, starting with G.',
      fact: 'Over 5 million years ago, the Strait of Gibraltar closed and the Mediterranean nearly evaporated. When it reopened, a colossal Atlantic flood refilled the entire sea.'
    },
    {
      id: 'x_geo_atacama', level: 'extra', theme: 'geo', media: 'map', map: { lat: -23.5, lon: -69, zoom: 3.0, pin: [-24.5, -69.25], label: 'Atacama Desert, Chile' }, chip: 'Atacama Desert',
      q: 'Pinched between the high Andes Mountains and the cold Pacific coast of Chile, what is the driest non-polar desert on Earth — used by NASA to test Mars rovers?',
      opts: ['Atacama Desert', 'Mojave Desert', 'Namib Desert', 'Kalahari Desert', 'Gobi Desert'],
      answer: 'Atacama Desert',
      clue1: 'The Andes block moist Atlantic air while the cold Humboldt Current keeps Pacific clouds from dropping rain.',
      clue2: 'Some weather stations in northern Chile have gone decades without a single drop — starting with A.',
      fact: 'Because the Atacama\'s high-altitude skies are almost perpetually cloudless and bone-dry, astronomers built many of the world\'s largest telescopes and radio arrays there.'
    },
    {
      id: 'x_his_ricewall', level: 'extra', theme: 'history', media: 'photo', img: 'img/great_wall.jpg', cap: 'Ming Dynasty stone and brick masonry of the Great Wall', chip: 'Sticky rice mortar',
      q: 'Chemists testing 600-year-old sections of the Ming Dynasty Great Wall discovered builders blended what surprising food ingredient into lime mortar to make it ultra-strong?',
      opts: ['Sticky rice soup', 'Crushed walnut oil', 'Fermented soy milk', 'Boiled sugar syrup'],
      answer: 'Sticky rice soup',
      clue1: 'The starch molecule amylopectin inside it tightly bound tiny calcium carbonate crystals so weeds could not grow through the cracks.',
      clue2: 'It was a staple grain grown across southern China, famous for its chewy, glue-like texture.',
      fact: 'Sticky rice mortar was so durable and water-resistant that bulldozers sometimes struggle to break Ming-era walls — and some modern restorers still mix sticky rice into repair mortar.'
    },
    {
      id: 'x_his_bisheng', level: 'extra', theme: 'history', media: 'photo', img: 'img/printing_press.jpg', cap: 'Movable-type printing press', chip: 'China (Bi Sheng)',
      q: 'Roughly 400 years before Gutenberg\'s press in Germany, inventor Bi Sheng crafted the world\'s earliest known movable-type printing using baked clay blocks. Where?',
      opts: ['China', 'Egypt', 'Greece', 'England', 'India'],
      answer: 'China',
      clue1: 'It happened around 1040 CE during the Song Dynasty — the same era that also produced paper money and the magnetic compass.',
      clue2: 'Carving thousands of individual Chinese characters meant woodblock printing remained popular, though Korea later pioneered metal movable type too.',
      fact: 'Around 1040 CE, Chinese artisan Bi Sheng baked individual characters into thin ceramic clay and set them inside an iron frame coated with pine resin and wax — centuries before Europe.'
    },
    {
      id: 'x_his_parthenon', level: 'extra', theme: 'history', media: 'photo', img: 'img/parthenon.jpg', cap: 'Marble columns of the Parthenon in Athens', chip: 'Painted bright colors',
      q: 'Today the Parthenon and ancient Greek marble statues appear pure white. What did microscopic pigment tests reveal about how they looked when new?',
      opts: ['Painted in bright colors', 'Covered in thick black tar', 'Coated in frosted sea glass', 'Wrapped in woven wool cloth'],
      answer: 'Painted in bright colors',
      clue1: 'Over two thousand years of sun, wind, and rain washed away almost every visible trace of the original surface.',
      clue2: 'Scientists detected vivid reds, deep Egyptian blues, and gleams of gold leaf right on the carved stone.',
      fact: 'Classical Greece and Rome were vividly colorful, not plain white. Later Renaissance artists saw faded ruins and mistakenly assumed ancient builders preferred bare white marble.'
    },
    {
      id: 'x_his_quarantine', level: 'extra', theme: 'history', media: 'photo', img: 'img/venice.jpg', cap: 'Historic Venetian lagoon and port canals', chip: 'Quarantine (40 days)',
      q: 'In the 1400s, Venice required arriving ships to wait isolated at anchor for 40 days ("quarantena") to stop plague outbreaks. What English word comes from that rule?',
      opts: ['Quarantine', 'Quartermaster', 'Archipelago', 'Sanctuary'],
      answer: 'Quarantine',
      clue1: 'It means staying safely separated from others for a set time so an illness cannot spread.',
      clue2: 'It comes from the Venetian word for forty ("quaranta") and starts with "quar-".',
      fact: 'Venice first set a 30-day wait ("trentino") in nearby Ragusa, then stretched it to 40 days — "quarantena" — giving modern medicine and English the word quarantine.'
    },
    {
      id: 'x_art_sfumato', level: 'extra', theme: 'art', media: 'photo', img: 'img/mona_lisa.jpg', cap: 'Soft smoky shading of the Mona Lisa', chip: 'Sfumato',
      q: 'Leonardo da Vinci avoided hard outlines around the Mona Lisa\'s eyes and smile by blending ultra-thin translucent layers of paint. What is this Italian technique — meaning "like smoke" — called?',
      opts: ['Sfumato', 'Fresco', 'Impasto', 'Mosaic'],
      answer: 'Sfumato',
      clue1: 'Look at the Italian root "fumo" (smoke) — related to the English word "fumes".',
      clue2: 'Unlike thick bumpy impasto used by Van Gogh, these glazes are thinner than a strand of hair.',
      fact: 'X-ray scans showed Leonardo layered up to 30 or 40 whisper-thin coats of oil glaze for his sfumato shading, leaving almost zero visible brushstrokes.'
    },
    {
      id: 'x_art_minarets', level: 'extra', theme: 'art', media: 'photo', img: 'img/taj_mahal.jpg', cap: 'Four outer minarets framing the central Taj Mahal dome', chip: 'Tilt outward for quakes',
      q: 'Look closely at the four tall corner towers (minarets) flanking the Taj Mahal. Why did its 17th-century architects tilt them very slightly outward?',
      opts: ['To fall away in a quake', 'To catch cool monsoon wind', 'To cast shorter noon shadows', 'To echo calls toward Delhi'],
      answer: 'To fall away in a quake',
      clue1: 'It was a clever safety precaution to protect the priceless marble dome sitting right in the center.',
      clue2: 'If a strong tremor ever toppled a tower, it would collapse outward into the open grounds instead of smashing the tomb.',
      fact: 'Each of the Taj Mahal\'s four minarets leans roughly two inches outward — invisible to the eye, yet engineered so that an earthquake collapse would spare the central mausoleum.'
    },
    {
      id: 'x_art_venus', level: 'extra', theme: 'art', media: 'photo', img: 'img/starry_night.jpg', cap: 'Bright morning planet painted near the cypress tree', chip: 'Planet Venus',
      q: 'In "The Starry Night", painted from Saint-Rémy in June 1889, astronomers checked historical sky charts and confirmed the brightest "star" just right of the dark cypress tree is actually which planet?',
      opts: ['Venus', 'Mars', 'Saturn', 'Mercury', 'Neptune'],
      answer: 'Venus',
      clue1: 'Van Gogh wrote to his brother Theo about gazing at the brilliant "morning star" shining right before dawn.',
      clue2: 'Shrouded in reflective clouds, it is always the brightest planet visible from Earth.',
      fact: 'Astronomical records confirm Venus was shining near its peak brightness in the pre-dawn sky of southern France in June 1889 — exactly where Van Gogh painted it.'
    },
    {
      id: 'x_art_a440', level: 'extra', theme: 'art', media: 'svg', svg: 'music_staff', cap: 'Standard concert pitch A4 on the musical staff', chip: '440 hertz',
      q: 'Before a concert begins, an orchestra tunes to the A above middle C (A4). Under the modern international standard, how many times per second (hertz) does that note vibrate?',
      opts: ['440 hertz', '100 hertz', '256 hertz', '880 hertz'],
      answer: '440 hertz',
      clue1: 'The oboe usually plays this pure note first so strings, brass, and woodwinds all match.',
      clue2: 'It is slightly higher than 400 and sits right around four hundred forty vibrations per second.',
      fact: 'Set as an international standard in 1955, A440 means the air vibrates 440 times every second. Double that speed to 880 hertz and you hear the A one octave higher.'
    },
    {
      id: 'x_wrd_binary', level: 'extra', theme: 'words', media: 'svg', svg: 'binary_bits', cap: 'Four-bit binary number 1011 equals 8 + 0 + 2 + 1', chip: '11 in binary',
      q: 'Computers store numbers in binary using only 1s and 0s. With place values 8, 4, 2, and 1 from left to right, what everyday number is 1011?',
      opts: ['11', '9', '13', '7', '15'],
      answer: '11',
      clue1: 'Keep every place value marked with a 1, and skip any place value marked with a 0.',
      clue2: 'Add 8 + 0 + 2 + 1 together carefully.',
      fact: 'Every photo, song, and game inside your iPad is ultimately encoded in binary — just billions of microscopic switches flipped to 1 (on) or 0 (off).'
    },
    {
      id: 'x_wrd_mcmxcix', level: 'extra', theme: 'words', media: 'svg', svg: 'roman_year', cap: 'Roman numerals decode M=1000, C=100, X=10, I=1', chip: '1999 (MCMXCIX)',
      q: 'In Roman numerals, M = 1,000, C = 100, X = 10, and I = 1. Remember that a smaller numeral before a larger one subtracts. What year is MCMXCIX?',
      opts: ['1999', '1989', '1899', '1949', '2009'],
      answer: '1999',
      clue1: 'Split it into four chunks: M (1,000) + CM (900) + XC (90) + IX (9).',
      clue2: 'It was the very last year right before the year 2000.',
      fact: 'The year 1999 (MCMXCIX) took seven Roman numerals — while the very next year, 2000, shrank all the way down to just two letters: MM.'
    },
    {
      id: 'x_wrd_chess204', level: 'extra', theme: 'words', media: 'svg', svg: 'chess_grid', cap: 'Counting all squares of every size on an 8x8 chessboard', chip: '204 total squares',
      q: 'An 8x8 chessboard has 64 tiny 1x1 squares. If you also count every bigger 2x2, 3x3, up to the single giant 8x8 square, how many squares are there in TOTAL?',
      opts: ['204 squares', '65 squares', '128 squares', '256 squares'],
      answer: '204 squares',
      clue1: 'There are 64 (1x1) + 49 (2x2) + 36 (3x3) + 25 (4x4) + 16 (5x5) + 9 (6x6) + 4 (7x7) + 1 (8x8).',
      clue2: 'Notice the total is a little over 200 (just past twice 100).',
      fact: 'The total equals the sum of the first eight square numbers: 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = 204 squares hidden inside one chessboard.'
    },
    {
      id: 'x_wrd_champollion', level: 'extra', theme: 'words', media: 'photo', img: 'img/rosetta_stone.jpg', cap: 'The Rosetta Stone, decoded in 1822', chip: 'Champollion (1822)',
      q: 'After centuries when nobody could read Ancient Egyptian hieroglyphs, which French linguist finally cracked the Rosetta Stone\'s code in 1822?',
      opts: ['Jean-François Champollion', 'Heinrich Schliemann', 'Jean-Baptiste Lamarck', 'Alexander von Humboldt'],
      answer: 'Jean-François Champollion',
      clue1: 'He matched royal names like Ptolemy and Cleopatra inside carved oval rings called cartouches and realized hieroglyphs stood for sounds, not just pictures.',
      clue2: 'As a teenager he already knew a dozen languages including Coptic, and his last name starts with Ch-.',
      fact: 'Legend says when Champollion cracked the final clue in September 1822, he sprinted to his brother\'s office, shouted "I have got it!" and promptly fainted from exhaustion.'
    }
  ];

  return { SVGS, LEVELS, THEMES, QUESTIONS };
})();
