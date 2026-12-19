// Wonder Quiz — 307 Multi-Topic Educational Trivia Questions across 4 Difficulty Levels
// 7 Themes with extra World Maps & Geography: real verified photos, LIVE Leaflet relief maps, and custom SVG diagrams
// Every question has 4 choices (Easy & Medium) or 4-5 choices (Hard & Extra Hard), 2 clues on miss, and a "Did You Know?" fact.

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
      <ellipse cx="222" cy="118" rx="34" ry="22" fill="#2A8C53"/>
      <ellipse cx="164" cy="118" rx="26" ry="20" fill="#237645"/>
      <circle cx="122" cy="116" r="18" fill="#1E663C"/>
      <circle cx="115" cy="111" r="3.5" fill="#FFFFFF"/><circle cx="114" cy="111" r="1.8" fill="#1E293B"/>
      <path d="M108 100l-14-20M118 98l-5-24" stroke="#1A5230" stroke-width="3.8" stroke-linecap="round"/>
      <g stroke="#1A5230" stroke-width="4.5" stroke-linecap="round">
        <path d="M148 134l-14 38M164 138v38M180 134l14 38"/>
        <path d="M148 102l-14-36M164 98V60M180 102l14-36" opacity=".5"/>
      </g>
      <text x="180" y="208" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#1E5B32">head · thorax · abdomen</text>
      <text x="304" y="128" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" fill="#D45428">?</text>`),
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
      <g text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#94A3B8">
        <text x="67" y="58">8</text><text x="141" y="58">4</text><text x="215" y="58">2</text><text x="289" y="58">1</text>
      </g>
      <rect x="38" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="67" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <rect x="112" y="76" width="58" height="72" rx="14" fill="#1E293B" stroke="#475569" stroke-width="3"/><text x="141" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#64748B">0</text>
      <rect x="186" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="215" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <rect x="260" y="76" width="58" height="72" rx="14" fill="#1E3A5F" stroke="#58A8E0" stroke-width="3"/><text x="289" y="124" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">1</text>
      <text x="180" y="190" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#F4C430">1011 in binary = ?</text>`),
    latitude_globe: svgBox('#EBF4FC', `
      <circle cx="180" cy="115" r="76" fill="#3B8AC4" stroke="#1E3A5F" stroke-width="4"/>
      <ellipse cx="180" cy="115" rx="76" ry="18" fill="none" stroke="#F4C430" stroke-width="5"/>
      <ellipse cx="180" cy="82" rx="68" ry="14" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-dasharray="7 5"/>
      <ellipse cx="180" cy="148" rx="68" ry="14" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-dasharray="7 5"/>
      <ellipse cx="180" cy="56" rx="45" ry="9" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="6 5"/>
      <ellipse cx="180" cy="174" rx="45" ry="9" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="6 5"/>
      <text x="180" y="212" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#1E3A5F">Equator (0°) &amp; parallel lines</text>`),
    a440_wave: svgBox('#141E2B', `
      <line x1="24" y1="115" x2="336" y2="115" stroke="#475569" stroke-width="2" stroke-dasharray="6 5"/>
      <path d="M24 115 Q44 45 64 115 T104 115 T144 115 T184 115 T224 115 T264 115 T304 115 T336 88" fill="none" stroke="#58A8E0" stroke-width="5" stroke-linecap="round"/>
      <text x="180" y="42" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#F4C430">Concert Pitch · A4</text>
      <text x="180" y="198" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="18" fill="#CBD5E1">? vibrations per second (Hz)</text>`),
    chess_204: svgBox('#F5EFE4', `
      <defs>
        <pattern id="cb8x" width="44" height="44" patternUnits="userSpaceOnUse" x="92" y="27">
          <rect width="44" height="44" fill="#FFFFFF"/>
          <rect x="22" width="22" height="22" fill="#3B5369"/>
          <rect y="22" width="22" height="22" fill="#3B5369"/>
        </pattern>
      </defs>
      <rect x="92" y="27" width="176" height="176" fill="url(#cb8x)" stroke="#2C3E50" stroke-width="3"/>
      <rect x="92" y="27" width="44" height="44" fill="rgba(212,84,40,.35)" stroke="#D45428" stroke-width="3.5"/>
      <rect x="136" y="71" width="66" height="66" fill="rgba(30,102,154,.30)" stroke="#1E669A" stroke-width="3.5"/>
      <rect x="180" y="115" width="88" height="88" fill="rgba(42,140,83,.26)" stroke="#2A8C53" stroke-width="3.5"/>
      <text x="312" y="96" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#D45428">2×2</text>
      <text x="312" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#1E669A">3×3</text>
      <text x="312" y="148" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#2A8C53">4×4…</text>`),
    ebbinghaus: svgBox('#F7F4EC', `
      <g fill="#586678" opacity=".78">
        <circle cx="96" cy="52" r="24"/><circle cx="152" cy="84" r="24"/><circle cx="152" cy="146" r="24"/>
        <circle cx="96" cy="178" r="24"/><circle cx="40" cy="146" r="24"/><circle cx="40" cy="84" r="24"/>
      </g>
      <g fill="#586678" opacity=".78">
        <circle cx="264" cy="80" r="9"/><circle cx="294" cy="96" r="9"/><circle cx="294" cy="132" r="9"/>
        <circle cx="264" cy="148" r="9"/><circle cx="234" cy="132" r="9"/><circle cx="234" cy="96" r="9"/>
      </g>
      <circle cx="96" cy="115" r="19" fill="#D45428"/>
      <circle cx="264" cy="115" r="19" fill="#D45428"/>
      <text x="180" y="214" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#586678">Compare the two orange center circles</text>`),
    magnet_poles: svgBox('#EEF4FA', `
      <rect x="34" y="84" width="68" height="58" rx="10" fill="#DC2626"/><text x="68" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">N</text>
      <rect x="96" y="84" width="68" height="58" rx="10" fill="#2563EB"/><text x="130" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">S</text>
      <rect x="196" y="84" width="68" height="58" rx="10" fill="#2563EB"/><text x="230" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">S</text>
      <rect x="258" y="84" width="68" height="58" rx="10" fill="#DC2626"/><text x="292" y="122" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">N</text>
      <text x="180" y="126" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#1E293B">?</text>
      <text x="180" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#586678">South pole pushed toward South pole</text>`),
    moon_phases: svgBox('#101928', `
      <circle cx="62" cy="112" r="26" fill="#1E293B" stroke="#475569" stroke-width="2.5"/>
      <circle cx="140" cy="112" r="26" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <path d="M140 86 A26 26 0 0 1 140 138 A14 26 0 0 0 140 86 Z" fill="#F8FAFC"/>
      <circle cx="220" cy="112" r="26" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <path d="M220 86 A26 26 0 0 1 220 138 Z" fill="#F8FAFC"/>
      <circle cx="298" cy="112" r="26" fill="#F8FAFC"/>
      <g text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="13" fill="#CBD5E1">
        <text x="62" y="162">New</text><text x="140" y="162">Crescent</text><text x="220" y="162">Quarter</text><text x="298" y="162">Full</text>
      </g>`),
    states_matter: svgBox('#F4F8FC', `
      <rect x="24" y="64" width="90" height="90" rx="16" fill="#DBEAFE" stroke="#1E669A" stroke-width="3.5"/>
      <g fill="#1E669A"><circle cx="51" cy="91" r="8"/><circle cx="69" cy="91" r="8"/><circle cx="87" cy="91" r="8"/><circle cx="51" cy="109" r="8"/><circle cx="69" cy="109" r="8"/><circle cx="87" cy="109" r="8"/><circle cx="51" cy="127" r="8"/><circle cx="69" cy="127" r="8"/><circle cx="87" cy="127" r="8"/></g>
      <rect x="135" y="64" width="90" height="90" rx="16" fill="#DCF4E6" stroke="#247E49" stroke-width="3.5"/>
      <g fill="#247E49"><circle cx="155" cy="134" r="8"/><circle cx="174" cy="130" r="8"/><circle cx="195" cy="136" r="8"/><circle cx="164" cy="114" r="8"/><circle cx="186" cy="116" r="8"/><circle cx="204" cy="118" r="8"/><circle cx="178" cy="100" r="8"/></g>
      <rect x="246" y="64" width="90" height="90" rx="16" fill="#FCEBE2" stroke="#C85A27" stroke-width="3.5"/>
      <g fill="#C85A27"><circle cx="268" cy="86" r="7"/><circle cx="312" cy="92" r="7"/><circle cx="288" cy="116" r="7"/><circle cx="264" cy="136" r="7"/><circle cx="316" cy="134" r="7"/></g>
      <g text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#1E293B">
        <text x="69" y="182">Solid</text><text x="180" y="182">Liquid</text><text x="291" y="182">Gas</text>
      </g>`),
    timeline_bar: svgBox('#FBF4E4', `
      <line x1="36" y1="120" x2="324" y2="120" stroke="#995D12" stroke-width="6" stroke-linecap="round"/>
      <circle cx="84" cy="120" r="16" fill="#C85A27"/><circle cx="180" cy="120" r="16" fill="#1E669A"/><circle cx="276" cy="120" r="16" fill="#247E49"/>
      <g text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#FFFFFF">
        <text x="84" y="127">1</text><text x="180" y="127">2</text><text x="276" y="127">3</text>
      </g>
      <text x="180" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#1E293B">Which happened FIRST?</text>
      <text x="84" y="168" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#586678">Oldest</text>
      <text x="276" y="168" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#586678">Newest</text>`),
    popcorn_heat: svgBox('#FDF2D4', `
      <circle cx="104" cy="126" r="24" fill="#E6A015" stroke="#995D12" stroke-width="3.5"/>
      <circle cx="104" cy="126" r="7" fill="#3B8AC4"/>
      <path d="M142 126h50m-14-12 14 12-14 12" fill="none" stroke="#C85A27" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g fill="#FFFDF7" stroke="#D4A024" stroke-width="3">
        <circle cx="242" cy="112" r="22"/><circle cx="268" cy="108" r="20"/><circle cx="256" cy="134" r="24"/><circle cx="280" cy="130" r="18"/>
      </g>
      <text x="180" y="194" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#7B4B00">Hard kernel + heat = POP</text>`),
    scale_compare: svgBox('#EEF6FC', `
      <rect x="64" y="54" width="232" height="44" rx="14" fill="#1E669A"/>
      <text x="180" y="83" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#FFFFFF">WHICH IS WIDER?</text>
      <rect x="44" y="128" width="116" height="42" rx="12" fill="#FFFFFF" stroke="#1E669A" stroke-width="3.5"/>
      <text x="102" y="155" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#1E293B">A</text>
      <text x="180" y="157" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#C85A27">vs</text>
      <rect x="200" y="128" width="116" height="42" rx="12" fill="#FFFFFF" stroke="#247E49" stroke-width="3.5"/>
      <text x="258" y="155" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#1E293B">B</text>`),
    vowels_aeiou: svgBox('#F3EEFA', `
      <g font-family="Fredoka,sans-serif" font-weight="700" font-size="34" text-anchor="middle">
        <rect x="22" y="76" width="54" height="72" rx="14" fill="#FFFFFF" stroke="#6E3A99" stroke-width="4"/><text x="49" y="124" fill="#6E3A99">A</text>
        <rect x="88" y="76" width="54" height="72" rx="14" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/><text x="115" y="124" fill="#1E669A">E</text>
        <rect x="154" y="76" width="54" height="72" rx="14" fill="#FFFFFF" stroke="#247E49" stroke-width="4"/><text x="181" y="124" fill="#247E49">I</text>
        <rect x="220" y="76" width="54" height="72" rx="14" fill="#FFFFFF" stroke="#B5740B" stroke-width="4"/><text x="247" y="124" fill="#B5740B">O</text>
        <rect x="286" y="76" width="54" height="72" rx="14" fill="#FFFFFF" stroke="#C85A27" stroke-width="4"/><text x="313" y="124" fill="#C85A27">U</text>
      </g>
      <text x="180" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#586678">All 5 vowels in exact order</text>`),
    oxymoron_pair: svgBox('#FCEBE2', `
      <rect x="24" y="66" width="144" height="82" rx="18" fill="#FFFFFF" stroke="#C85A27" stroke-width="4"/>
      <text x="96" y="116" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#C85A27">JUMBO</text>
      <text x="180" y="116" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#1E293B">+</text>
      <rect x="192" y="66" width="144" height="82" rx="18" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="264" y="116" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#1E669A">SHRIMP</text>
      <text x="180" y="186" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#586678">Two opposite words side by side</text>`),
    lightyear_ruler: svgBox('#101928', `
      <circle cx="62" cy="112" r="24" fill="#F4C430"/>
      <circle cx="298" cy="112" r="16" fill="#EF6B5B"/>
      <line x1="94" y1="112" x2="274" y2="112" stroke="#58A8E0" stroke-width="4.5" stroke-dasharray="8 6"/>
      <text x="62" y="160" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#FDE6A6">Sun</text>
      <text x="298" y="160" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#FCA5A5">Proxima</text>
      <text x="184" y="88" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#FFFFFF">4.24 light-years</text>`),
    circle_rainbow: svgBox('#5CA4D6', `
      <circle cx="180" cy="115" r="78" fill="none" stroke="#EE4B4B" stroke-width="7"/>
      <circle cx="180" cy="115" r="71" fill="none" stroke="#F4922B" stroke-width="7"/>
      <circle cx="180" cy="115" r="64" fill="none" stroke="#F6D03B" stroke-width="7"/>
      <circle cx="180" cy="115" r="57" fill="none" stroke="#45B869" stroke-width="7"/>
      <circle cx="180" cy="115" r="50" fill="none" stroke="#3688D6" stroke-width="7"/>
      <circle cx="180" cy="115" r="43" fill="none" stroke="#8C52CC" stroke-width="7"/>
      <circle cx="180" cy="115" r="36" fill="#6FB3E0"/>
      <rect x="0" y="115" width="360" height="115" fill="#2E5F82"/>
      <line x1="0" y1="115" x2="360" y2="115" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 6"/>
      <text x="180" y="176" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#FFFFFF">Below the horizon: ?</text>`),
    ada_engine: svgBox('#182230', `
      <rect x="64" y="42" width="232" height="146" rx="16" fill="#FBF4E4" stroke="#B5740B" stroke-width="4"/>
      <g fill="#1E293B">
        <circle cx="102" cy="82" r="7"/><circle cx="136" cy="82" r="7"/><circle cx="204" cy="82" r="7"/><circle cx="258" cy="82" r="7"/>
        <circle cx="136" cy="116" r="7"/><circle cx="170" cy="116" r="7"/><circle cx="238" cy="116" r="7"/>
        <circle cx="102" cy="150" r="7"/><circle cx="204" cy="150" r="7"/><circle cx="258" cy="150" r="7"/>
      </g>
      <text x="180" y="212" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#FDE6A6">1843 Punched-Card Algorithm</text>`),
    odd_fruit: svgBox('#EEF8F1', `
      <circle cx="88" cy="108" r="28" fill="#DC2626"/><path d="M88 80v-12" stroke="#247E49" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="180" cy="112" rx="34" ry="22" fill="#2A8C53"/>
      <polygon points="272,78 292,152 252,152" fill="#EA580C"/><path d="M272 78l-10-14m10 14 10-14" stroke="#247E49" stroke-width="4.5" stroke-linecap="round"/>
      <text x="180" y="192" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="17" fill="#1E5B32">Which one is NOT a fruit?</text>`),
    odd_compound: svgBox('#FDF4E7', `
      <rect x="26" y="54" width="118" height="62" rx="16" fill="#FFFFFF" stroke="#D45428" stroke-width="4"/>
      <text x="85" y="94" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#D45428">SUN</text>
      <text x="164" y="95" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E293B">+</text>
      <rect x="184" y="54" width="150" height="62" rx="16" fill="#FFFFFF" stroke="#247E49" stroke-width="4"/>
      <text x="259" y="94" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#247E49">FLOWER</text>
      <rect x="76" y="138" width="208" height="52" rx="16" fill="#1E669A"/>
      <text x="180" y="172" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#FFFFFF">=  SUNFLOWER</text>`),
    homophone_pair: svgBox('#EBF4FC', `
      <rect x="28" y="56" width="136" height="84" rx="18" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="96" y="108" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">SUN</text>
      <text x="180" y="108" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#D45428">=</text>
      <rect x="196" y="56" width="136" height="84" rx="18" fill="#FFFFFF" stroke="#247E49" stroke-width="4"/>
      <text x="264" y="108" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#247E49">SON</text>
      <text x="180" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#586678">Same sound, different meaning</text>`),
    prefix_un: svgBox('#F3EEFA', `
      <rect x="28" y="64" width="96" height="74" rx="16" fill="#6E3A99"/>
      <text x="76" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">UN-</text>
      <text x="148" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#1E293B">+</text>
      <rect x="172" y="64" width="160" height="74" rx="16" fill="#FFFFFF" stroke="#1E669A" stroke-width="4"/>
      <text x="252" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E669A">HAPPY</text>
      <text x="180" y="180" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="16" fill="#586678">unhappy · unlock · untie</text>`)
  };

  const LEVELS = [
    { id: 'easy', name: 'Easy', age: 'Ages 4–6', desc: 'Short, playful questions with animals, maps, and everyday wonders. Tap Hear beside any answer to listen.' },
    { id: 'medium', name: 'Medium', age: 'Ages 6–8', desc: 'Fun 4-choice questions packed with live world maps, animals, space, nature, history, and word puzzles.' },
    { id: 'hard', name: 'Hard', age: 'Ages 9–11', desc: 'Deeper science, world geography, history, art, and logic with trickier choices and two helpful clues.' },
    { id: 'extra', name: 'Extra Hard', age: 'Ages 11+', desc: 'A tough challenge packed with surprising world geography and tricky facts that stump plenty of grown-ups.' }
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
      q: 'An octopus has blue blood and an unusual body. How many hearts beat inside one octopus?',
      opts: ['Three hearts', 'One heart', 'Two hearts', 'Eight hearts'],
      answer: 'Three hearts',
      clue1: 'It needs extra pumping power because its blue blood carries less oxygen than red blood.',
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
      q: 'Hummingbirds flap their wings over 50 times every second. What flying trick can they do that almost no other bird can?',
      opts: ['Hover and fly backward', 'Dive deep underwater', 'Glide across oceans', 'Sleep while flying'],
      answer: 'Hover and fly backward',
      clue1: 'Their shoulder joints swivel like tiny helicopter blades so their wings push air forward and back.',
      clue2: 'Think about how they pull their long beak neatly back out of a narrow flower.',
      fact: 'Hummingbirds rotate their wings in a figure-eight pattern, giving them lift on every stroke so they can hover motionless, fly sideways, and even zoom backward.'
    },
    {
      id: 'ani_penguin', level: 'medium', theme: 'animals', media: 'photo', img: 'img/penguin.jpg', cap: 'Emperor penguins with a chick on Antarctic sea ice', chip: 'Father penguin',
      q: 'In the freezing Antarctic winter, which parent balances the Emperor penguin\'s single egg on its feet for two months without eating?',
      opts: ['Father penguin', 'Mother penguin', 'Swap turns every day', 'Older brother penguin'],
      answer: 'Father penguin',
      clue1: 'One parent treks far back to the open sea to hunt fish right after the egg is laid.',
      clue2: 'He tucks the egg under a warm belly flap on top of his feet while huddling against blizzards.',
      fact: 'Male Emperor penguins fast for over two months in temperatures below -40 degrees Fahrenheit, balancing the egg off the ice on top of their feet until the mother returns.'
    },
    {
      id: 'ani_narwhal', level: 'hard', theme: 'animals', media: 'photo', img: 'img/narwhal.jpg', cap: 'Arctic narwhal surfacing with its spiral tusk', chip: 'Giant spiral tooth',
      q: 'The Arctic narwhal looks like a unicorn of the sea. What is its long spiral tusk actually made of?',
      opts: ['Giant spiral tooth growing through its lip', 'Hardened bone horn growing from its brow', 'Hollow breathing snorkel made of cartilage', 'Long spear-shaped nose bone from its skull'],
      answer: 'Giant spiral tooth growing through its lip',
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
      id: 'ani_cheetah', level: 'medium', theme: 'animals', media: 'photo', img: 'img/cheetah.jpg', cap: 'Cheetah scanning the African savanna', chip: 'Block sun glare',
      q: 'Cheetahs are the fastest land animals on Earth. Why do they have dark black tear-lines running down from their eyes?',
      opts: ['Block bright sun glare', 'Scare away hungry lions', 'Catch desert rainwater', 'See in pitch darkness'],
      answer: 'Block bright sun glare',
      clue1: 'Baseball and football players sometimes paint dark black strips right under their eyes for the exact same reason.',
      clue2: 'Unlike most big cats, cheetahs hunt in bright daytime sun and need clear vision.',
      fact: 'Those black tear marks soak up harsh daytime glare from the sun, working like natural anti-glare eye black so cheetahs can focus while sprinting up to 60 miles per hour.',
      tryThis: 'Step outside on a sunny day and hold a hand flat above your eyebrows like a visor to notice how much glare disappears.'
    },
    {
      id: 'ani_honeybee', level: 'medium', theme: 'animals', media: 'photo', img: 'img/honeybee.jpg', cap: 'Honeybee collecting golden pollen from a flower', chip: 'Waggle dance',
      q: 'When a honeybee finds great flowers, how does it tell the rest of the hive where to fly?',
      opts: ['Waggle dance', 'Loud wing clicks', 'Pollen arrows', 'Tapping each bee'],
      answer: 'Waggle dance',
      clue1: 'The scout bee moves in a little figure-eight across the honeycomb inside the dark hive.',
      clue2: 'Scientists named this famous bee signal after the shaking dance step it does in the middle.',
      fact: 'The angle of a bee\'s waggle dance shows the direction to the flowers compared to the sun, and the length of the waggle tells hive-mates how far away the flowers are.',
      tryThis: 'Try walking a tiny figure-eight across the rug and wiggling only in the straight middle — just like a scout bee pointing toward flowers.'
    },
    {
      id: 'ani_blue_whale', level: 'medium', theme: 'animals', media: 'photo', img: 'img/blue_whale.jpg', cap: 'Blue whale surfacing in the open ocean', chip: 'Tiny krill',
      q: 'The blue whale is the largest animal ever known to live on Earth — bigger than any dinosaur. What is its main food?',
      opts: ['Tiny shrimp-like krill', 'Giant deep-sea squids', 'Thick ocean kelp forests', 'Large schools of tuna'],
      answer: 'Tiny shrimp-like krill',
      clue1: 'Instead of sharp teeth, blue whales have comb-like baleen plates that act like a giant kitchen strainer.',
      clue2: 'Surprisingly, the biggest animal in the ocean eats some of the tiniest ocean creatures.',
      fact: 'A blue whale gulps huge mouthfuls of seawater and pushes the water out through comb-like baleen plates, trapping up to 16 tons of tiny krill on a peak summer day.'
    },
    {
      id: 'ani_chameleon', level: 'medium', theme: 'animals', media: 'photo', img: 'img/chameleon.jpg', cap: 'Veiled chameleon standing on a rock', chip: 'Independent eyes',
      q: 'Chameleons are famous for changing color, but what is another astonishing thing their eyes can do?',
      opts: ['Look in two directions at once', 'See right through wooden bark', 'Glow like flashlights in darkness', 'Zoom in from half a mile away'],
      answer: 'Look in two directions at once',
      clue1: 'Each cone-shaped eyelid swivels on its own, giving the chameleon almost a full 360-degree view around its body.',
      clue2: 'One eye can look forward at a bug while the other checks behind for a hungry bird.',
      fact: 'Chameleon eyes swivel separately to scan all around, then lock both eyes forward at the same instant to judge exact distance before firing their sticky tongue.',
      tryThis: 'Cover one eye, hold your arms wide, and try touching your two fingertips together. Having two eyes look forward helps judge distance.'
    },

    // ==================== 2. EARTH & NATURE (10) ====================
    {
      id: 'nat_volcano', level: 'medium', theme: 'nature', media: 'photo', img: 'img/volcano.jpg', cap: 'Glowing molten lava erupting from a volcano', chip: 'Magma vs. lava',
      q: 'Scientists use two words for melted rock: magma and lava. What is the difference?',
      opts: ['Magma is underground; lava is on top', 'Lava is blue; magma is gray', 'Magma is cold; lava is hot', 'Lava is solid ash; magma is water'],
      answer: 'Magma is underground; lava is on top',
      clue1: 'Both are the exact same hot melted rock — only the location changes the name.',
      clue2: 'Think of the moment it bursts out of a volcano into the open air.',
      fact: 'Deep inside Earth\'s crust, melted rock is called magma. The instant it erupts onto Earth\'s surface or ocean floor, scientists call it lava.'
    },
    {
      id: 'nat_aurora', level: 'hard', theme: 'nature', media: 'photo', img: 'img/aurora.jpg', cap: 'Green and violet aurora ribbons glowing across a night sky', chip: 'Solar particles',
      q: 'What causes the shimmering green and purple curtains of the Northern Lights (aurora borealis) near the poles?',
      opts: ['Solar particles hitting gases in Earth\'s atmosphere', 'Moonlight reflecting off giant floating sea icebergs', 'High-altitude lightning shining through icy clouds', 'Volcanic gases glowing in the cold polar night air'],
      answer: 'Solar particles hitting gases in Earth\'s atmosphere',
      clue1: 'Earth\'s magnetic field funnels invisible streams of energy from the Sun toward the North and South Poles.',
      clue2: 'When those fast particles collide with oxygen and nitrogen high up in the air, the gases glow like a giant neon sign.',
      fact: 'Streams of charged particles from the Sun are steered by Earth\'s magnetic field toward the poles. Colliding with oxygen gives off bright green or red light, while nitrogen glows purple and blue.'
    },
    {
      id: 'nat_sequoia', level: 'medium', theme: 'nature', media: 'photo', img: 'img/sequoia.jpg', cap: 'Giant sequoia trees in California\'s Sierra Nevada', chip: 'Forest fires',
      q: 'Giant sequoia trees in California can live over 3,000 years. What surprising event helps their cones pop open and drop seeds?',
      opts: ['Forest fires', 'Heavy hailstorms', 'Big earthquakes', 'Hungry mountain bears'],
      answer: 'Forest fires',
      clue1: 'Their spongy bark is over two feet thick so low flames do not hurt the grown-up tree.',
      clue2: 'Rising heat dries and pops open the woody cones so seeds rain down onto fresh sunny ash.',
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
      q: 'Coral reefs look like colorful underwater rocks and plants. What are corals actually?',
      opts: ['Tiny living animals', 'Ocean mushrooms', 'Painted volcano rocks', 'Underwater cactus trees'],
      answer: 'Tiny living animals',
      clue1: 'Each tiny polyp has little stinging tentacles — making corals cousins of jellyfish.',
      clue2: 'Thousands of them live together and build hard rocky skeletons around their soft bodies.',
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
      id: 'nat_geyser', level: 'medium', theme: 'nature', media: 'photo', img: 'img/geyser.jpg', cap: 'Old Faithful geyser erupting in Yellowstone National Park', chip: 'Underground steam',
      q: 'What blasts hot water over 100 feet into the sky at Yellowstone\'s Old Faithful geyser?',
      opts: ['Underground volcanic steam', 'High ocean tides', 'Hidden park water pipes', 'Melting snow tunnels'],
      answer: 'Underground volcanic steam',
      clue1: 'Yellowstone sits right on top of super-hot volcanic rock deep beneath the ground.',
      clue2: 'When trapped water boils into steam inside narrow rock pipes, it shoots up like a shaken soda bottle.',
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
      opts: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
      answer: 'Pacific Ocean',
      clue1: 'This volcanic horseshoe borders Japan, the Philippines, and Indonesia on one side, and stretches across to Alaska and South America on the other.',
      clue2: 'Scientists call this volcanic horseshoe the "Ring of Fire" — surrounding Earth\'s biggest ocean.',
      fact: 'The Pacific Ring of Fire traces the edges where the giant Pacific tectonic plate grinds and dives beneath neighboring plates, triggering most of Earth\'s volcanoes and earthquakes.'
    },
    {
      id: 'nat_water', level: 'hard', theme: 'nature', media: 'svg', svg: 'water_cycle', cap: 'Water evaporating, forming clouds, and falling back as rain',
      q: 'In the water cycle, what is the scientific word for invisible water vapor cooling high in the sky to form liquid cloud droplets?',
      opts: ['Condensation', 'Evaporation', 'Erosion', 'Photosynthesis', 'Gravity'],
      answer: 'Condensation',
      clue1: 'It is the exact same thing that makes tiny water drops bead up on the outside of an ice-cold glass on a humid day.',
      clue2: 'Evaporation turns liquid into gas; this word starts with "Con-" and turns gas back into tiny liquid droplets.',
      fact: 'Every cloud is made of billions of microscopic liquid droplets or ice crystals formed by condensation as rising air cools high above Earth.',
      tryThis: 'Breathe out gently onto a cool mirror or window to watch invisible water vapor turn into tiny cloudy droplets.'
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
      id: 'sci_saturn', level: 'medium', theme: 'science', media: 'photo', img: 'img/saturn.jpg', cap: 'Saturn and its gleaming rings seen by the Cassini spacecraft', darkFit: true, chip: 'Ice and rock',
      q: 'Saturn\'s famous shiny rings stretch across space for thousands of miles. What are they mostly made of?',
      opts: ['Chunks of ice and rock', 'Solid hoops of gold', 'Bands of glowing fire', 'Thick yellow clouds'],
      answer: 'Chunks of ice and rock',
      clue1: 'Because they reflect sunlight so brightly, scientists realized they must be mostly frozen and shiny.',
      clue2: 'The pieces range from tiny frost specks up to house-sized ice boulders orbiting together.',
      fact: 'Saturn\'s rings are over 90% water ice mixed with rocky dust. Even though they span 175,000 miles across, in most places they are thinner than a three-story house.'
    },
    {
      id: 'sci_mars', level: 'medium', theme: 'science', media: 'photo', img: 'img/mars.jpg', cap: 'Rusty red deserts and canyons of Mars', darkFit: true, chip: 'Rusty iron dust',
      q: 'Why does the planet Mars glow rusty red-orange in our night sky?',
      opts: ['Rusty red iron dust', 'Hot flowing lava', 'Orange ocean water', 'Red storm clouds'],
      answer: 'Rusty red iron dust',
      clue1: 'Leave a steel bike chain out in the rain and air turns the iron into this exact reddish color.',
      clue2: 'Mars is cold and dry today, coated in fine reddish dust full of iron rust.',
      fact: 'Martian rocks contain lots of iron that reacted with oxygen billions of years ago, coating the planet in fine iron-oxide dust — literally rust. Mars is also home to Olympus Mons, a volcano nearly three times taller than Mount Everest.'
    },
    {
      id: 'sci_jupiter', level: 'medium', theme: 'science', media: 'photo', img: 'img/jupiter.jpg', cap: 'Swirling clouds and Great Red Spot on Jupiter', darkFit: true, chip: 'Giant swirling storm',
      q: 'Jupiter has a famous Great Red Spot wide enough to swallow the whole Earth. What is it?',
      opts: ['Giant swirling storm', 'Towering red volcano', 'Deep asteroid crater', 'Frozen red ocean'],
      answer: 'Giant swirling storm',
      clue1: 'Jupiter is a gas giant with no solid rocky ground at all — only deep swirling layers of clouds.',
      clue2: 'Astronomers with telescopes have watched this giant hurricane spin for nearly 200 years.',
      fact: 'Jupiter\'s Great Red Spot is a colossal high-pressure storm with winds over 250 miles per hour. Because Jupiter has no solid land to slow storms down, it has raged for centuries.'
    },
    {
      id: 'sci_iss', level: 'hard', theme: 'science', media: 'photo', img: 'img/iss.jpg', cap: 'The International Space Station orbiting high above Earth', darkFit: true, chip: '16 sunrises/day',
      q: 'Astronauts aboard the International Space Station orbit Earth at 17,500 miles per hour. Roughly how many sunrises do they see every 24 hours?',
      opts: ['16 sunrises every day', '1 sunrise, just like on Earth', '2 sunrises every day', '100 sunrises every day'],
      answer: '16 sunrises every day',
      clue1: 'One complete lap all the way around Earth takes the Space Station about 90 minutes.',
      clue2: 'Divide 24 hours by 1.5 hours per orbit to find the number of laps.',
      fact: 'Because the Space Station zips around Earth once every 90 minutes, astronauts cross from day to night 16 times every 24 hours — seeing 16 sunrises and 16 sunsets daily.'
    },
    {
      id: 'sci_eclipse', level: 'medium', theme: 'science', media: 'photo', img: 'img/eclipse.jpg', cap: 'Total solar eclipse showing the Sun\'s glowing corona', darkFit: true, chip: 'Moon',
      q: 'What moves directly between Earth and the Sun to cause a total solar eclipse?',
      opts: ['Moon', 'Venus', 'Mars', 'Giant storm cloud'],
      answer: 'Moon',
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
      fact: 'Sound travels as vibrations bumping from one molecule to the next through air, water, or solid rock. Because space is an almost empty vacuum, astronauts rely on radio waves (a form of light) to talk.',
      tryThis: 'Press your fingertips gently against your throat and hum a low note. You can feel the sound vibrations.'
    },
    {
      id: 'sci_bones', level: 'medium', theme: 'science', media: 'svg', svg: 'skeleton', cap: 'Human skeletal system', chip: 'Newborn baby',
      q: 'Surprising human-body fact: who actually has more separate bones inside their skeleton?',
      opts: ['Newborn baby', 'Full-grown adult', 'Exact same number', 'Teenager (twice as many)'],
      answer: 'Newborn baby',
      clue1: 'As kids grow up, many smaller soft bones and cartilage pieces slowly join together into larger solid bones.',
      clue2: 'Adults end up with 206 bones because nearly 100 smaller bones fuse together as you grow.',
      fact: 'Newborn babies start with around 300 bones and cartilage pieces — including separate skull plates that help them grow — which fuse into 206 sturdy adult bones.'
    },
    {
      id: 'sci_microscope', level: 'medium', theme: 'science', media: 'photo', img: 'img/dna.jpg', cap: 'Optical laboratory microscope', chip: 'Living cells',
      q: 'Under a microscope, scientists can see the tiny living building blocks that make up every plant, animal, and person. What are they called?',
      opts: ['Cells', 'Crystals', 'Seeds', 'Pollen'],
      answer: 'Cells',
      clue1: 'Scientist Robert Hooke named them in 1665 after looking at thin cork under a microscope and thinking the tiny boxes looked like monks\' rooms.',
      clue2: 'Your own body is built out of roughly 30 trillion of these microscopic units.',
      fact: 'Every living organism is made of one or more cells. Some living things, like bacteria, are just one single cell, while a human body contains tens of trillions working together.'
    },

    // ==================== 4. WORLD GEOGRAPHY (10 — 6 LIVE LEAFLET MAPS + 4 LANDMARK PHOTOS) ====================
    {
      id: 'geo_amazon', level: 'medium', theme: 'geo', media: 'map', map: { lat: -10, lon: -60, zoom: 1.9, pin: [-3.1, -60.0], label: 'Amazon River, South America' },
      q: 'Look at this pin in South America. Which huge river here carries more fresh water to the ocean than any other river on Earth?',
      opts: ['Amazon River', 'Nile River', 'Mississippi River', 'Yangtze River'],
      answer: 'Amazon River',
      clue1: 'It winds eastward from the Andes Mountains right through the world\'s largest tropical rainforest in Brazil.',
      clue2: 'It shares its name with a giant rainforest — and starts with the first letter of the alphabet.',
      fact: 'The Amazon discharges about one-fifth of all river water entering Earth\'s oceans. It is so wide in places during the rainy season that you cannot see the opposite bank.'
    },
    {
      id: 'geo_sahara', level: 'medium', theme: 'geo', media: 'map', map: { lat: 21, lon: 13, zoom: 2.0, pin: [23.4, 12.0], label: 'Sahara Desert, North Africa' },
      q: 'This pin marks Earth\'s largest hot desert, roughly the size of the entire United States. What is its name?',
      opts: ['Sahara Desert', 'Gobi Desert', 'Mojave Desert', 'Atacama Desert'],
      answer: 'Sahara Desert',
      clue1: 'It stretches across 11 countries in northern Africa from the Atlantic Ocean all the way to the Red Sea.',
      clue2: 'Its name comes from the Arabic word "sahra", which literally means "desert".',
      fact: 'The Sahara spans over 3.5 million square miles across North Africa. Scientists have found ancient rock paintings of hippos and giraffes proving parts of it were lush green grasslands 7,000 years ago.'
    },
    {
      id: 'geo_greenland', level: 'medium', theme: 'geo', media: 'map', map: { lat: 64, lon: -42, zoom: 1.9, pin: [70.0, -40.0], label: 'Greenland' },
      q: 'This massive icy land in the North Atlantic is the largest island on Earth. What is it called?',
      opts: ['Greenland', 'Iceland', 'Madagascar', 'Hawaii'],
      answer: 'Greenland',
      clue1: 'Despite its colorful name, about 80% of this island is covered by a mile-thick sheet of white ice.',
      clue2: 'Viking explorer Erik the Red gave it an inviting leafy-sounding name to attract settlers.',
      fact: 'Greenland is the world\'s largest island and is covered by an enormous ice sheet up to two miles thick. Viking sagas say Erik the Red named it "Greenland" to encourage settlers to move there.'
    },
    {
      id: 'geo_panama', level: 'hard', theme: 'geo', media: 'map', map: { lat: 10, lon: -80, zoom: 3.2, pin: [9.08, -79.68], label: 'Panama Canal' },
      q: 'Ships save an 8,000-mile voyage around the bottom of South America by sailing through a famous shortcut at this narrow strip of land. What is it called?',
      opts: ['Panama Canal', 'Suez Canal', 'Erie Canal', 'Strait of Gibraltar'],
      answer: 'Panama Canal',
      clue1: 'Giant water elevators called locks lift cargo ships 85 feet up over Central America between the Atlantic and Pacific Oceans.',
      clue2: 'It is named after the narrow Central American country it cuts across.',
      fact: 'Opened in 1914, the 51-mile Panama Canal connects the Atlantic and Pacific Oceans. Huge locks fill with fresh lake water to lift ships up and over the central hills.'
    },
    {
      id: 'geo_australia', level: 'medium', theme: 'geo', media: 'map', map: { lat: -25, lon: 134, zoom: 2.2, pin: [-25.3, 131.0], label: 'Australia' },
      q: 'Which place shown on this map is BOTH a single country AND its own continent?',
      opts: ['Australia', 'Antarctica', 'Brazil', 'India'],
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
      q: 'Mount Everest is the tallest mountain above sea level on Earth. Which Asian mountain range is it part of?',
      opts: ['Himalayas', 'Alps', 'Andes', 'Rocky Mountains'],
      answer: 'Himalayas',
      clue1: 'This giant mountain wall stretches along the border between Nepal, Tibet, and India.',
      clue2: 'Its name comes from ancient Sanskrit words meaning "Home of Snow" — starting with H.',
      fact: 'Mount Everest sits in the Himalayas on the border of Nepal and Tibet. In Nepali it is called Sagarmatha, and in Tibetan it is called Chomolungma ("Goddess Mother of the World").'
    },
    {
      id: 'geo_machu', level: 'hard', theme: 'geo', media: 'photo', img: 'img/machu_picchu.jpg', cap: 'Stone terraces of Machu Picchu high in Peru\'s Andes Mountains', chip: 'Inca',
      q: 'High in the misty Andes Mountains of Peru, which ancient civilization built this famous stone city of Machu Picchu?',
      opts: ['Inca', 'Maya', 'Aztec', 'Ancient Egyptians'],
      answer: 'Inca',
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
      q: 'Which famous city in Italy uses boats and winding water canals instead of regular car roads?',
      opts: ['Venice', 'Rome', 'Paris', 'London'],
      answer: 'Venice',
      clue1: 'Over 400 footbridges link its islands together, and sleek black rowing boats called gondolas glide past its palaces.',
      clue2: 'It sits in a sheltered lagoon in northeastern Italy and starts with the letter V.',
      fact: 'Venice is built on millions of wooden tree trunks driven deep into the lagoon mud centuries ago. Underwater without oxygen, the wood hardened almost like stone.'
    },

    // ==================== 5. HISTORY & INVENTIONS (10) ====================
    {
      id: 'his_pyramids', level: 'medium', theme: 'history', media: 'photo', img: 'img/pyramids.jpg', cap: 'The Great Pyramid of Giza near Cairo, Egypt',
      q: 'Built over 4,500 years ago, the Great Pyramid of Giza is the ONLY one of the Seven Wonders of the Ancient World still standing. Which river flows near it?',
      opts: ['Nile River', 'Amazon River', 'Tigris River', 'Thames River'],
      answer: 'Nile River',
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
      id: 'his_gutenberg', level: 'hard', theme: 'history', media: 'photo', img: 'img/printing_press.jpg', cap: 'Historic wooden printing press with movable metal type', chip: 'Copied by hand',
      q: 'In the 1440s, Johannes Gutenberg changed world history by building a mechanical printing press with movable metal letters. Before that, how were books in Europe made?',
      opts: ['Copied one page at a time by hand', 'Typed on early brass typewriters', 'Printed with giant rubber stamps', 'Photographed onto glass plates'],
      answer: 'Copied one page at a time by hand',
      clue1: 'Before the press, producing even a single copy of a book took months, so only wealthy libraries could afford them.',
      clue2: 'Trained scribes sat at wooden desks carefully writing every single line in ink with a quill.',
      fact: 'Movable type printing let workshops produce hundreds of books in the time it once took to copy one by hand — spreading science, maps, and stories across the world. (Woodblock and clay movable type had already been invented even earlier in China and Korea.)'
    },
    {
      id: 'his_wright', level: 'medium', theme: 'history', media: 'photo', img: 'img/wright_flyer.jpg', cap: 'The Wright Flyer lifting off at Kitty Hawk, North Carolina, 1903',
      q: 'Before inventing the first powered airplane in 1903, what did the Wright brothers build and fix in their shop?',
      opts: ['Bicycles', 'Steam trains', 'Sailing ships', 'Grand pianos'],
      answer: 'Bicycles',
      clue1: 'Their shop in Dayton, Ohio taught them how to build light frames, chains, and steering machines.',
      clue2: 'Think of a two-wheeled human-powered vehicle.',
      fact: 'The Wright brothers ran a bicycle shop in Dayton, Ohio. Their first flight lasted just 12 seconds and covered 120 feet — shorter than the wingspan of a modern jumbo jet.'
    },
    {
      id: 'his_apollo', level: 'medium', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Buzz Aldrin on the Moon during Apollo 11, July 1969 (with Neil Armstrong reflected in his visor)', darkFit: true, chip: 'Neil Armstrong',
      q: 'In July 1969, who became the very first person to walk on the Moon?',
      opts: ['Neil Armstrong', 'Sally Ride', 'John Glenn', 'Galileo Galilei'],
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
      id: 'his_colosseum', level: 'hard', theme: 'history', media: 'photo', img: 'img/colosseum.jpg', cap: 'The Colosseum amphitheater in Rome, Italy', chip: 'Sunshade awning',
      q: 'Finished in 80 CE, the Roman Colosseum could seat over 50,000 spectators — and it even had a giant retractable canvas awning overhead. What was the awning for?',
      opts: ['Shade the crowd from the hot Italian sun', 'Catch rainwater for indoor swimming races', 'Launch hot-air balloons above the stadium', 'Bounce echoes so speakers sounded louder'],
      answer: 'Shade the crowd from the hot Italian sun',
      clue1: 'Roman sailors from the navy were specially stationed on the top rim to pull ropes and rigging across the open roof.',
      clue2: 'Sitting in an outdoor stadium in summer in Rome gets scorching hot without shade.',
      fact: 'Called the velarium, the Colosseum\'s huge retractable sunshade was operated by Roman navy sailors using ropes and masts. Beneath the arena floor was a maze of trapdoors and elevators for animals and scenery.'
    },
    {
      id: 'his_trex', level: 'hard', theme: 'history', media: 'photo', img: 'img/trex.jpg', cap: 'Fossilized skeleton of Tyrannosaurus rex', chip: 'Cretaceous Period',
      q: 'Many movies lump all dinosaurs together, but Tyrannosaurus rex actually lived during which prehistoric period — closer in time to humans than to Stegosaurus?',
      opts: ['Cretaceous Period', 'Jurassic Period', 'Ice Age', 'Bronze Age'],
      answer: 'Cretaceous Period',
      clue1: 'Stegosaurus lived in the Jurassic Period and had already been extinct for over 80 million years before T. rex ever walked Earth.',
      clue2: 'This was the final age of non-bird dinosaurs, ending 66 million years ago with an asteroid impact — starting with C.',
      fact: 'Tyrannosaurus rex lived near the very end of the Cretaceous Period, about 68 to 66 million years ago. That means T. rex is closer in time to you today than it was to Stegosaurus.'
    },
    {
      id: 'his_silkroad', level: 'hard', theme: 'history', media: 'map', map: { lat: 36, lon: 68, zoom: 1.4, pin: [39.65, 66.96], route: [[34.26, 108.94], [40.14, 94.66], [39.47, 75.99], [39.65, 66.96], [35.69, 51.39], [41.01, 28.98]], label: 'The Silk Road' }, chip: 'Silk Road',
      q: 'For over 1,500 years, camel caravans carried silk, spices, paper, and ideas across Asia between China and the Mediterranean. What were these famous trade routes called?',
      opts: ['Silk Road', 'Oregon Trail', 'Pony Express', 'Spice Highway'],
      answer: 'Silk Road',
      clue1: 'Explorer Marco Polo famously wrote about traveling along branches of these Asian trade routes in the 1200s.',
      clue2: 'They were named after China\'s most prized luxury fabric, spun from the cocoons of tiny caterpillars.',
      fact: 'The Silk Road was a giant network of desert and mountain trails linking China, Central Asia, India, Persia, and Europe. Along with silk and spices, travelers shared paper, compasses, astronomy, and music.'
    },
    {
      id: 'his_olympics', level: 'medium', theme: 'history', media: 'map', map: { lat: 38.5, lon: 22.0, zoom: 3.4, pin: [37.64, 21.63], label: 'Olympia, Greece' },
      q: 'The very first Olympic Games were held long ago at this spot on the map, where winners wore olive leaf crowns. Which country is it?',
      opts: ['Greece', 'Egypt', 'Spain', 'Sweden'],
      answer: 'Greece',
      clue1: 'The festival took place in a sanctuary called Olympia every four years in honor of Zeus.',
      clue2: 'Look at the sunny Mediterranean peninsula south of the Balkans.',
      fact: 'Beginning around 776 BCE in Olympia, Greece, the ancient Olympics inspired a temporary peace truce so athletes and spectators could travel safely. Modern Olympic Games revived the tradition in Athens in 1896.'
    },

    // ==================== 6. ART, MUSIC & MYTH (10) ====================
    {
      id: 'art_starry', level: 'medium', theme: 'art', media: 'photo', img: 'img/starry_night.jpg', cap: 'The Starry Night (1889), oil on canvas',
      q: 'Who painted this famous swirling night sky picture, "The Starry Night"?',
      opts: ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Claude Monet'],
      answer: 'Vincent van Gogh',
      clue1: 'This Dutch artist loved thick, energetic brushstrokes of bright yellow and deep cobalt blue — and also painted famous sunflowers.',
      clue2: 'His last name starts with "van" and is pronounced "van Go" in English.',
      fact: 'Dutch painter Vincent van Gogh painted "The Starry Night" from memory looking out his window in southern France. Amazingly, scientists found that his swirling sky closely matches real mathematical patterns of wind turbulence.'
    },
    {
      id: 'art_wave', level: 'hard', theme: 'art', media: 'photo', img: 'img/great_wave.jpg', cap: 'The Great Wave off Kanagawa (c. 1831) by Katsushika Hokusai',
      q: 'In this famous Japanese woodblock print by Hokusai, a towering blue ocean wave rises over fishing boats. What famous landmark peeks out in the background?',
      opts: ['Mount Fuji', 'Mount Everest', 'Eiffel Tower', 'Great Wall'],
      answer: 'Mount Fuji',
      clue1: 'Look low near the center under the giant claw-like crest of foam for a snow-capped cone.',
      clue2: 'It is Japan\'s tallest and most iconic volcanic peak.',
      fact: 'Katsushika Hokusai carved "The Great Wave" as part of a series called "Thirty-Six Views of Mount Fuji". Because woodblocks could be inked and stamped repeatedly, thousands of prints were sold for the price of a bowl of noodles.'
    },
    {
      id: 'art_mona', level: 'hard', theme: 'art', media: 'photo', img: 'img/mona_lisa.jpg', cap: 'Mona Lisa (c. 1503–1519) by Leonardo da Vinci',
      q: 'Leonardo da Vinci painted the mysterious smile of the "Mona Lisa" over 500 years ago. Which world-famous museum in Paris displays it today?',
      opts: ['Louvre', 'Smithsonian', 'British Museum', 'Prado'],
      answer: 'Louvre',
      clue1: 'This enormous former royal palace in France has a famous glass pyramid right in its courtyard.',
      clue2: 'Its name starts with "The L..." and it is the most visited art museum on Earth.',
      fact: 'Leonardo da Vinci kept the Mona Lisa with him for years, adding ultra-thin layers of paint to blend soft shadows around her eyes and smile. Today millions of visitors see it behind bulletproof glass at the Louvre in Paris.'
    },
    {
      id: 'art_parthenon', level: 'hard', theme: 'art', media: 'photo', img: 'img/parthenon.jpg', cap: 'The Parthenon temple atop the Acropolis in Athens', chip: 'Athena',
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
      id: 'art_cello', level: 'medium', theme: 'art', media: 'photo', img: 'img/cello.jpg', cap: 'Wooden orchestral cello shown front and side', chip: 'Double bass',
      q: 'This cello is much larger than a violin, so it plays deep notes — but one even bigger cousin in the string family plays the lowest notes of all. Which instrument is it?',
      opts: ['Double bass', 'Concert harp', 'Viola', 'Acoustic guitar'],
      answer: 'Double bass',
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
      id: 'art_origami', level: 'medium', theme: 'art', media: 'photo', img: 'img/origami.jpg', cap: 'Paper cranes folded using Japanese origami', chip: 'Special wish',
      q: 'The Japanese word "origami" comes from two words: "ori" (folding) and "kami" (paper). According to Japanese tradition, what happens if you fold 1,000 paper cranes?',
      opts: ['You are granted a special wish', 'You unlock a secret royal palace', 'It summons rain for the harvest', 'You earn the title of Grand Master'],
      answer: 'You are granted a special wish',
      clue1: 'Cranes are symbols of peace, hope, and long life in Japan, and strings of 1,000 are called "senbazuru".',
      clue2: 'People often fold them together for friends or family hoping for healing or a heartfelt wish.',
      fact: 'Traditional origami uses a single uncut square of paper. Even NASA engineers now borrow origami folding math to pack giant solar panels tightly inside rockets so they can unfold smoothly in space.',
      tryThis: 'Take a scrap sheet of paper and fold it in half diagonally to turn a rectangle into a clean square for origami.'
    },
    {
      id: 'art_notes', level: 'medium', theme: 'art', media: 'svg', svg: 'music_staff', cap: 'The seven letter names of the Western musical alphabet', chip: 'Note A',
      q: 'The musical alphabet uses only seven letters, from A to G. What note comes right after G?',
      opts: ['Note A', 'Note H', 'Note M', 'Note Z'],
      answer: 'Note A',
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
      q: 'Words like "racecar", "level", and "kayak" spell the exact same thing forward and backward. What is a word like that called?',
      opts: ['Palindrome', 'Rhyme', 'Synonym', 'Nickname'],
      answer: 'Palindrome',
      clue1: 'Its name comes from ancient Greek words meaning "running back again".',
      clue2: 'Numbers like 12321 and phrases like "Taco cat" can be one too — and the word starts with P.',
      fact: 'Palindromes work with words, dates, and even whole phrases like "Never odd or even" and "Was it a car or a cat I saw?".',
      tryThis: 'Check if "taco cat" spells the exact same letters backward when you ignore the space.'
    },
    {
      id: 'wrd_roman', level: 'hard', theme: 'words', media: 'svg', svg: 'roman_num', cap: 'Roman numerals I (1), V (5), X (10), L (50)',
      q: 'In Roman numerals, I = 1, V = 5, X = 10, and L = 50. When a smaller numeral sits BEFORE a larger one, you subtract it. What number is XLII?',
      opts: ['42', '62', '52', '38', '44'],
      answer: '42',
      clue1: 'Break it into two chunks: XL (10 before 50) plus II (1 + 1).',
      clue2: '50 minus 10 equals 40, plus 2 more.',
      fact: 'Roman numerals are still used on clock faces, Super Bowl titles, book chapters, and movie sequels. Putting X before L subtracts 10 from 50 to make 40.'
    },
    {
      id: 'wrd_flamingos', level: 'hard', theme: 'words', media: 'photo', img: 'img/flamingo.jpg', cap: 'Greater flamingos wading in shallow water', chip: 'Flamboyance',
      q: 'English has wonderfully strange names for animal groups — a "pride" of lions, a "pod" of whales. What is a group of bright pink flamingos called?',
      opts: ['Flamboyance', 'Kaleidoscope', 'Spectacle', 'Procession', 'Constellation'],
      answer: 'Flamboyance',
      clue1: 'It comes from a word meaning showy, bold, and brightly colorful — just like bright pink feathers.',
      clue2: 'It starts with the exact same "flam-" sound as "flamingo".',
      fact: 'A group of flamingos is called a flamboyance. Even cooler, baby flamingos are actually born grey and white — they only turn pink from natural pigments in the tiny shrimp and algae they eat.'
    },
    {
      id: 'wrd_pangram', level: 'hard', theme: 'words', media: 'svg', svg: 'pangram', cap: 'A sentence containing all 26 letters of the alphabet', chip: 'Pangram',
      q: '"The quick brown fox jumps over the lazy dog" uses every single letter of the English alphabet from A to Z. What do word lovers call a sentence like this?',
      opts: ['Pangram', 'Haiku', 'Limerick', 'Riddle'],
      answer: 'Pangram',
      clue1: 'In Greek, "pan" means "all" (just like in panorama or Pangaea) and "gram" means "letter or writing".',
      clue2: 'Put "all" + "letters" together — starting with P.',
      fact: 'Font designers and keyboard testers love pangrams because one short sentence shows off every single letter A through Z. Another fun one is "Sphinx of black quartz, judge my vow."'
    },
    {
      id: 'wrd_fibonacci', level: 'hard', theme: 'words', media: 'svg', svg: 'fibonacci', cap: 'Famous number sequence found in sunflowers and pinecones', chip: '21 (Fibonacci)',
      q: 'In the famous Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, ...), each number is the sum of the two numbers right before it. What number comes right after 13?',
      opts: ['21', '18', '20', '26', '19'],
      answer: '21',
      clue1: 'Look at the last two numbers in the list: 8 and 13.',
      clue2: 'Add 8 + 13 carefully.',
      fact: 'Fibonacci numbers pop up all over nature — if you count the spirals of seeds on a sunflower head or the scales on a pinecone, the counts are almost always Fibonacci numbers like 13, 21, or 34.'
    },
    {
      id: 'wrd_dino', level: 'medium', theme: 'words', media: 'svg', svg: 'etymology_dino', cap: 'Greek word roots deinos + sauros', chip: 'Terrible lizard',
      q: 'The word "dinosaur" comes from two ancient Greek words: "deinos" and "sauros". What does "dinosaur" mean?',
      opts: ['Terrible lizard', 'Thunder lizard', 'Giant dragon', 'Ancient monster'],
      answer: 'Terrible lizard',
      clue1: '"Sauros" means "lizard" — you can spot it at the end of Tyrannosaurus and Stegosaurus.',
      clue2: '"Deinos" meant "fearfully great" or "terrible" in Ancient Greek.',
      fact: 'Even though "dinosaur" means "terrible lizard", dinosaurs were not actually lizards — their legs stood straight underneath their bodies rather than sprawling out to the sides, and birds are living dinosaurs today.'
    },
    {
      id: 'wrd_silent', level: 'hard', theme: 'words', media: 'svg', svg: 'silent_letters', cap: 'English words with silent opening letters', chip: 'Silent letters',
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
      opts: ['Portmanteau', 'Antonym', 'Homophone', 'Prefix'],
      answer: 'Portmanteau',
      clue1: 'Lewis Carroll popularized this French word in "Through the Looking-Glass", comparing it to a suitcase with two halves packed into one.',
      clue2: 'Think of a fancy French suitcase word starting with "port-".',
      fact: 'In "Through the Looking-Glass", Humpty Dumpty explains that "slithy" packs "lithe" and "slimy" together like a two-sided portmanteau suitcase. Today we use portmanteaus all the time, like "podcast" and "motel".'
    },
    {
      id: 'wrd_chess', level: 'hard', theme: 'words', media: 'svg', svg: 'chess_grid', cap: 'Standard 8 by 8 chessboard grid',
      q: 'A standard chessboard has 8 rows and 8 columns of alternating light and dark squares. How many total squares are on a chessboard (counting individual 1x1 squares)?',
      opts: ['64 squares', '48 squares', '56 squares', '72 squares', '100 squares'],
      answer: '64 squares',
      clue1: 'Multiply the number of rows (8) by the number of squares in each row (8).',
      clue2: 'Half are light (32) and half are dark (32) — add 32 + 32.',
      fact: 'There are 64 single squares on a chessboard (8 x 8). And if you count all the bigger 2x2, 3x3, up to 8x8 squares hidden inside the grid too, there are actually 204 squares in total.'
    },
    {
      id: 'wrd_anagram', level: 'hard', theme: 'words', media: 'svg', svg: 'anagram', cap: 'Rearranging all the exact same letters to form a new word',
      q: 'If you rearrange all the letters in "LISTEN", you get "SILENT" — and "EARTH" rearranges into "HEART". What do word-puzzle fans call a pair like this?',
      opts: ['Anagram', 'Rhyme', 'Syllable', 'Compound word', 'Simile'],
      answer: 'Anagram',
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
      id: 'e_ani_elephant', level: 'easy', theme: 'animals', media: 'photo', img: 'img/elephant.jpg', cap: 'African elephant walking on a dirt trail', chip: 'Trunk',
      q: 'An elephant drinks water, picks up fruit, and gives itself dust baths. Which long body part does it use like a hand?',
      opts: ['Trunk', 'Tail', 'Tusk', 'Ear'],
      answer: 'Trunk',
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
      q: 'This barn owl sleeps while the sun is bright, then wakes up to hunt. When do most owls stay awake?',
      opts: ['Night', 'Noon', 'Winter only', 'Rainy mornings'],
      answer: 'Night',
      clue1: 'Look at the dark sky behind this owl. It has huge eyes built for dim moonlight.',
      clue2: 'Animals that sleep all day and wake up under the stars are called nocturnal.',
      fact: 'Owls have soft, fringed feathers that let them swoop through the dark sky almost completely silently.',
      tryThis: 'Cup your hands behind your ears and listen. A barn owl\'s heart-shaped face gathers quiet sounds the same way.'
    },

    // --- Easy: Earth & Nature (5) ---
    {
      id: 'e_nat_butterfly', level: 'easy', theme: 'nature', media: 'photo', img: 'img/butterfly.jpg', cap: 'Orange and black monarch butterfly on a flower', chip: 'Caterpillar',
      q: 'Before this bright orange monarch butterfly grew wings and learned to fly, what crawling baby did it start out as?',
      opts: ['Caterpillar', 'Tadpole', 'Puppy', 'Ladybug'],
      answer: 'Caterpillar',
      clue1: 'It starts out wiggly and hungry, munching on green milkweed leaves before wrapping into a cozy chrysalis.',
      clue2: 'Its name starts with "cat-" and it crawls on lots of tiny feet.',
      fact: 'A monarch caterpillar grows huge on leaves, tucks inside a green chrysalis for about two weeks, and comes out as a winged butterfly.'
    },
    {
      id: 'e_nat_frog', level: 'easy', theme: 'nature', media: 'photo', img: 'img/tree_frog.jpg', cap: 'Red-eyed tree frog resting on a green leaf', chip: 'Tadpole',
      q: 'Frogs hatch from tiny jelly-like eggs in ponds. What is a baby frog with a wiggly swimming tail called?',
      opts: ['Tadpole', 'Kitten', 'Duckling', 'Worm'],
      answer: 'Tadpole',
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
      opts: ['Sunflower', 'Rosebud', 'Daisy', 'Tulip'],
      answer: 'Sunflower',
      clue1: 'Its round head of bright golden petals looks just like the glowing star in our daytime sky.',
      clue2: 'Its name is simply "sun" plus "flower".',
      fact: 'What looks like one giant sunflower is actually thousands of tiny flowers packed tightly in the center, and each one can grow into a seed.'
    },
    {
      id: 'e_nat_honeybee', level: 'easy', theme: 'nature', media: 'photo', img: 'img/honeybee.jpg', cap: 'Honeybee gathering golden nectar on a flower', chip: 'Sweet honey',
      q: 'Busy worker bees sip sweet nectar from flowers. What yummy food do they make in their hive?',
      opts: ['Honey', 'Butter', 'Peanut butter', 'Maple syrup'],
      answer: 'Honey',
      clue1: 'Bears in storybooks love licking this sticky golden treat from wax combs.',
      clue2: 'People drizzle this sweet golden treat on warm toast or stir it into tea.',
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
      id: 'e_sci_moon', level: 'easy', theme: 'science', media: 'photo', img: 'img/full_moon.jpg', cap: 'Full Moon showing round dark plains and craters', darkFit: true, chip: 'Moon',
      q: 'You can spot this glowing round ball covered in dusty gray craters shining in our night sky. What travels in a circle around Earth?',
      opts: ['Moon', 'Sun', 'Comet', 'Star'],
      answer: 'Moon',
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
      id: 'e_sci_penguin', level: 'easy', theme: 'animals', media: 'photo', img: 'img/penguin.jpg', cap: 'Emperor penguins standing on snowy sea ice', chip: 'Swimming fast',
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
      q: 'On this compass, N is North, E is East, and S is South. Which compass word goes at the question mark?',
      opts: ['West', 'Up', 'Middle', 'Down'],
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
      clue2: 'It is the biggest city in the United States, nicknamed the Big Apple.',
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
      id: 'e_his_apollo', level: 'easy', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Astronaut wearing a bulky spacesuit on the Moon', darkFit: true, chip: 'Breathe air',
      q: 'This astronaut is walking on the Moon wearing a thick white spacesuit and shiny helmet. Why does an astronaut need to wear a spacesuit in space?',
      opts: ['Bring air along', 'Swim in puddles', 'Hide from birds', 'Look very tall'],
      answer: 'Bring air along',
      clue1: 'Unlike Earth, the Moon has no breeze, no clouds, and no sky full of air to breathe.',
      clue2: 'The big backpack carries fresh oxygen so the astronaut can breathe safely.',
      fact: 'A spacesuit works like a tiny personal spaceship — it gives astronauts air to breathe, water to drink, and keeps them safe from freezing cold and blazing heat.'
    },
    {
      id: 'e_his_pyramids', level: 'easy', theme: 'history', media: 'photo', img: 'img/pyramids.jpg', cap: 'Giant stone Great Pyramid of Giza in Egypt', chip: 'Pyramid',
      q: 'Long ago in sunny Egypt, builders stacked millions of giant heavy stones into this huge pointed mountain. What is this shape called?',
      opts: ['Pyramid', 'Circle', 'Pancake', 'Bridge'],
      answer: 'Pyramid',
      clue1: 'It has a flat square bottom and four triangle sides that meet at a sharp pointy top.',
      clue2: 'Its name starts with "pyra-" and it is one of the oldest buildings in the world.',
      fact: 'The Great Pyramid in Egypt was built over 4,500 years ago as a grand stone resting place for an ancient king called a pharaoh.'
    },
    {
      id: 'e_his_wright', level: 'easy', theme: 'history', media: 'photo', img: 'img/wright_flyer.jpg', cap: 'The Wright brothers first airplane flying in 1903', chip: 'First airplane',
      q: 'Over 100 years ago, two clever brothers built this wooden machine with fabric wings and took off from a sandy beach. What did they invent?',
      opts: ['First airplane', 'First sailboat', 'First bicycle', 'First subway'],
      answer: 'First airplane',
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
      clue2: 'This huge country in Asia starts with the letter C.',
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
      id: 'e_wrd_shapes', level: 'easy', theme: 'words', media: 'svg', svg: 'shapes_easy', cap: 'Triangle (3 sides), square (4 sides), and hexagon (6 sides)', chip: 'Hexagon',
      q: 'A triangle has 3 sides and a square has 4 sides. What is the special name for a six-sided shape like a bee\'s honeycomb cell?',
      opts: ['Hexagon', 'Circle', 'Triangle', 'Rectangle'],
      answer: 'Hexagon',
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
      fact: 'Rhyming words share the exact same ending sound — like star, car, jar, and far — which makes poems and songs fun to remember.',
      tryThis: 'Think of one more word out loud that rhymes with star and car.'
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

    // --- Easy Expansion (+25 -> 60 total: +3 Ani, +4 Nat, +5 Sci, +3 Geo, +3 His, +3 Art, +4 Wrd) ---
    {
      id: 'e_ani_panda', level: 'easy', theme: 'animals', media: 'photo', img: 'img/panda.jpg', cap: 'Giant panda sitting near green plants', chip: 'Bamboo',
      q: 'This cuddly giant panda lives in China. What green plant does it munch almost all day?',
      opts: ['Bamboo', 'Carrots', 'Bananas', 'Peanuts'],
      answer: 'Bamboo',
      clue1: 'It grows into tall, hollow green stalks inside misty mountain forests.',
      clue2: 'Pandas spend half their day chewing these crunchy green stems.',
      fact: 'A giant panda eats up to 38 pounds of bamboo every single day — about as heavy as a five-year-old kid.'
    },
    {
      id: 'e_ani_kangaroo', level: 'easy', theme: 'animals', media: 'photo', img: 'img/kangaroo.jpg', cap: 'Red kangaroo standing on dry ground in Australia', chip: 'Joey',
      q: 'A mother kangaroo carries her tiny baby in a cozy pouch. What is the baby called?',
      opts: ['Joey', 'Puppy', 'Calf', 'Chick'],
      answer: 'Joey',
      clue1: 'When it is born, it is no bigger than a jellybean and climbs straight into the warm pouch.',
      clue2: 'It is a cute four-letter name starting with the letter J.',
      fact: 'Baby kangaroos are called joeys. They stay cozy inside their mother\'s pouch for around eight months before hopping around on their own.'
    },
    {
      id: 'e_ani_dolphin', level: 'easy', theme: 'animals', media: 'photo', img: 'img/dolphin.jpg', cap: 'Bottlenose dolphin surfacing in ocean waves', chip: 'Blowhole for air',
      q: 'Dolphins swim in the ocean like fish, yet they pop up to the top often. Why?',
      opts: ['Breathe air', 'Find grass', 'Chase birds', 'Take a bath'],
      answer: 'Breathe air',
      clue1: 'Dolphins are warm-blooded mammals like us, so they have lungs instead of fish gills.',
      clue2: 'They breathe fresh air through a tiny hole right on top of their head.',
      fact: 'A dolphin breathes through its blowhole — a special nostril on top of its head that snaps tightly shut whenever it dives underwater.'
    },
    {
      id: 'e_nat_tornado', level: 'easy', theme: 'nature', media: 'photo', img: 'img/tornado.jpg', cap: 'Spinning funnel-shaped tornado touching the ground', chip: 'Tornado',
      q: 'Look at this tall, fast-spinning cone of storm wind touching the ground. What is it called?',
      opts: ['Tornado', 'Rainbow', 'Glacier', 'Blizzard'],
      answer: 'Tornado',
      clue1: 'People also call it a twister because the wind spins wildly in a tight circle.',
      clue2: 'Its name starts with "tor-" and it drops down from big dark thunderclouds.',
      fact: 'Tornadoes are the fastest winds on Earth, spinning like giant funnels during powerful thunderstorms.'
    },
    {
      id: 'e_nat_glacier', level: 'easy', theme: 'nature', media: 'photo', img: 'img/glacier.jpg', cap: 'Floating iceberg with most of its ice hidden underwater', chip: 'Ice floats',
      q: 'Look at this giant chunk of frozen ice in the ocean. What happens when ice sits in water?',
      opts: ['It floats on top', 'It sinks to mud', 'It turns to rock', 'It catches fire'],
      answer: 'It floats on top',
      clue1: 'Picture what happens when you drop ice cubes into a cold glass of water.',
      clue2: 'Even a mountain-sized iceberg bobs right up on the ocean waves.',
      fact: 'Frozen water is slightly lighter than liquid water, so ice always floats. Most of an iceberg — about nine-tenths — hides quietly underneath the waves.',
      tryThis: 'Next time you drink ice water, gently poke an ice cube down with a spoon and watch how much stays under the top.'
    },
    {
      id: 'e_nat_canyon', level: 'easy', theme: 'nature', media: 'photo', img: 'img/grand_canyon.jpg', cap: 'Deep layered red cliffs of the Grand Canyon', chip: 'Flowing river',
      q: 'The Grand Canyon is a mile-deep crack in the desert rock. What carved it over millions of years?',
      opts: ['Flowing river', 'Giant diggers', 'Strong snowfall', 'Falling leaves'],
      answer: 'Flowing river',
      clue1: 'Look way down at the bottom of the canyon — rushing water still sparkles there today.',
      clue2: 'Moving water slowly carried away tiny grains of sand and rock day after day.',
      fact: 'The Colorado River carved the Grand Canyon over roughly five to six million years, slicing through colorful layers of ancient rock.'
    },
    {
      id: 'e_nat_cacao', level: 'easy', theme: 'nature', media: 'photo', img: 'img/cacao.jpg', cap: 'Colorful cacao pods growing on a tropical tree', chip: 'Chocolate',
      q: 'These bright pods grow on rainforest trees and hold special beans. What sweet treat comes from them?',
      opts: ['Chocolate', 'Popcorn', 'Bubblegum', 'Lollipops'],
      answer: 'Chocolate',
      clue1: 'Farmers dry and roast the beans inside, then mix them with sugar and milk.',
      clue2: 'They are called cacao beans — and cocoa makes warm mugs of this treat on snowy days.',
      fact: 'Real chocolate starts as crunchy seeds inside cacao pods hanging right off the trunks of tropical trees near the Equator.'
    },
    {
      id: 'e_sci_magnet', level: 'easy', theme: 'science', media: 'svg', svg: 'magnet_poles', cap: 'Two matching South magnet poles pushing each other away', chip: 'Push apart',
      q: 'Predict what happens when you push two matching blue South magnet ends close together.',
      opts: ['They push apart', 'They snap stuck', 'They melt away', 'They start glowing'],
      answer: 'They push apart',
      clue1: 'Magnets follow a simple rule: opposites pull together, while matching ends do the opposite.',
      clue2: 'It feels like an invisible squishy pillow is shoving your hands away.',
      fact: 'North and South magnet poles attract each other, while two South poles or two North poles always repel — pushing away without even touching.',
      tryThis: 'If you have two fridge magnets, flip one around to feel the invisible push between them.'
    },
    {
      id: 'e_sci_balloon', level: 'easy', theme: 'science', media: 'photo', img: 'img/hot_air_balloon.jpg', cap: 'Red hot-air balloon floating upward in blue sky', chip: 'Warm air rises',
      q: 'A burner blasts warm air inside this huge red balloon. What happens to the balloon?',
      opts: ['It floats up', 'It zooms down', 'It turns blue', 'It stops dead'],
      answer: 'It floats up',
      clue1: 'Warm air is lighter than the cooler air outside, so it lifts right upward.',
      clue2: 'To come back down for a soft landing, the pilot simply lets the air cool off.',
      fact: 'Warm air spreads out and becomes lighter than cool air, lifting giant hot-air balloons quietly above the treetops.'
    },
    {
      id: 'e_sci_eye', level: 'easy', theme: 'science', media: 'photo', img: 'img/human_eye.jpg', cap: 'Close-up of a brown human eye and dark center pupil', chip: 'Gets smaller',
      q: 'When you step outside into bright sunshine, what does the tiny black circle in your eye do?',
      opts: ['Gets smaller', 'Gets huge', 'Turns green', 'Fades away'],
      answer: 'Gets smaller',
      clue1: 'That black circle is called a pupil — it acts like a window letting light into your eye.',
      clue2: 'On a super-bright day, your eye shrinks the window so too much sunlight does not rush in.',
      fact: 'Your pupil shrinks in bright sun to protect your eye, and opens wide in a dark room so you can still spot shapes.',
      tryThis: 'Look at your eyes in a bathroom mirror with the light on, then dim the light and turn it back on to watch your pupils shrink.'
    },
    {
      id: 'e_sci_popcorn', level: 'easy', theme: 'science', media: 'svg', svg: 'popcorn_heat', cap: 'Tiny drop of water inside a corn kernel turning into steam', chip: 'Tiny drop of water',
      q: 'What tiny thing hides inside every hard popcorn kernel and explodes when it gets hot?',
      opts: ['Drop of water', 'Pinch of salt', 'Tiny spring', 'Bit of glue'],
      answer: 'Drop of water',
      clue1: 'When you heat it on a stove, it boils and turns into puffing steam.',
      clue2: 'The steam pushes so hard against the shell that the kernel flips inside out with a pop.',
      fact: 'Every popcorn kernel holds a microscopic drop of water. At around 356 degrees Fahrenheit, that water turns to steam and bursts the kernel into fluffy white foam.',
      tryThis: 'Next time someone makes popcorn, look closely at a popped piece to spot the tiny burst brown bit of the original hard shell.'
    },
    {
      id: 'e_sci_finger', level: 'easy', theme: 'science', media: 'photo', img: 'img/fingerprint.jpg', cap: 'Close-up of swirling ridges on a fingertip', chip: 'Every one is unique',
      q: 'Look at the tiny swirly lines on your fingertip. How many other people share your exact fingerprint?',
      opts: ['Nobody else', 'Your whole class', 'Everyone in town', 'Half the world'],
      answer: 'Nobody else',
      clue1: 'Even identical twins who look almost the exact same have slightly different swirls.',
      clue2: 'Your swirly fingertip pattern stays yours for your whole life.',
      fact: 'No two people are known to share the exact same fingerprint — not even identical twins. Those tiny ridges also help your fingers grip smooth toys and cups.',
      tryThis: 'Hold your thumb up near a bright window and see if your lines make a loop, an arch, or a swirl.'
    },
    {
      id: 'e_geo_australia', level: 'easy', theme: 'geo', media: 'map', map: { lat: -25, lon: 134, zoom: 2.1, pin: [-25.3, 131.0], label: 'Australia' }, chip: 'Australia',
      q: 'This big sunny island continent is home to hopping kangaroos and sleepy koalas. Which place is it?',
      opts: ['Australia', 'Africa', 'Europe', 'Greenland'],
      answer: 'Australia',
      clue1: 'Notice it sits all by itself in the southern ocean with water all around it.',
      clue2: 'Its name starts with the sound "Aw-".',
      fact: 'Australia is both a giant island country and its own continent. Kangaroos, koalas, and platypuses live wild nowhere else on Earth.'
    },
    {
      id: 'e_geo_japan', level: 'easy', theme: 'geo', media: 'map', map: { lat: 36, lon: 138, zoom: 3.1, pin: [35.68, 139.76], label: 'Japan' }, chip: 'Japan',
      q: 'This long chain of islands in Asia is where origami paper folding comes from. Which country is it?',
      opts: ['Japan', 'Canada', 'Brazil', 'Spain'],
      answer: 'Japan',
      clue1: 'It is famous for snowy Mount Fuji, fast bullet trains, and pink cherry blossoms.',
      clue2: 'Its name starts with the letter J.',
      fact: 'Japan is made of thousands of islands in the Pacific Ocean. In spring, families gather under blooming pink cherry trees for picnics.'
    },
    {
      id: 'e_geo_africa', level: 'easy', theme: 'geo', media: 'map', map: { lat: 2, lon: 20, zoom: 1.4, pin: [-2.0, 34.0], label: 'Africa' }, chip: 'Africa',
      q: 'Wild giraffes, zebras, and lions roam across this huge continent. Which continent is shown here?',
      opts: ['Africa', 'Antarctica', 'Europe', 'Australia'],
      answer: 'Africa',
      clue1: 'Look at the big golden sandy desert across its top and green forests near its middle.',
      clue2: 'It starts with the letter A and is the second-biggest continent on Earth.',
      fact: 'Africa has the world\'s hottest big desert, the Sahara, along with grassy savannas where elephants, lions, and giraffes live.'
    },
    {
      id: 'e_his_trike', level: 'easy', theme: 'history', media: 'photo', img: 'img/triceratops.jpg', cap: 'Fossil skeleton of a horned Triceratops', chip: 'Three horns',
      q: 'Look closely at this Triceratops skeleton from long ago. How many horns grew on its head?',
      opts: ['Three horns', 'One horn', 'Six horns', 'Zero horns'],
      answer: 'Three horns',
      clue1: 'Count two long horns above its eyes plus one short horn right on its nose.',
      clue2: 'The start of its name, "tri-", means three — just like a three-wheeled tricycle.',
      fact: 'Triceratops used its three sharp horns and wide bony shield to protect itself from hungry predators like T. rex — and it ate only plants.'
    },
    {
      id: 'e_his_mammoth', level: 'easy', theme: 'history', media: 'photo', img: 'img/woolly_mammoth.jpg', cap: 'Skeleton of a giant furry woolly mammoth with curved tusks', chip: 'Elephants',
      q: 'Woolly mammoths lived during the snowy Ice Age. Which living animal looks like their closest cousin?',
      opts: ['Elephants', 'Giraffes', 'Penguins', 'Dolphins'],
      answer: 'Elephants',
      clue1: 'Look at its giant curved tusks, long trunk, and huge round feet.',
      clue2: 'It looked just like an elephant wearing a super-thick shaggy fur coat.',
      fact: 'Woolly mammoths had furry coats and tiny ears to keep warm in freezing Ice Age snow. Asian elephants are their closest living relatives.'
    },
    {
      id: 'e_his_lascaux', level: 'easy', theme: 'history', media: 'photo', img: 'img/lascaux_cave.jpg', cap: 'Ancient animal paintings inside Lascaux cave in France', chip: 'Wild animals',
      q: 'Long before paper existed, people painted inside dark caves in France. What did they paint here?',
      opts: ['Wild animals', 'Race cars', 'Tall castles', 'Big rockets'],
      answer: 'Wild animals',
      clue1: 'Look closely at the rocky wall — you can spot horns, hooves, and shaggy bodies.',
      clue2: 'Ancient artists used crushed red and black dirt to draw horses, deer, and wild bulls.',
      fact: 'Inside the Lascaux cave in France, artists painted over 600 animals about 17,000 years ago, working by the glowing light of little stone lamps.'
    },
    {
      id: 'e_art_piano', level: 'easy', theme: 'art', media: 'photo', img: 'img/piano_keys.jpg', cap: 'White and black keys on a piano keyboard', chip: 'White and black',
      q: 'Look closely at these piano keys. What two colors are the keys on a classic piano?',
      opts: ['White and black', 'Red and blue', 'Green and gold', 'Pink and brown'],
      answer: 'White and black',
      clue1: 'The longer bottom keys are one color, and the shorter raised keys are another.',
      clue2: 'They match the exact same two colors as a zebra\'s stripes or a panda.',
      fact: 'A full piano has 88 keys — 52 white keys and 36 black keys. Keys on the left play deep booming sounds, and keys on the right play high sparkly sounds.',
      tryThis: 'Hum the lowest booming sound you can make, then slide your voice up to the highest squeaky sound.'
    },
    {
      id: 'e_art_braille', level: 'easy', theme: 'art', media: 'photo', img: 'img/braille.jpg', cap: 'Fingertip reading raised Braille dots on a page', chip: 'Fingers',
      q: 'Braille uses tiny bumpy dots pressed into paper so blind people can read books. How do they read it?',
      opts: ['Fingers', 'Flashlight', 'Elbows', 'Whistle'],
      answer: 'Fingers',
      clue1: 'You can even feel these raised bumpy dots on elevator buttons when you close your eyes.',
      clue2: 'Instead of looking at ink, readers gently feel the patterns of raised bumps.',
      fact: 'Braille was invented by a clever boy named Louis Braille in France when he was only 15 years old. Every letter is made from a tiny grid of up to six raised dots.',
      tryThis: 'Close your eyes and feel a coin or an elevator button with your fingertip to see how much detail your fingers notice.'
    },
    {
      id: 'e_art_flamingo', level: 'easy', theme: 'art', media: 'photo', img: 'img/flamingo.jpg', cap: 'Two pale pink flamingos standing gracefully in shallow water', chip: 'Pink',
      q: 'Baby flamingos hatch out fluffy gray and white. What bright color do they turn from their food?',
      opts: ['Pink', 'Green', 'Purple', 'Yellow'],
      answer: 'Pink',
      clue1: 'They eat tiny shrimp and algae full of warm rosy-orange color.',
      clue2: 'It is the cheerful color of cotton candy and strawberry ice cream.',
      fact: 'Flamingos really are what they eat. Natural pigments in tiny brine shrimp slowly tint their feathers bright pink or coral.'
    },
    {
      id: 'e_wrd_odd_bug', level: 'easy', theme: 'words', media: 'photo', img: 'img/sea_turtle.jpg', cap: 'Green sea turtle swimming in bright blue water', chip: 'Elephant',
      q: 'Odd one out: three of these animals live in the ocean. Which one does NOT belong?',
      opts: ['Elephant', 'Sea turtle', 'Dolphin', 'Shark'],
      answer: 'Elephant',
      clue1: 'Sharks, dolphins, and sea turtles all swim through salty ocean water.',
      clue2: 'The odd one out is huge, gray, and walks on dry land with a long trunk.',
      fact: 'Green sea turtles spend almost their entire lives swimming in warm oceans, using their wide front flippers like underwater wings.'
    },
    {
      id: 'e_wrd_moon', level: 'easy', theme: 'words', media: 'svg', svg: 'moon_phases', cap: 'Moon shapes from New Moon to Full Moon', chip: 'Crescent',
      q: 'Sometimes the glowing Moon looks like a thin curved smile or a banana slice. What is that shape called?',
      opts: ['Crescent', 'Square', 'Triangle', 'Cube'],
      answer: 'Crescent',
      clue1: 'Look at the second Moon in the picture — only a slim curved sliver is lit up.',
      clue2: 'The word starts with "cres-" and also gives its shape to a buttery croissant roll.',
      fact: 'The Moon does not really shrink or grow — as it circles Earth, we simply see more or less of the side lit up by the Sun.'
    },
    {
      id: 'e_wrd_matter', level: 'easy', theme: 'words', media: 'svg', svg: 'states_matter', cap: 'Three states of matter: solid, liquid, and gas', chip: 'Liquid',
      q: 'An ice cube is a hard solid. When it melts into a splashy puddle you can pour, what is it?',
      opts: ['Liquid', 'Rock', 'Cloud', 'Shadow'],
      answer: 'Liquid',
      clue1: 'Milk, orange juice, and rain are all in this pourable group.',
      clue2: 'The three states of matter are solid, gas, and one word starting with L.',
      fact: 'Water is special because we see it in all three states right in our kitchen: solid ice, liquid water, and invisible water-vapor gas.'
    },
    {
      id: 'e_wrd_shark', level: 'easy', theme: 'words', media: 'photo', img: 'img/shark.jpg', cap: 'Reef sharks gliding through clear ocean water', chip: 'New tooth grows',
      q: 'When a shark loses a sharp tooth while biting its dinner, what happens next?',
      opts: ['A new one grows', 'It drinks soup', 'It gets a cap', 'It stops eating'],
      answer: 'A new one grows',
      clue1: 'Kids lose their baby teeth just once, while sharks have a whole backup conveyor belt inside their mouth.',
      clue2: 'A fresh tooth slides right forward to take the empty spot.',
      fact: 'Some sharks grow and lose more than 20,000 teeth during their whole life — a brand-new tooth can move forward in just days or weeks.'
    },

    // --- Medium Expansion (+10 -> 60 total: +2 Ani, +2 Nat, +2 Sci, +1 Geo, +1 His, +1 Art, +1 Wrd) ---
    {
      id: 'm_ani_dolphin', level: 'medium', theme: 'animals', media: 'photo', img: 'img/dolphin.jpg', cap: 'Bottlenose dolphin swimming near the ocean surface', chip: 'Bouncing sound clicks',
      q: 'In murky ocean water where it is hard to see, how do dolphins pinpoint hidden fish nearby?',
      opts: ['Bouncing sound clicks', 'Flashing bright eye beams', 'Smelling bubbles from miles', 'Tapping the sandy seabed'],
      answer: 'Bouncing sound clicks',
      clue1: 'Bats use this exact same trick — called echolocation — while hunting mosquitoes in the dark.',
      clue2: 'The dolphin listens to echoes bouncing right back off the fish to map their exact distance and shape.',
      fact: 'A dolphin sends out hundreds of rapid clicks per second and reads the returning echoes to locate a fish the size of a golf ball from a football field away.'
    },
    {
      id: 'm_ani_kangaroo', level: 'medium', theme: 'animals', media: 'photo', img: 'img/kangaroo.jpg', cap: 'Red kangaroo standing on its powerful hind legs', chip: 'Walk backward',
      q: 'Australia put a kangaroo and an emu on its official coat of arms for a playful reason: neither animal can easily do what?',
      opts: ['Walk backward', 'Swim in water', 'Sleep lying down', 'Jump over logs'],
      answer: 'Walk backward',
      clue1: 'Australia chose them to symbolize a country that is always moving forward.',
      clue2: 'Their big heavy tail and long hopping feet work like a tripod built only for forward leaps.',
      fact: 'Because of their bulky muscular tail and forward-facing hind feet, kangaroos cannot walk backward easily — yet they can bound forward over 25 feet in a single leap.',
      tryThis: 'Stand with your feet together and see how far you can hop forward in one big jump, then imagine a kangaroo leaping 25 feet — about two parking spaces.'
    },
    {
      id: 'm_nat_iceberg', level: 'medium', theme: 'nature', media: 'photo', img: 'img/glacier.jpg', cap: 'Iceberg showing the huge submerged mass beneath the surface', chip: 'About 90% underwater',
      q: 'When sailors spot a giant iceberg floating in the ocean, roughly how much of it is actually hidden UNDERWATER?',
      opts: ['90%', '10%', '30%', '50%'],
      answer: '90%',
      clue1: 'Pure ice is only a tiny bit less dense than salty seawater, so almost all of it sinks just below the surface.',
      clue2: 'That is why people say "just the tip of the iceberg" — only about one-tenth sticks up into the air.',
      fact: 'Roughly 90% of a floating iceberg hides beneath the waves because freshwater ice has about 90% the density of cold salty seawater.'
    },
    {
      id: 'm_nat_canyon', level: 'medium', theme: 'nature', media: 'photo', img: 'img/grand_canyon.jpg', cap: 'Horizontal rock layers exposed along Grand Canyon cliffs', chip: 'Bottom',
      q: 'The Grand Canyon\'s colorful cliffs look like a giant layered cake of rock. Where do geologists find the OLDEST rock layers?',
      opts: ['Bottom', 'Top', 'Middle', 'Random spots'],
      answer: 'Bottom',
      clue1: 'Think about stacking pancakes on a plate or piling dirty laundry in a basket over a week.',
      clue2: 'The first layer laid down stays underneath every newer layer piled on top of it.',
      fact: 'The rocks at the top rim of the Grand Canyon are about 270 million years old, while the dark rocks down along the river at the bottom are nearly 2 billion years old.'
    },
    {
      id: 'm_sci_moon_drop', level: 'medium', theme: 'science', media: 'photo', img: 'img/full_moon.jpg', cap: 'Airless surface of the Moon photographed from Earth', darkFit: true, chip: 'They hit together',
      q: 'Predict what happened in 1971 when an Apollo 15 astronaut dropped a heavy hammer and a tiny feather at the same time on the Moon.',
      opts: ['They hit the ground together', 'The hammer hit way first', 'The feather floated into space', 'Both bounced ten feet high'],
      answer: 'They hit the ground together',
      clue1: 'On Earth, air pushes up against a wide fluffy feather and slows it down like a parachute.',
      clue2: 'The Moon has NO air at all — so gravity pulls both objects at the exact same rate.',
      fact: 'Galileo predicted this over 380 years earlier, and astronaut David Scott proved it on live TV in 1971: without air resistance, a hammer and a falcon feather hit the Moon\'s dust at the exact same instant.'
    },
    {
      id: 'm_sci_illusion', level: 'medium', theme: 'science', media: 'svg', svg: 'ebbinghaus', cap: 'Ebbinghaus optical illusion: both orange circles are identical', chip: 'Exact same size',
      q: 'Look closely at the two bright orange circles in this picture. How do their actual sizes compare?',
      opts: ['They are the exact same size', 'The right one is much bigger', 'The left one is slightly bigger', 'The right one is twice as wide'],
      answer: 'They are the exact same size',
      clue1: 'Your eyes judge size by comparing an object against its immediate neighbors.',
      clue2: 'Big gray circles make the left orange dot look tiny, even though nothing actually changed.',
      fact: 'This famous brain trick is called the Ebbinghaus illusion. Both orange circles have the exact same diameter — your brain just shrinks or stretches them based on the surrounding dots.',
      tryThis: 'Curl your fingers to peek at just the left orange circle, then just the right one, hiding the gray dots around them.'
    },
    {
      id: 'm_geo_chichen', level: 'medium', theme: 'geo', media: 'photo', img: 'img/chichen_itza.jpg', cap: 'El Castillo stepped pyramid at Chichen Itza in Mexico', chip: 'Mexico',
      q: 'This giant stepped stone pyramid called Chichen Itza was built by the ancient Maya people. Which country is it in?',
      opts: ['Mexico', 'Egypt', 'Italy', 'Japan'],
      answer: 'Mexico',
      clue1: 'Unlike Egypt\'s smooth-sided pyramids, this flat-topped pyramid sits in North America just south of the United States.',
      clue2: 'It sits on the sunny Yucatán Peninsula in a country starting with M.',
      fact: 'The Maya built Chichen Itza over 1,000 years ago in Mexico. Its four staircases of 91 steps plus the top platform add up to 365 — one for every day of the year.'
    },
    {
      id: 'm_his_braille', level: 'medium', theme: 'history', media: 'photo', img: 'img/braille.jpg', cap: 'Raised Braille dot cells read by fingertips', chip: '15-year-old boy',
      q: 'The Braille raised-dot alphabet lets millions of blind people read books and music. Who invented it in France in 1824?',
      opts: ['15-year-old student', 'Famous French king', 'Ship\'s mapmaker', 'Retired clockmaker'],
      answer: '15-year-old student',
      clue1: 'He lost his sight in a childhood accident and was inspired by a bumpy "night writing" code used by soldiers.',
      clue2: 'His name was Louis Braille — and he was still a teenager at the Royal Institute for Blind Youth.',
      fact: 'Louis Braille simplified a bulky 12-dot military code into a neat 6-dot rectangle at age 15 so a single fingertip could feel an entire letter in one quick touch.'
    },
    {
      id: 'm_art_balloon', level: 'medium', theme: 'art', media: 'photo', img: 'img/hot_air_balloon.jpg', cap: 'Colorful hot-air balloon drifting through the sky', chip: 'Sheep, duck, rooster',
      q: 'In 1783 in France, before any human dared ride in the first hot-air balloon, King Louis XVI watched three surprise passengers go up first. Who were they?',
      opts: ['Sheep, duck, and rooster', 'Cat, dog, and goldfish', 'Horse, pig, and pigeon', 'Fox, rabbit, and frog'],
      answer: 'Sheep, duck, and rooster',
      clue1: 'They were three ordinary barnyard animals chosen to test whether living creatures could breathe high up in the sky.',
      clue2: 'One flew naturally (duck), one crowed on the ground (rooster), and one was a woolly mammal (sheep).',
      fact: 'Built by the Montgolfier brothers, the 1783 balloon carried a sheep, a duck, and a rooster nearly two miles across the sky — and all three landed safely without a scratch.'
    },
    {
      id: 'm_wrd_odd_mammal', level: 'medium', theme: 'words', media: 'photo', img: 'img/archaeopteryx.jpg', cap: 'Berlin fossil specimen of feathered Archaeopteryx', chip: 'Penguin (it is a bird)',
      q: 'Odd one out: three of these animals are warm-blooded mammals that nurse their babies with milk. Which one is NOT a mammal?',
      opts: ['Penguin', 'Dolphin', 'Fruit bat', 'Blue whale'],
      answer: 'Penguin',
      clue1: 'Do not be fooled by wings or flippers — bats fly and whales swim, yet both are mammals with lungs and milk.',
      clue2: 'The odd one out has feathers and hatches from an egg.',
      fact: 'Penguins are flightless birds, while bats are the only mammals capable of true powered flight and whales and dolphins are ocean-dwelling mammals.'
    },

    // --- Hard Expansion (+25 -> 60 total: +4 Ani, +4 Nat, +4 Sci, +2 Geo, +3 His, +3 Art, +5 Wrd; 13 five-option) ---
    {
      id: 'h_ani_shark', level: 'hard', theme: 'animals', media: 'photo', img: 'img/shark.jpg', cap: 'Reef sharks swimming over an ocean shelf', chip: 'Soft cartilage',
      q: 'Unlike humans, dogs, or tuna, a shark does not have a single true bone inside its body. What flexible tissue forms its skeleton instead?',
      opts: ['Cartilage', 'Chitin', 'Enamel', 'Keratin', 'Cellulose'],
      answer: 'Cartilage',
      clue1: 'It is much lighter and bendier than bone, helping sharks turn sharply and save energy while swimming.',
      clue2: 'You already have the exact same bouncy tissue inside the tip of your own nose and your outer ears.',
      fact: 'A shark\'s skeleton is made entirely of flexible cartilage, which rarely turns into hard rock fossils — so fossilized shark teeth are far more common than full skeletons.',
      tryThis: 'Gently wiggle the tip of your nose or the top of your ear. That bendy material is cartilage.'
    },
    {
      id: 'h_ani_turtle', level: 'hard', theme: 'animals', media: 'photo', img: 'img/sea_turtle.jpg', cap: 'Green sea turtle gliding across clear reef water', chip: 'Earth\'s magnetic field',
      q: 'After swimming thousands of miles across the open ocean for decades, female sea turtles return to lay eggs on the exact same beach where they hatched. How do they navigate?',
      opts: ['Sensing Earth\'s magnetic field', 'Following painted ocean buoys', 'Smelling dry beach umbrellas', 'Listening to seagulls from afar', 'Tracking underwater moon shadows'],
      answer: 'Sensing Earth\'s magnetic field',
      clue1: 'Every coastline on Earth has its own unique invisible magnetic fingerprint — almost like a built-in GPS coordinate.',
      clue2: 'Migrating birds, salmon, and monarch butterflies also share this natural compass sense.',
      fact: 'Sea turtles can detect both the angle and strength of Earth\'s magnetic field, allowing them to remember the magnetic signature of their home beach decades after hatching.'
    },
    {
      id: 'h_ani_panda', level: 'hard', theme: 'animals', media: 'photo', img: 'img/panda.jpg', cap: 'Giant panda walking through lush forest', chip: 'Wrist bone thumb',
      q: 'Giant pandas belong to the bear family and have five regular clawed fingers, yet they grip slippery bamboo stalks tightly with a clever sixth "thumb". What is it really?',
      opts: ['Enlarged wrist bone', 'Hardened clump of fur', 'Extra curved toenail', 'Stiff flap of tongue'],
      answer: 'Enlarged wrist bone',
      clue1: 'True primates like humans have an opposable finger bone; pandas repurposed a tiny bone right at the base of the hand.',
      clue2: 'Scientists call this radial sesamoid bone a "pseudo-thumb" because it acts just like a thumb without being a finger.',
      fact: 'A giant panda\'s "false thumb" is an enlarged wrist bone that presses against its paw pad so it can peel bamboo shoots neatly while sitting.'
    },
    {
      id: 'h_ani_sharks_trees', level: 'hard', theme: 'animals', media: 'svg', svg: 'timeline_bar', cap: 'Timeline comparing ancient sharks, trees, dinosaurs, and Saturn\'s rings', chip: 'Sharks (~400M yrs)',
      q: 'Time-travel matchup: which of these appeared on Earth FIRST, over 400 million years ago?',
      opts: ['Sharks', 'Tall forest trees', 'Dinosaurs', 'Flowering plants', 'North Star Polaris'],
      answer: 'Sharks',
      clue1: 'Early tree forests first took root around 350 to 385 million years ago — and dinosaurs arrived around 230 million years ago.',
      clue2: 'Ancient ocean predators with cartilage skeletons were already cruising the seas before land had leafy forests.',
      fact: 'Sharks have existed for roughly 400 to 450 million years, surviving four mass extinctions — making them older than trees, dinosaurs, and probably even Saturn\'s bright rings.'
    },
    {
      id: 'h_nat_vent', level: 'hard', theme: 'nature', media: 'photo', img: 'img/hydrothermal_vent.jpg', cap: 'Deep-sea hydrothermal vent releasing mineral-rich water', chip: 'Chemicals from vents',
      q: 'Miles beneath the ocean surface where ZERO sunlight ever reaches, giant tube worms and white crabs thrive around hot hydrothermal vents. What powers their food web instead of sunlight?',
      opts: ['Chemical energy in vent water', 'Moonlight filtered by seaweed', 'Heat from swimming blue whales', 'Electricity from surface storms', 'Glowing dust from falling stars'],
      answer: 'Chemical energy in vent water',
      clue1: 'Plants on land run photosynthesis using sunlight; microbes here run "chemosynthesis" inside pitch darkness.',
      clue2: 'Bacteria convert superheated sulfur-rich minerals pouring from Earth\'s crust into food.',
      fact: 'Discovered in 1977 near the Galápagos, hydrothermal vents proved life does not require sunlight at all — making scientists excited about searching ocean moons like Europa and Enceladus.'
    },
    {
      id: 'h_nat_tornado', level: 'hard', theme: 'nature', media: 'photo', img: 'img/tornado.jpg', cap: 'Tornado funnel descending from a supercell thunderstorm', chip: 'Enhanced Fujita scale',
      q: 'Earthquakes are measured by magnitude and hurricanes by Categories 1 to 5. What scale ranks tornado damage from EF0 up to EF5?',
      opts: ['Enhanced Fujita scale', 'Mohs hardness scale', 'Beaufort wind scale', 'Richter shock scale', 'Kelvin heat scale'],
      answer: 'Enhanced Fujita scale',
      clue1: 'It was created by Japanese-American storm scientist Ted Fujita in 1971 and updated in 2007.',
      clue2: 'Its initials "EF" stand right at the front of the name.',
      fact: 'Because tornadoes are too fierce and short-lived to stick wind gauges inside every funnel, meteorologists rate them from EF0 to EF5 by inspecting the damage left behind.'
    },
    {
      id: 'h_nat_maunakea', level: 'hard', theme: 'nature', media: 'photo', img: 'img/mauna_kea.jpg', cap: 'Summit of Mauna Kea rising above clouds in Hawaii', chip: 'Thin, dry, steady air',
      q: 'Astronomers from around the world built giant telescopes atop Hawaii\'s Mauna Kea at nearly 14,000 feet elevation. What makes the summit so great for stargazing?',
      opts: ['Thin, dry air above clouds', 'It sits closer to planet Mars', 'Warm ocean fog cleans lenses', 'It stays dark all 24 hours'],
      answer: 'Thin, dry air above clouds',
      clue1: 'Starlight twinkles and blurs when it passes through thick, bumpy, humid air.',
      clue2: 'Rising above roughly 40% of Earth\'s atmosphere puts the telescopes above most clouds and water vapor.',
      fact: 'Mauna Kea is also deeply sacred in Native Hawaiian culture. Its high, isolated peak surrounded by calm ocean sits above about 40% of Earth\'s atmosphere and 90% of its water vapor.'
    },
    {
      id: 'h_nat_glacier_blue', level: 'hard', theme: 'nature', media: 'photo', img: 'img/glacier.jpg', cap: 'Deep blue tint inside tightly packed glacial ice', chip: 'Absorbs red light',
      q: 'A handful of crushed snow looks bright white, yet dense ancient glacier ice glows vivid blue. Why?',
      opts: ['Dense ice absorbs red light', 'Blue ocean salt dyes the ice', 'Algae paint the frozen blocks', 'Air bubbles trap purple rays'],
      answer: 'Dense ice absorbs red light',
      clue1: 'Fluffy snow traps lots of air bubbles that scatter every color of sunlight equally, producing white.',
      clue2: 'When snow gets squeezed for centuries, the air escapes — leaving pure ice that soaks up red and yellow light while reflecting blue.',
      fact: 'Pure ice molecules absorb longer red wavelengths of light far more than short blue wavelengths. Only when ice is thick, old, and bubble-free does that rich blue glow appear.'
    },
    {
      id: 'h_sci_jwst', level: 'hard', theme: 'science', media: 'photo', img: 'img/jwst.jpg', cap: 'Gold-coated hexagonal mirrors of the James Webb Space Telescope', darkFit: true, chip: 'Infrared light',
      q: 'Unlike the Hubble telescope, the James Webb Space Telescope has 18 gold-coated hexagonal mirrors designed mainly to capture what invisible kind of light?',
      opts: ['Infrared light', 'Radio static', 'X-ray bursts', 'Sound waves', 'Gamma flares'],
      answer: 'Infrared light',
      clue1: 'We feel this wavelength on Earth as warmth — and it slips right through thick clouds of dusty newborn stars.',
      clue2: 'Because gold reflects this light far better than silver or aluminum, the mirrors got a razor-thin coat of pure gold.',
      fact: 'Launched in 2021, the James Webb telescope sits about a million miles from Earth behind a tennis-court-sized sunshield. Its 18 gold-coated mirrors use less gold than the weight of a single golf ball.'
    },
    {
      id: 'h_sci_stapes', level: 'hard', theme: 'science', media: 'svg', svg: 'skeleton', cap: 'Human skeleton containing 206 bones', chip: 'Inside your ear',
      q: 'Your longest bone (the femur) is in your thigh. Where in your body do you find the tiniest bone — the stapes, no bigger than a grain of rice?',
      opts: ['Middle ear', 'Tip of pinky finger', 'Big left toe', 'Behind the kneecap', 'Under a front tooth'],
      answer: 'Middle ear',
      clue1: 'It works alongside two other tiny bones — the hammer and anvil — to pass delicate vibrations inward.',
      clue2: 'Without this rice-sized bone, your brain could not pick up spoken words or music.',
      fact: 'Shaped like a tiny horse-riding stirrup, the stapes is only about 3 millimeters long. It is one of the very few bones already full-grown at the size it will be as an adult.'
    },
    {
      id: 'h_sci_eye', level: 'hard', theme: 'science', media: 'photo', img: 'img/human_eye.jpg', cap: 'Clear front cornea and colorful iris of a human eye', chip: 'No blood vessels',
      q: 'The cornea is the clear curved window at the very front of your eye. What is uniquely missing from healthy corneal tissue so your vision stays crystal clear?',
      opts: ['Blood vessels', 'Living cells', 'Water drops', 'Tiny nerves'],
      answer: 'Blood vessels',
      clue1: 'If red tubes ran straight across the front lens of your eye, they would cast blurry shadows over everything you see.',
      clue2: 'Instead of getting oxygen from blood, the cornea absorbs oxygen straight from the air and from your tears.',
      fact: 'The cornea is one of the only living tissues in the human body with zero blood vessels. That is why it stays completely transparent like glass.'
    },
    {
      id: 'h_sci_sky', level: 'hard', theme: 'science', media: 'photo', img: 'img/hot_air_balloon.jpg', cap: 'Balloon floating against a clear daytime blue sky', chip: 'Air scatters blue light',
      q: 'Why does Earth\'s daytime sky look bright blue instead of pitch black like on the Moon?',
      opts: ['Air scatters short blue waves', 'Blue ocean water reflects upward', 'Blue nitrogen gas glows softly', 'Oxygen turns blue in sunlight', 'Ice crystals tint the clouds'],
      answer: 'Air scatters short blue waves',
      clue1: 'White sunlight is made of every rainbow color, each traveling as a different wave length.',
      clue2: 'Short, choppy blue waves bounce off tiny air molecules in every direction far more easily than long red waves.',
      fact: 'This effect is called Rayleigh scattering. At sunset, sunlight travels through far more atmosphere, scattering away the blue light and leaving dramatic reds and oranges behind.'
    },
    {
      id: 'h_geo_deadsea', level: 'hard', theme: 'geo', media: 'map', map: { lat: 31.5, lon: 35.5, zoom: 5.0, pin: [31.5, 35.5], label: 'The Dead Sea' }, chip: 'Dead Sea',
      q: 'Sitting over 1,400 feet below sea level between Jordan and Israel, this lake is nearly ten times saltier than the ocean — so swimmers bob like corks. What is it?',
      opts: ['Dead Sea', 'Red Sea', 'Caspian Sea', 'Black Sea', 'Aral Sea'],
      answer: 'Dead Sea',
      clue1: 'Its water is so extraordinarily salty that almost no fish or water plants can survive inside it — giving it its dramatic name.',
      clue2: 'The Jordan River flows into it, and because it has no outlet, desert heat evaporates the water and leaves the salt behind.',
      fact: 'Its shore is the lowest land elevation on Earth. Because salty water is much denser than fresh water, you can float effortlessly on your back and read a book without sinking.'
    },
    {
      id: 'h_geo_bering', level: 'hard', theme: 'geo', media: 'map', map: { lat: 65.5, lon: -162, zoom: 3.1, pin: [65.7, -168.5], label: 'Bering Strait' }, chip: 'Russia and Alaska',
      q: 'Only about 53 miles of icy water separate two giant continents across the Bering Strait. Which two lands nearly touch here?',
      opts: ['Russia and Alaska', 'Canada and Greenland', 'Norway and Iceland', 'Japan and Korea', 'Chile and Antarctica'],
      answer: 'Russia and Alaska',
      clue1: 'During the last Ice Age, lower sea levels turned this shallow strait into a grassy land bridge crossed by mammoths and early humans.',
      clue2: 'Two tiny islands in the middle — Big and Little Diomede — sit barely 2.4 miles apart across the International Date Line.',
      fact: 'The International Date Line slices right between Russia\'s Big Diomede Island and Alaska\'s Little Diomede Island — nicknamed "Tomorrow Island" and "Yesterday Island" because their clocks sit 21 hours apart.'
    },
    {
      id: 'h_his_aqueduct', level: 'hard', theme: 'history', media: 'photo', img: 'img/roman_aqueduct.jpg', cap: 'Pont du Gard, a three-tier Roman stone aqueduct in southern France', chip: 'Gentle downhill gravity',
      q: 'Two thousand years ago, ancient Roman engineers built towering stone aqueducts like the Pont du Gard to carry fresh spring water miles into cities. What moved the water with zero electric pumps?',
      opts: ['Tiny downhill gravity slope', 'Giant wooden paddle wheels', 'Teams of horses pulling buckets', 'Sails catching valley breezes'],
      answer: 'Tiny downhill gravity slope',
      clue1: 'The entire channel tilted downward by only a few inches per mile — like the gentlest waterslide imaginable.',
      clue2: 'Too flat and the water would sit still; too steep and it would burst through the stone channels.',
      fact: 'Roman surveyors used weighted plumb lines and water-leveling tools to build the 31-mile Nîmes aqueduct dropping only about 40 feet across its entire length — powered purely by gravity.'
    },
    {
      id: 'h_his_curie', level: 'hard', theme: 'history', media: 'photo', img: 'img/dna.jpg', cap: 'Scientific laboratory microscope', chip: 'Marie Curie',
      q: 'Who became the very first person in history to win TWO Nobel Prizes — and remains the only person ever to win in two different sciences (Physics and Chemistry)?',
      opts: ['Marie Curie', 'Albert Einstein', 'Isaac Newton', 'Rosalind Franklin', 'Charles Darwin'],
      answer: 'Marie Curie',
      clue1: 'Born in Poland, she moved to Paris and discovered two radioactive elements: polonium (named after Poland) and radium.',
      clue2: 'She also invented mobile X-ray vans during World War I to help doctors treat injured soldiers.',
      fact: 'Marie Curie won the Nobel Prize in Physics in 1903 and Chemistry in 1911. Her lab notebooks in France are still stored in lead-lined boxes because of lingering radioactivity.'
    },
    {
      id: 'h_his_cacao', level: 'hard', theme: 'history', media: 'photo', img: 'img/cacao.jpg', cap: 'Cacao pods harvested in the tropics', chip: 'Spicy bitter drink',
      q: 'Long before sweet milk chocolate bars existed, how did the ancient Maya and Aztec people enjoy cacao beans?',
      opts: ['Frothy spicy bitter drink', 'Baked inside frosted sugar cakes', 'Frozen into creamy ice pops', 'Spread as jam on wheat toast'],
      answer: 'Frothy spicy bitter drink',
      clue1: 'They had no refined cane sugar or dairy cows — instead they mixed roasted cacao with chili peppers, vanilla, and cornmeal.',
      clue2: 'Aztec rulers valued cacao beans so highly they even used whole beans as everyday money.',
      fact: 'The Aztec word "xocolatl" (bitter water) gave us the word chocolate. Only after Spanish ships brought cacao to Europe in the 1500s did people begin adding sugar and later milk.'
    },
    {
      id: 'h_art_lascaux', level: 'hard', theme: 'art', media: 'photo', img: 'img/lascaux_cave.jpg', cap: 'Paleolithic horse and bull paintings at Lascaux, France', chip: 'Four teenage boys',
      q: 'In 1940, the famous 17,000-year-old cave paintings at Lascaux, France were discovered completely by accident — by whom?',
      opts: ['Four teenagers and their dog', 'Team of museum divers', 'Airplane pilot landing nearby', 'Famous French painter'],
      answer: 'Four teenagers and their dog',
      clue1: 'Their dog Robot sniffed out a narrow hole left by an uprooted pine tree while exploring the woods.',
      clue2: 'Squeezing down the shaft with a lantern, they stumbled into a hidden gallery of Ice Age bulls and horses.',
      fact: 'Today the real Lascaux cave is closed to the public because visitors\' warm breath caused mold that damaged the ancient art — so guests walk through an exact full-size replica instead.'
    },
    {
      id: 'h_art_piano', level: 'hard', theme: 'art', media: 'photo', img: 'img/piano_keys.jpg', cap: 'Close-up of standard piano keys', chip: '88 keys',
      q: 'A standard modern grand or upright piano spans just over seven full octaves. How many total keys (white and black combined) does it have?',
      opts: ['88 keys', '64 keys', '72 keys', '100 keys', '52 keys'],
      answer: '88 keys',
      clue1: 'There are 52 white keys and 36 raised black keys.',
      clue2: 'Add 52 plus 36 together to get a number with two matching digits.',
      fact: 'Early pianos had only around 60 keys. Builders expanded to 88 keys in the late 1800s so composers like Liszt and Rachmaninoff could write booming lows and sparkling highs.'
    },
    {
      id: 'h_art_chichen', level: 'hard', theme: 'art', media: 'photo', img: 'img/chichen_itza.jpg', cap: 'Stepped stone pyramid of El Castillo at Chichen Itza', chip: 'Zero',
      q: 'Alongside carving grand pyramids like Chichen Itza, ancient Maya mathematicians independently invented a crucial number symbol shaped like an empty shell. Which number?',
      opts: ['Zero', 'One million', 'Negative ten', 'Pi (3.14)', 'Infinity'],
      answer: 'Zero',
      clue1: 'Without this placeholder, it is hard to tell the difference between 15, 105, and 1,050.',
      clue2: 'Roman numerals never had a symbol for it — representing "nothing".',
      fact: 'Both ancient India and the ancient Maya independently invented zero as a placeholder digit. Maya zero was drawn as an elegant oval shell inside their base-20 counting system.'
    },
    {
      id: 'h_wrd_trike', level: 'hard', theme: 'words', media: 'photo', img: 'img/triceratops.jpg', cap: 'Three-horned skull and frill of Triceratops', chip: 'Three-horned face',
      q: 'Break the dinosaur name "Triceratops" into its three ancient Greek roots: "tri-" (three), "keras" (horn), and "ops" (face). What does it literally mean?',
      opts: ['Three-horned face', 'Three-toed runner', 'Triple-spiked tail', 'Three-plated armor'],
      answer: 'Three-horned face',
      clue1: 'Put the three translated pieces straight together in order: three + horn + face.',
      clue2: 'The same root "ops" (eye or face) shows up in "Cyclops" — a one-eyed giant.',
      fact: 'Greek roots unlock tons of dinosaur names: Stegosaurus means "roofed lizard", Velociraptor means "swift thief", and Triceratops means "three-horned face".'
    },
    {
      id: 'h_wrd_scale', level: 'hard', theme: 'words', media: 'svg', svg: 'scale_compare', cap: 'Comparing the width of Pluto against the continent of Australia', chip: 'Australia (~2,500 mi)',
      q: 'Surprise size matchup: which is wider straight across from one side to the other — dwarf planet Pluto or the country of Australia?',
      opts: ['Australia is much wider', 'Pluto is five times wider', 'Pluto is slightly wider', 'They are the exact same'],
      answer: 'Australia is much wider',
      clue1: 'Australia stretches roughly 2,500 miles wide from its western coast to its eastern coast.',
      clue2: 'Pluto\'s entire diameter is only about 1,477 miles — smaller than Earth\'s Moon too.',
      fact: 'Australia is roughly 1,000 miles wider than the entire dwarf planet Pluto. In fact, Russia\'s land area alone is nearly as big as Pluto\'s entire surface.'
    },
    {
      id: 'h_wrd_echo', level: 'hard', theme: 'words', media: 'photo', img: 'img/grand_canyon.jpg', cap: 'Steep rocky walls of the Grand Canyon', chip: 'Bouncing sound waves',
      q: 'Shout "hello!" inside a deep rocky canyon and a moment later you hear your own voice yell back. What causes an echo?',
      opts: ['Sound bouncing off hard rock', 'Wind spinning in tight loops', 'Canyon birds mimicking words', 'Air vibrating underground only'],
      answer: 'Sound bouncing off hard rock',
      clue1: 'Just like a rubber ball bounces back when you throw it at a flat brick wall, sound waves rebound off smooth hard surfaces.',
      clue2: 'Soft rooms with curtains and carpets soak up the sound instead, which is why movie theaters rarely echo.',
      fact: 'To hear a distinct echo, the wall must be at least about 55 feet away — otherwise the reflected sound arrives so fast your brain blends it right into your original shout.',
      tryThis: 'Clap once in a tiled bathroom and once in a bedroom with a bed and rug. Notice how much sharper the bounce sounds off hard tile.'
    },
    {
      id: 'h_wrd_odd_fruit', level: 'hard', theme: 'words', media: 'svg', svg: 'odd_fruit', cap: 'Botanical fruit vs. root vegetable comparison', chip: 'Carrot (root)',
      q: 'Botanical odd one out: scientists define a "fruit" as the seed-carrying part that grows from a flower. Which of these is NOT a fruit to a botanist?',
      opts: ['Carrot', 'Tomato', 'Cucumber', 'Pumpkin', 'Bell pepper'],
      answer: 'Carrot',
      clue1: 'Slice each one open in your kitchen and check which ones hold seeds tucked inside.',
      clue2: 'The odd one out is a crunchy orange taproot that grows underground.',
      fact: 'In grocery stores we group tomatoes, cucumbers, and pumpkins with vegetables, yet to botanists all three are fruits — even a single popcorn kernel is a tiny dry fruit called a caryopsis.'
    },
    {
      id: 'h_wrd_arch', level: 'hard', theme: 'words', media: 'photo', img: 'img/archaeopteryx.jpg', cap: 'Fossil showing both feathers and dinosaur tail/teeth', chip: 'Dinosaurs and birds',
      q: 'Discovered in 1861, Archaeopteryx ("ancient wing") had sharp teeth and a bony tail like a dinosaur, yet detailed feathered wings. It helped show the evolutionary link between what two groups?',
      opts: ['Dinosaurs and birds', 'Fish and amphibians', 'Whales and dolphins', 'Turtles and lizards', 'Sharks and reptiles'],
      answer: 'Dinosaurs and birds',
      clue1: 'Look at the feathered wing impressions preserved in fine limestone alongside its clawed fingers.',
      clue2: 'Today biologists classify all living robins, eagles, and chickens as surviving theropod dinosaurs.',
      fact: 'Archaeopteryx lived about 150 million years ago during the late Jurassic. Its fossil turned up just two years after Charles Darwin published "On the Origin of Species".'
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
      opts: ['Exact same: seven', 'Four times as many', 'Fifty small bones', 'One single flexible bone'],
      answer: 'Exact same: seven',
      clue1: 'Almost every mammal on Earth — from tiny mice to whales — shares the exact same blueprint for neck bone count.',
      clue2: 'Instead of adding extra bones, each giraffe neck vertebra simply grows over 10 inches tall.',
      fact: 'Both humans and giraffes have exactly seven neck vertebrae. Each bone in a giraffe\'s neck is simply stretched to roughly the length of a dinner plate.',
      tryThis: 'Tilt your chin down and gently feel the bumpy bones along the back of your neck. A towering giraffe has the exact same seven.'
    },
    {
      id: 'h_nat_lightning', level: 'hard', theme: 'nature', media: 'photo', img: 'img/lightning.jpg', cap: 'Bright lightning bolts flashing across a storm sky', chip: 'Five times hotter',
      q: 'A bolt of lightning heats the narrow channel of air around it to around 50,000 degrees Fahrenheit. How does that compare to the surface of the Sun?',
      opts: ['Roughly five times hotter', 'Half as hot', 'Nearly the exact same', 'Ten times cooler'],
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
      clue2: 'They fly across Texas and keep heading south into the mountain highlands of the country directly below it.',
      fact: 'Eastern monarchs fly up to 3,000 miles to central Mexico each fall — guided by the Sun\'s position and an internal magnetic compass — taking three to four generations to make the round trip back north.'
    },
    {
      id: 'h_sci_tardigrade', level: 'hard', theme: 'science', media: 'photo', img: 'img/tardigrade.jpg', cap: 'Microscopic tardigrade imaged by an electron microscope', chip: 'Tardigrade survival',
      q: 'Seen under an electron microscope, this microscopic "water bear" (tardigrade) can survive briefly in boiling heat, deep freezing, and even the vacuum of outer space. How?',
      opts: ['Curled into a dry dormant state', 'Protected by a thick iron shell', 'Powered by glowing solar panels', 'Hidden inside a frozen ice bubble'],
      answer: 'Curled into a dry dormant state',
      clue1: 'When its mossy puddle dries up, it squeezes out nearly all the water from its body and slows its metabolism almost to zero.',
      clue2: 'Scientists call this dried-out, paused survival ball a "tun".',
      fact: 'Tardigrades tuck in their eight stubby legs, dry out almost completely, and enter a paused state called cryptobiosis — all inside a body smaller than the period at the end of this sentence. Add a drop of water years later and they wake right back up.'
    },
    {
      id: 'h_sci_liberty', level: 'hard', theme: 'science', media: 'photo', img: 'img/statue_liberty.jpg', cap: 'Green oxidized copper surface of the Statue of Liberty', chip: 'Copper patina',
      q: 'When the Statue of Liberty was dedicated in New York Harbor in 1886, she was shiny reddish-brown like a new penny. Why is she pale green today?',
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
      id: 'h_geo_suez', level: 'hard', theme: 'geo', media: 'map', map: { lat: 29.8, lon: 32.5, zoom: 3.9, pin: [30.45, 32.35], label: 'Suez Canal, Egypt' }, chip: 'Suez Canal',
      q: 'This artificial waterway in Egypt lets ships sail straight between the Mediterranean Sea and the Red Sea without circling all of Africa. What is it called?',
      opts: ['Suez Canal', 'Panama Canal', 'Strait of Hormuz', 'Grand Canal'],
      answer: 'Suez Canal',
      clue1: 'Unlike the Panama Canal, both seas sit at nearly the same height, so ships glide straight through without locks.',
      clue2: 'Opened in 1869, it separates mainland Egypt from the Sinai Peninsula and starts with S.',
      fact: 'Roughly 12% of global seaborne trade passes through the 120-mile Suez Canal each year, shaving thousands of miles off voyages between Europe and Asia.'
    },
    {
      id: 'h_his_stonehenge', level: 'hard', theme: 'history', media: 'photo', img: 'img/stonehenge.jpg', cap: 'Prehistoric stone ring of Stonehenge in England', chip: 'Summer solstice',
      q: 'Built in southern England over 4,000 years ago, the giant stones of Stonehenge are carefully lined up with what yearly sky event?',
      opts: ['Sunrise on the summer solstice', 'Total eclipse of Mars', 'Annual appearance of snow', 'Full moon of October'],
      answer: 'Sunrise on the summer solstice',
      clue1: 'Stand inside the stone circle on the longest day of the year in June and look straight down the main entrance avenue.',
      clue2: 'The Heel Stone lines up directly with the rising Sun on June 21 — the solstice.',
      fact: 'Some of Stonehenge\'s towering sarsen stones weigh over 25 tons, and its smaller bluestones were hauled over 140 miles from Wales. Its axis tracks the midsummer sunrise and midwinter sunset.'
    },
    {
      id: 'h_his_taj', level: 'hard', theme: 'history', media: 'photo', img: 'img/taj_mahal.jpg', cap: 'White marble Taj Mahal and reflecting pool in Agra, India', chip: 'Mughal marble tomb',
      q: 'Completed in Agra, India in the mid-1600s out of gleaming white marble, why did Mughal Emperor Shah Jahan build the Taj Mahal?',
      opts: ['Tomb for his beloved wife', 'Giant fort guarding a river', 'Observatory for tracking stars', 'University for royal scholars'],
      answer: 'Tomb for his beloved wife',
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
      id: 'h_wrd_compass', level: 'hard', theme: 'geo', media: 'svg', svg: 'latitude_globe', cap: 'Horizontal lines of latitude running parallel to the Equator', chip: 'Latitude lines',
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
      opts: ['Shape of its shell', 'Color of its claws', 'Number of its toes', 'Length of its tail'],
      answer: 'Shape of its shell',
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
      opts: ['Eight arms', 'Packed behind its eyes', 'Ringed around its beak', 'Lining its skin mantle'],
      answer: 'Eight arms',
      clue1: 'The central brain sends broad goals like "explore that crevice", while individual limbs solve the fine details themselves.',
      clue2: 'Each limb can taste, touch, grasp, and open a clam shell almost independently.',
      fact: 'Roughly two-thirds of an octopus\'s neurons sit in nerve cords running through its eight arms, giving it a decentralized nervous system where each arm has a mini-brain of its own.'
    },
    {
      id: 'x_nat_trench', level: 'extra', theme: 'nature', media: 'map', map: { lat: 16, lon: 140, zoom: 2.3, pin: [11.35, 142.2], label: 'Mariana Trench' }, chip: 'Mariana Trench',
      q: 'Nearly 36,000 feet deep — deeper than Mount Everest is tall — the Challenger Deep marks the deepest known point in Earth\'s oceans. Which trench holds it?',
      opts: ['Mariana Trench', 'Tonga Trench', 'Puerto Rico Trench', 'Java Trench'],
      answer: 'Mariana Trench',
      clue1: 'It forms a deep curved scar in the western Pacific Ocean east of the Philippines and near Guam.',
      clue2: 'It is named after a nearby chain of Pacific islands starting with M.',
      fact: 'At the bottom of the Mariana Trench, water pressure is over 1,000 times greater than at sea level — like balancing roughly 50 jumbo jets on top of one person. Specialized amphipods, sea cucumbers, and microbes live there, while the deepest known fish stop nearly two miles higher.'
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
      id: 'x_nat_maunakea', level: 'extra', theme: 'nature', media: 'photo', img: 'img/mauna_kea.jpg', cap: 'Snow-capped Mauna Kea rising from the sea on Hawaii Island', chip: 'Mauna Kea',
      q: 'Mount Everest is highest above sea level. Measured from its true base on the ocean floor to its summit (about 33,500 feet), which Hawaiian volcano is actually taller?',
      opts: ['Mauna Kea', 'Mauna Loa', 'Kilauea', 'Haleakala', 'Diamond Head'],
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
      opts: ['Latin "aurum" for gold', 'Australia\'s giant mines', 'Astronomer named Aulus', 'Latin "auster" for warm wind'],
      answer: 'Latin "aurum" for gold',
      clue1: 'Several ancient metals keep symbols from their classical Latin names — like Fe (ferrum) for iron and Ag (argentum) for silver.',
      clue2: 'The Latin word means gold and shares an ancient root with the word for dawn (aurora).',
      fact: 'Chemist Jöns Jacob Berzelius standardized element symbols in the 1800s using Latin names so scientists everywhere shared one language — giving us Au for gold, Na for sodium, and Pb for lead.'
    },
    {
      id: 'x_sci_galaxy', level: 'extra', theme: 'science', media: 'photo', img: 'img/galaxy.jpg', cap: 'The Andromeda spiral galaxy about 2.5 million light-years away', darkFit: true, chip: 'Andromeda Galaxy',
      q: 'Lying about 2.5 million light-years away and packed with roughly a trillion stars, which spiral galaxy is the closest major neighbor to our Milky Way?',
      opts: ['Andromeda', 'Centaurus A', 'Sombrero', 'Whirlpool', 'Orion'],
      answer: 'Andromeda',
      clue1: 'Under very dark skies, it is the farthest object most humans can spot with the naked eye — appearing as a faint fuzzy smudge.',
      clue2: 'It is named after a princess in Greek mythology, starting with the letter A.',
      fact: 'The Andromeda Galaxy is slowly approaching the Milky Way at about 68 miles per second. In roughly 4.5 to 10 billion years, the two spiral galaxies may eventually merge into one giant elliptical galaxy.'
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
      opts: ['Nearly a million times', 'Ten times faster', 'Thousand times faster', 'Fifty times faster'],
      answer: 'Nearly a million times',
      clue1: 'Sound creeps along at roughly 343 meters per second, while light zips at nearly 300,000,000 meters per second.',
      clue2: 'Counting 5 seconds between flash and thunder means the strike was about 1 mile away — light took essentially zero time.',
      fact: 'Light moves roughly 874,000 times faster than sound in air. That is why counting seconds from flash to thunder and dividing by five gives your distance from a lightning strike in miles.',
      tryThis: 'During the next thunderstorm, watch safely from indoors, count "one-Mississippi, two-Mississippi" until thunder rumbles, and divide by five for miles away.'
    },
    {
      id: 'x_sci_moonlock', level: 'extra', theme: 'science', media: 'photo', img: 'img/full_moon.jpg', cap: 'Near side of the tidally locked Moon', darkFit: true, chip: 'Tidal locking',
      q: 'No matter when or where you look up from Earth, you always see the exact same face of the Moon. Why?',
      opts: ['It spins once per orbit', 'It never rotates at all', 'Clouds hide its back half', 'Earth only orbits one side'],
      answer: 'It spins once per orbit',
      clue1: 'Try walking in a circle around a chair while keeping your face pointed at the chair — by the time you finish one lap, you have turned around once.',
      clue2: 'Earth\'s gravity matched the Moon\'s spin period to its 27.3-day orbital period, called tidal locking.',
      fact: 'The Moon does rotate — just at the exact same speed it orbits Earth. Humans never saw the Moon\'s far side until the Soviet Luna 3 spacecraft photographed it in 1959.',
      tryThis: 'Stand up and walk one circle around a chair while keeping your eyes locked on it. Notice your body spins all the way around once.'
    },
    {
      id: 'x_geo_nz', level: 'extra', theme: 'geo', media: 'map', map: { lat: -41, lon: 168, zoom: 3.1, pin: [-41.29, 174.78], label: 'Wellington, NZ' }, chip: 'Wellington',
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
      id: 'x_his_bisheng', level: 'extra', theme: 'history', media: 'photo', img: 'img/clay_movable_type.jpg', cap: 'Exhibit of Bi Sheng\'s revolving movable-type table at the China Printing Museum', chip: 'Baked clay type',
      q: 'Roughly 400 years before Gutenberg\'s press in Germany, Chinese inventor Bi Sheng crafted the world\'s earliest known movable-type printing blocks. What material did he make them from?',
      opts: ['Baked clay', 'Cast bronze', 'Carved ivory', 'Lead-tin metal', 'Pressed bamboo'],
      answer: 'Baked clay',
      clue1: 'He shaped individual characters out of a soft, earthy material and hardened them in a fire around 1040 CE.',
      clue2: 'It was cheaper and faster to carve than wood or metal — the same ceramic stuff used for pottery bowls.',
      fact: 'Around 1040 CE during the Song Dynasty, Bi Sheng baked individual characters into thin ceramic clay and set them inside an iron frame coated with pine resin and wax — centuries before Europe.'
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
      q: 'In the 1400s, Venice required arriving ships to wait isolated at anchor for 40 days to stop plague outbreaks. What English word comes from that 40-day rule?',
      opts: ['Quarantine', 'Quartermaster', 'Archipelago', 'Sanctuary', 'Garrison'],
      answer: 'Quarantine',
      clue1: 'It means staying safely separated from others for a set time so an illness cannot spread.',
      clue2: 'It comes from the Venetian word "quarantena", built from "quaranta" (forty), starting with "quar-".',
      fact: 'The independent Republic of Ragusa (modern Dubrovnik) passed a 30-day ship isolation rule ("trentino") in 1377, and Venice later extended its own wait to 40 days ("quarantena") — giving English the word quarantine.'
    },
    {
      id: 'x_art_sfumato', level: 'extra', theme: 'art', media: 'photo', img: 'img/mona_lisa.jpg', cap: 'Soft smoky shading of the Mona Lisa', chip: 'Sfumato',
      q: 'Leonardo da Vinci avoided hard outlines around the Mona Lisa\'s eyes and smile by blending ultra-thin translucent layers of paint. What is this Italian technique — meaning "like smoke" — called?',
      opts: ['Sfumato', 'Fresco', 'Impasto', 'Mosaic'],
      answer: 'Sfumato',
      clue1: 'Look at the Italian root "fumo" (smoke) — related to the English word "fumes".',
      clue2: 'Unlike thick bumpy impasto used by Van Gogh, these glazes are thinner than a strand of hair.',
      fact: 'X-ray scans showed Leonardo layered up to 30 whisper-thin coats of oil glaze for his sfumato shading — totaling less than half the width of a human hair — leaving almost zero visible brushstrokes.'
    },
    {
      id: 'x_art_minarets', level: 'extra', theme: 'art', media: 'photo', img: 'img/taj_mahal.jpg', cap: 'Four outer minarets framing the central Taj Mahal dome', chip: 'Tilt outward for quakes',
      q: 'Look closely at the four tall corner towers (minarets) flanking the Taj Mahal. Why did its 17th-century architects tilt them very slightly outward?',
      opts: ['Fall away in a quake', 'Catch cool monsoon wind', 'Cast shorter noon shadows', 'Echo calls toward Delhi'],
      answer: 'Fall away in a quake',
      clue1: 'It was a clever safety precaution to protect the priceless marble dome sitting right in the center.',
      clue2: 'If a strong tremor ever toppled a tower, it would collapse outward into the open grounds instead of smashing the tomb.',
      fact: 'Each of the Taj Mahal\'s four minarets leans very slightly outward — just a fraction of a degree — invisible to the eye, yet engineered so that an earthquake collapse would spare the central mausoleum.'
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
      id: 'x_art_a440', level: 'extra', theme: 'art', media: 'svg', svg: 'a440_wave', cap: 'Sound wave representing standard concert pitch A4', chip: '440 hertz',
      q: 'Before a concert begins, an orchestra tunes to the A above middle C (A4). Under the modern international standard, how many times per second (hertz) does that note vibrate?',
      opts: ['440 hertz', '100 hertz', '256 hertz', '512 hertz', '880 hertz'],
      answer: '440 hertz',
      clue1: 'The oboe usually plays this pure note first so strings, brass, and woodwinds all match.',
      clue2: 'It is exactly half of 880 hertz, the A one octave higher.',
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
      id: 'x_wrd_chess204', level: 'extra', theme: 'words', media: 'svg', svg: 'chess_204', cap: 'Counting all squares of every size on an 8x8 chessboard', chip: '204 total squares',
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
    },

    // --- Extra Hard Expansion (+30 -> 60 total: +5 Ani, +5 Nat, +4 Sci, +3 Geo, +4 His, +4 Art, +5 Wrd; 18 five-option) ---
    {
      id: 'x_ani_dolphin_sleep', level: 'extra', theme: 'animals', media: 'photo', img: 'img/dolphin.jpg', cap: 'Bottlenose dolphin surfacing for a breath', chip: 'Half-brain sleep',
      q: 'Dolphins must consciously remember to rise to the surface to breathe every few minutes. How do they manage to sleep without drowning?',
      opts: ['Shut down one brain half', 'Anchor under coral reefs', 'Store oxygen in their tail', 'Sleep only in winter months', 'Stop breathing for two days'],
      answer: 'Shut down one brain half',
      clue1: 'Scientists call this "unihemispheric slow-wave sleep" — keeping one eye open while the opposite side rests.',
      clue2: 'After a couple of hours, the awake and asleep halves swap jobs so the whole brain gets rest.',
      fact: 'Dolphins, whales, and some migrating birds rest one hemisphere of their brain at a time so the alert side can keep watching for sharks and swimming up for air.'
    },
    {
      id: 'x_ani_turtle_temp', level: 'extra', theme: 'animals', media: 'photo', img: 'img/sea_turtle.jpg', cap: 'Green sea turtle swimming in warm water', chip: 'Sand temperature',
      q: 'In humans and most mammals, chromosomes decide whether a baby is male or female. In sea turtles and crocodiles, what decides whether a hatchling turns out male or female?',
      opts: ['Sand temperature', 'Phase of the Moon', 'Saltiness of the sea', 'Size of the eggshell', 'Mother\'s swimming speed'],
      answer: 'Sand temperature',
      clue1: 'It depends on the environment surrounding the buried clutch of eggs during the middle of incubation.',
      clue2: 'Remember the phrase "hot chicks, cool dudes" — warmer nests yield females and cooler nests yield males.',
      fact: 'For many sea turtles, nests above roughly 88 degrees Fahrenheit hatch mostly females, while cooler nests below 82 degrees hatch mostly males — making warming beaches a conservation challenge.'
    },
    {
      id: 'x_ani_koala_print', level: 'extra', theme: 'animals', media: 'photo', img: 'img/fingerprint.jpg', cap: 'Swirling friction ridges on a human fingertip', chip: 'Koalas',
      q: 'Outside of primates like humans and chimpanzees, which surprising non-primate mammal independently evolved fingerprints so similar to ours they can fool an electron microscope?',
      opts: ['Koalas', 'Dolphins', 'Elephants', 'Raccoons', 'Kangaroos'],
      answer: 'Koalas',
      clue1: 'Our last shared ancestor lived over 100 million years ago — this is a textbook case of convergent evolution.',
      clue2: 'This sleepy Australian marsupial needs sensitive, grippy fingers to climb smooth eucalyptus trunks and pick leaves.',
      fact: 'Koalas evolved human-like loops and whorls completely independently from primates to help them grasp smooth bark and feel the texture of eucalyptus leaves before eating them.'
    },
    {
      id: 'x_ani_flamingo_feed', level: 'extra', theme: 'animals', media: 'photo', img: 'img/flamingo.jpg', cap: 'Greater flamingos wading in shallow water', chip: 'Upside down',
      q: 'Flamingos have sharply bent beaks lined with comb-like plates that filter tiny shrimp out of muddy water. How must a flamingo hold its head to eat?',
      opts: ['Completely upside down', 'Pointed straight up skyward', 'Tilted flat to the left', 'Buried two feet underwater'],
      answer: 'Completely upside down',
      clue1: 'Look at the sharp downward crook in its bill — its upper jaw is actually smaller and moves up and down instead of the lower jaw.',
      clue2: 'It dips its head crown-first toward the mud so the bent tip points backward between its legs.',
      fact: 'A flamingo feeds completely upside down, using its thick piston-like tongue to pump water in and out up to four times a second while comb-like lamellae trap microscopic algae and shrimp.'
    },
    {
      id: 'x_ani_shark_age', level: 'extra', theme: 'animals', media: 'photo', img: 'img/shark.jpg', cap: 'Sharks cruising through ocean water', chip: 'Greenland shark (~400 yrs)',
      q: 'Radiocarbon dating of eye-lens proteins in 2016 revealed the longest-lived vertebrate (animal with a backbone) ever measured — reaching nearly 400 years old. Which animal is it?',
      opts: ['Greenland shark', 'Galápagos tortoise', 'Bowhead whale', 'Emperor penguin', 'Giant bluefin tuna'],
      answer: 'Greenland shark',
      clue1: 'It glides slowly through near-freezing Arctic waters at roughly one mile per hour, growing less than half an inch a year.',
      clue2: 'It is named after the world\'s largest island and probably does not reach adulthood until past age 100.',
      fact: 'Scientists estimated one 16-foot female Greenland shark at roughly 392 years old (plus or minus 120 years) — meaning she may have been born in the 1600s before the United States existed.'
    },
    {
      id: 'x_nat_chemo', level: 'extra', theme: 'nature', media: 'photo', img: 'img/hydrothermal_vent.jpg', cap: 'Superheated black smoker vent on the deep ocean floor', chip: 'Crushing water pressure',
      q: 'Water pouring out of deep-sea hydrothermal vents reaches over 700 degrees Fahrenheit (hot enough to melt lead), yet it NEVER boils into steam bubbles. Why?',
      opts: ['Immense ocean pressure', 'High levels of dissolved salt', 'Freezing currents inside the vent', 'Thick blankets of sulfur algae', 'Zero oxygen on the seafloor'],
      answer: 'Immense ocean pressure',
      clue1: 'Water boils at 212 degrees Fahrenheit only at sea-level air pressure; on high mountains it boils at a lower temperature.',
      clue2: 'More than a mile of seawater pressing straight down squeezes the water molecules together so tightly they cannot escape as gas.',
      fact: 'Because boiling point rises with pressure, superheated vent water stays a dense liquid-like fluid above 700 degrees Fahrenheit, only turning into swirling "black smoke" as dissolved minerals hit icy seawater.'
    },
    {
      id: 'x_nat_canyon_gap', level: 'extra', theme: 'nature', media: 'photo', img: 'img/grand_canyon.jpg', cap: 'Layered cliffs of the Grand Canyon', chip: 'Over 1 billion years',
      q: 'Inside the Grand Canyon sits a famous geological boundary called the "Great Unconformity", where two touching rock layers are separated by how much MISSING eroded time?',
      opts: ['Over one billion years', 'Ten thousand years', 'One million years', 'Fifty million years'],
      answer: 'Over one billion years',
      clue1: 'Ancient mountains eroded completely flat before a shallow ocean returned and laid fresh sandstone directly on top.',
      clue2: '1.7-billion-year-old basement rock touches 525-million-year-old sandstone — subtract 0.5 from 1.7 billion.',
      fact: 'You can literally place one hand across over a billion years of vanished Earth history at the Great Unconformity — roughly a quarter of the entire age of our planet.'
    },
    {
      id: 'x_nat_circle_bow', level: 'extra', theme: 'nature', media: 'svg', svg: 'circle_rainbow', cap: 'A rainbow forms a full 360-degree circle around the antisolar point', chip: 'Complete full circle',
      q: 'From the ground, a rainbow always looks like a curved arch because Earth\'s horizon cuts off the bottom half. Viewed from an airplane with the Sun behind you, what shape is a rainbow actually?',
      opts: ['Complete full circle', 'Double figure-eight', 'Sharp glowing triangle', 'Straight vertical stripe'],
      answer: 'Complete full circle',
      clue1: 'Every water droplet sitting at an exact 42-degree angle from the line opposite the Sun bounces red light toward your eye.',
      clue2: 'All points at the exact same angle around a central line trace a closed round ring.',
      fact: 'Rainbows are full 360-degree circles centered on the "antisolar point" (the shadow of your airplane on the clouds below). Pilots and skydivers occasionally photograph whole circular rainbows.'
    },
    {
      id: 'x_nat_pangea', level: 'extra', theme: 'nature', media: 'photo', img: 'img/ammonite.jpg', cap: 'Ancient marine fossil from the time of shifting continents', chip: 'Alfred Wegener',
      q: 'In 1912, a German meteorologist noticed that South America and Africa fit like puzzle pieces with matching fossils and proposed they once formed a supercontinent called Pangaea. Who was he?',
      opts: ['Alfred Wegener', 'Charles Lyell', 'Edwin Hubble', 'Gregor Mendel', 'Carl Sagan'],
      answer: 'Alfred Wegener',
      clue1: 'Most geologists laughed at his "continental drift" idea for decades because he could not yet explain what pushed the continents.',
      clue2: 'Only in the 1960s, when seafloor spreading proved plate tectonics, was his theory vindicated — his last name starts with W.',
      fact: 'Alfred Wegener coined "Pangaea" (Greek for "all Earth") in 1912. Decades later, underwater mapping of mid-ocean ridges confirmed continents truly drift at roughly the speed fingernails grow.'
    },
    {
      id: 'x_nat_glacier_fresh', level: 'extra', theme: 'nature', media: 'photo', img: 'img/glacier.jpg', cap: 'Glacial ice storing the majority of Earth\'s fresh water', chip: 'Glaciers and ice sheets',
      q: 'Only about 2.5% to 3% of all water on Earth is fresh (not salty). Where is roughly two-thirds of Earth\'s fresh water locked up?',
      opts: ['Glaciers and ice sheets', 'Deep underground aquifers', 'Great Lakes of North America', 'Amazon and Nile rivers', 'Rain clouds and atmosphere'],
      answer: 'Glaciers and ice sheets',
      clue1: 'All the world\'s lakes and rivers put together hold less than 1% of Earth\'s total fresh water.',
      clue2: 'Antarctica and Greenland alone hold vast frozen sheets miles thick.',
      fact: 'Roughly 69% of Earth\'s fresh water is frozen in glaciers and ice sheets, and about 30% sits underground as groundwater — leaving roughly 1% readily accessible on the surface.'
    },
    {
      id: 'x_sci_jwst_l2', level: 'extra', theme: 'science', media: 'photo', img: 'img/jwst.jpg', cap: 'James Webb Space Telescope orbiting the Sun-Earth L2 point', darkFit: true, chip: 'Lagrange point L2',
      q: 'Unlike the Hubble telescope (which orbits 330 miles above Earth), the James Webb Space Telescope stays parked roughly one million miles away at a special gravity-balanced spot called what?',
      opts: ['Lagrange point L2', 'Low Earth orbit', 'Kuiper Belt', 'Van Allen ring', 'Roche limit'],
      answer: 'Lagrange point L2',
      clue1: 'Here, the Sun, Earth, and Moon all stay lined up on the exact same side of the telescope so its giant sunshield blocks their heat at once.',
      clue2: 'Named after French-Italian mathematician Joseph-Louis Lagrange, it is the second of five balance points.',
      fact: 'At L2, the combined gravity of the Sun and Earth pulls Webb just fast enough to stay synced with Earth\'s yearly orbit while keeping its infrared instruments chilled near minus 388 degrees Fahrenheit.'
    },
    {
      id: 'x_sci_blindspot', level: 'extra', theme: 'science', media: 'photo', img: 'img/human_eye.jpg', cap: 'Human eye with optic nerve leaving the retina behind it', chip: 'Where the optic nerve exits',
      q: 'Every human eye actually has a tiny permanent "blind spot" where it cannot detect any light at all. Why does that gap exist?',
      opts: ['Where the optic nerve exits', 'Dust speck on the lens', 'Because eyelashes block the view', 'Where teardrops gather at night'],
      answer: 'Where the optic nerve exits',
      clue1: 'To send visual signals to your brain, a bundle of nerve wires must punch straight through the back wall of the eye (the retina).',
      clue2: 'In that exact spot there is no room left for light-sensing rod or cone cells — your brain seamlessly fills in the gap.',
      fact: 'You never notice your blind spot because your two eyes cover each other\'s gaps and your brain paints in surrounding textures. Interestingly, octopuses have their wiring behind the retina and have NO blind spot.',
      tryThis: 'Close your left eye, stare at your left thumb held at arm\'s length, and slowly slide your right thumb outward until its tip vanishes in your blind spot.'
    },
    {
      id: 'x_sci_brain_energy', level: 'extra', theme: 'science', media: 'svg', svg: 'skeleton', cap: 'Human body showing the skull protecting the energy-hungry brain', chip: 'About 20% of energy',
      q: 'An adult human brain makes up only about 2% of total body weight. Roughly what share of the body\'s total energy (calories and oxygen) does the brain burn at rest?',
      opts: ['20%', '2%', '5%', '50%', '75%'],
      answer: '20%',
      clue1: 'Even though it is tiny compared to your legs and torso, firing billions of electrical signals nonstop is extraordinarily expensive.',
      clue2: 'Pound for pound, your brain uses roughly ten times more energy than the rest of your body — around one-fifth of the total.',
      fact: 'Your three-pound brain consumes roughly 20% of your resting calories (and even more in growing kids) — roughly the same power as a dim 20-watt light bulb.',
      tryThis: 'Clench both of your fists and press them side by side. Together they are roughly the size of your own brain.'
    },
    {
      id: 'x_sci_onion', level: 'extra', theme: 'science', media: 'svg', svg: 'states_matter', cap: 'Volatile gas molecules floating upward into the air', chip: 'Sulfur gas triggers tears',
      q: 'Why does slicing open a raw onion make your eyes sting and stream with tears — while a whole uncut onion does nothing?',
      opts: ['Cut cells release sulfur gas', 'Sharp steam sprays like soda', 'Microscopic onion hairs float up', 'Your nose mistakes it for smoke'],
      answer: 'Cut cells release sulfur gas',
      clue1: 'Breaking open the onion\'s cell walls mixes two trapped chemicals that quickly turn into a lightweight airborne vapor.',
      clue2: 'When that gas touches the watery film on your eyes, it forms a mild stinging acid, so your eyes flush it away with tears.',
      fact: 'Onions evolved that sulfur-rich defense gas (syn-propanethial-S-oxide) to stop hungry animals from chewing their underground bulbs. Chilling an onion or using a very sharp knife slows the gas release.'
    },
    {
      id: 'x_geo_nemo', level: 'extra', theme: 'geo', media: 'map', map: { lat: -48.9, lon: -123.4, zoom: 1.5, pin: [-48.9, -123.4], label: 'Point Nemo' }, chip: 'Point Nemo',
      q: 'Over 1,670 miles from the nearest tiny island in the South Pacific, this is the remotest spot in any ocean — so the closest humans are often astronauts on the Space Station overhead. What is it called?',
      opts: ['Point Nemo', 'Cape Horn', 'Bikini Atoll', 'Sargasso Core', 'Tristan Point'],
      answer: 'Point Nemo',
      clue1: 'It is named after the fictional submarine captain in Jules Verne\'s "Twenty Thousand Leagues Under the Seas" — whose name means "no one" in Latin.',
      clue2: 'Space agencies safely guide retired satellites to splash down in this vast empty zone.',
      fact: 'The International Space Station orbits only about 250 miles above Earth — more than six times closer to Point Nemo than the nearest land (Ducie Island, 1,670 miles away).'
    },
    {
      id: 'x_geo_galapagos', level: 'extra', theme: 'geo', media: 'map', map: { lat: -1, lon: -86, zoom: 3.1, pin: [-0.7, -90.5], label: 'Galápagos Islands' }, chip: 'Ecuador',
      q: 'Straddling the Equator about 600 miles off the west coast of South America, the volcanic Galápagos Islands belong to which country?',
      opts: ['Ecuador', 'Peru', 'Chile', 'Colombia', 'Costa Rica'],
      answer: 'Ecuador',
      clue1: 'That country\'s own name is literally the Spanish word for "Equator".',
      clue2: 'Its capital, Quito, sits high in the Andes right next to the Equator line.',
      fact: 'Ecuador annexed the Galápagos in 1832 — just three years before Charles Darwin sailed there aboard HMS Beagle. Today 97% of the islands\' land is a protected national park.'
    },
    {
      id: 'x_geo_malacca', level: 'extra', theme: 'geo', media: 'map', map: { lat: 3.5, lon: 101.5, zoom: 4.1, pin: [2.5, 101.2], label: 'Strait of Malacca' }, chip: 'Strait of Malacca',
      q: 'Tucked between the Malay Peninsula and the Indonesian island of Sumatra, roughly a quarter of all the world\'s traded goods sail through which busy narrow waterway?',
      opts: ['Strait of Malacca', 'Strait of Hormuz', 'Bosphorus Strait', 'Bering Strait', 'Strait of Dover'],
      answer: 'Strait of Malacca',
      clue1: 'It is the shortest sea lane linking the Indian Ocean to the South China Sea and the Pacific, passing right beside Singapore.',
      clue2: 'At its tightest point near Singapore it is less than two miles wide — starting with M.',
      fact: 'More than 90,000 cargo ships squeeze through the Strait of Malacca every year, making Singapore one of the busiest container ports on Earth.'
    },
    {
      id: 'x_his_mammoth_pyramids', level: 'extra', theme: 'history', media: 'photo', img: 'img/woolly_mammoth.jpg', cap: 'Woolly mammoth skeleton from the late Ice Age', chip: 'Still alive until ~2000 BCE',
      q: 'When ancient Egyptians finished building the Great Pyramid of Giza around 2560 BCE, what was the surprising status of woolly mammoths?',
      opts: ['A small group was still alive', 'They vanished with T. rex', 'Egyptians rode them in battles', 'They had died 100,000 years earlier'],
      answer: 'A small group was still alive',
      clue1: 'While mainland mammoths died out around 10,000 years ago, rising seas trapped a tiny isolated herd on Arctic Wrangel Island off Siberia.',
      clue2: 'That last island population survived until roughly 2000 to 1650 BCE — centuries AFTER the Great Pyramid stood.',
      fact: 'A tiny isolated population of a few hundred woolly mammoths lived on Wrangel Island in the Arctic Ocean until around 4,000 years ago, overlapping with both the Egyptian pyramids and Stonehenge.'
    },
    {
      id: 'x_his_ada', level: 'extra', theme: 'history', media: 'svg', svg: 'ada_engine', cap: 'Punched cards inspired the 1843 Analytical Engine algorithm', chip: 'Ada Lovelace (1843)',
      q: 'In 1843 — a full century before electronic computers existed — who published the first step-by-step algorithm intended for Charles Babbage\'s mechanical Analytical Engine?',
      opts: ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Hedy Lamarr'],
      answer: 'Ada Lovelace',
      clue1: 'She was the daughter of English poet Lord Byron and predicted machines could one day compose music and manipulate symbols, not just crunch numbers.',
      clue2: 'A famous computer programming language created in 1980 was named after her three-letter first name.',
      fact: 'Ada Lovelace saw further than Babbage himself: while he viewed his brass engine as a giant calculator, she wrote that anything expressible in rules — including art and music — could be computed.'
    },
    {
      id: 'x_his_concrete', level: 'extra', theme: 'history', media: 'photo', img: 'img/roman_aqueduct.jpg', cap: 'Ancient Roman stone and concrete engineering at Pont du Gard', chip: 'Volcanic ash & quicklime',
      q: 'Modern steel-reinforced concrete often crumbles after 50 to 100 years in seawater, yet 2,000-year-old Roman harbor piers and the Pantheon dome still stand strong. What key ingredient helped them self-heal cracks?',
      opts: ['Volcanic ash and quicklime', 'Crushed seashells and honey', 'Melted glass and pine sap', 'Powdered iron and whale oil', 'Seaweed paste and charcoal'],
      answer: 'Volcanic ash and quicklime',
      clue1: 'Romans quarried powdery "pozzolana" near Mount Vesuvius and mixed it with hot quicklime clasts.',
      clue2: 'When rainwater sneaks into a tiny crack, the trapped lime dissolves and crystallizes right back into solid stone.',
      fact: 'A 2023 MIT study showed tiny white "lime clasts" long dismissed as sloppy Roman mixing actually gave ancient concrete self-healing power — repairing hairline cracks automatically when exposed to water.'
    },
    {
      id: 'x_his_katherine', level: 'extra', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Apollo 11 Moon landing supported by NASA orbital calculations', darkFit: true, chip: 'Katherine Johnson',
      q: 'Before John Glenn launched into orbit in 1962, he famously asked NASA to have a specific human mathematician double-check the brand-new IBM computer\'s trajectory numbers by hand. Who was she?',
      opts: ['Katherine Johnson', 'Sally Ride', 'Mae Jemison', 'Dorothy Vaughan', 'Mary Jackson'],
      answer: 'Katherine Johnson',
      clue1: 'Known as a "human computer" at Langley Research Center, she also calculated flight paths for Alan Shepard and Apollo 11.',
      clue2: 'She received the Presidential Medal of Freedom in 2015 and was featured in the book and film "Hidden Figures".',
      fact: 'John Glenn reportedly said, "If she says they\'re good, then I\'m ready to go." Katherine Johnson\'s orbital mechanics calculations helped bring Apollo 11 and Apollo 13 safely home.'
    },
    {
      id: 'x_art_pianoforte', level: 'extra', theme: 'art', media: 'photo', img: 'img/piano_keys.jpg', cap: 'Piano keyboard invented around 1700 in Florence, Italy', chip: 'Soft-loud (pianoforte)',
      q: 'Around 1700, Italian maker Bartolomeo Cristofori invented the piano, giving it the full name "pianoforte" (which later got shortened). What does "pianoforte" literally mean in Italian?',
      opts: ['Soft-loud', 'Black-white', 'Fast-slow', 'High-low', 'Sweet-strong'],
      answer: 'Soft-loud',
      clue1: 'Older harpsichords plucked strings at the exact same volume no matter how hard you pressed a key.',
      clue2: 'In sheet music, "p" (piano) means play softly and "f" (forte) means play loudly.',
      fact: 'Because a piano strikes strings with tiny felt hammers, players could suddenly shift from a whisper (piano) to a thunderous roar (forte) simply by pressing keys lighter or harder.',
      tryThis: 'Tap a table very softly like "piano", then firmly like "forte" to hear how much force changes volume.'
    },
    {
      id: 'x_art_chichen_serpent', level: 'extra', theme: 'art', media: 'photo', img: 'img/chichen_itza.jpg', cap: 'El Castillo pyramid at Chichen Itza in Yucatán, Mexico', chip: 'Spring & fall equinoxes',
      q: 'Twice every year, late-afternoon sunlight strikes the stepped corners of El Castillo at Chichen Itza to project a rippling shadow of a feathered serpent down the balustrade. On which exact days does this happen?',
      opts: ['Spring and fall equinoxes', 'Summer and winter solstices', 'Every full moon night', 'First day of January'],
      answer: 'Spring and fall equinoxes',
      clue1: 'Those are the two days in March and September when daytime and nighttime are nearly equal length all over Earth.',
      clue2: 'The shadow joins a giant carved stone serpent head (Kukulcán) resting at the bottom of the northern staircase.',
      fact: 'El Castillo aligns so accurately with the solar calendar that thousands of visitors gather around March 20 and September 22 to watch seven triangles of light descend to the serpent head.'
    },
    {
      id: 'x_art_stradivari', level: 'extra', theme: 'art', media: 'photo', img: 'img/cello.jpg', cap: 'Wooden bowed string instrument crafted from spruce and maple', chip: 'Antonio Stradivari',
      q: 'Crafted in Cremona, Italy in the late 1600s and early 1700s, the world\'s most famous and valuable violins and cellos carry the name of which master luthier?',
      opts: ['Antonio Stradivari', 'Wolfgang Mozart', 'Antonio Vivaldi', 'Niccolò Paganini', 'Giuseppe Verdi'],
      answer: 'Antonio Stradivari',
      clue1: 'Out of roughly 1,100 instruments his workshop built, about 650 survive today — some selling for over 15 million dollars.',
      clue2: 'Musicians shorten his Latinized name to a "Stradivarius".',
      fact: 'Scientists still debate what makes Stradivarius instruments sound so prized — citing mineral-treated Alpine spruce wood grown during the cool Little Ice Age, custom varnish, and master arching.'
    },
    {
      id: 'x_art_hokusai_blue', level: 'extra', theme: 'art', media: 'photo', img: 'img/great_wave.jpg', cap: 'The Great Wave off Kanagawa (c. 1831), using vivid Prussian blue', chip: 'Prussian blue',
      q: 'Hokusai\'s 1831 print "The Great Wave" dazzled buyers because of a brand-new, fade-resistant synthetic pigment imported from Europe that never faded like traditional indigo. What was that color called?',
      opts: ['Prussian blue', 'Ultramarine gold', 'Tyrian purple', 'Cobalt vermilion', 'Cerulean ash'],
      answer: 'Prussian blue',
      clue1: 'Discovered by accident in Berlin around 1706, it was the very first modern synthetic pigment and was far cheaper than crushed lapis lazuli.',
      clue2: 'It is named after the historic northern European kingdom around Berlin, starting with P.',
      fact: 'Until Dutch traders shipped Prussian blue ("bero-ai") into Nagasaki in 1829, Japanese indigo faded fast. Hokusai\'s bold print instantly sparked a nationwide craze for vivid blue prints.'
    },
    {
      id: 'x_wrd_braille64', level: 'extra', theme: 'words', media: 'photo', img: 'img/braille.jpg', cap: 'Six-dot Braille cell (2 columns by 3 rows)', chip: '64 combinations',
      q: 'A standard Braille cell has 6 dot positions (2 wide by 3 tall), and each dot can either be raised (1) or flat (0). Counting the blank space too, how many total dot patterns are possible?',
      opts: ['64 patterns', '12 patterns', '32 patterns', '36 patterns', '128 patterns'],
      answer: '64 patterns',
      clue1: 'Just like binary bits, each dot doubles the number of choices: compute 2 × 2 × 2 × 2 × 2 × 2 (2 to the 6th power).',
      clue2: 'Start from 2, 4, 8, 16, 32, and double one last time.',
      fact: 'Because 2 to the 6th power equals 64, Braille gives plenty of patterns beyond the 26 English letters — encoding numbers, punctuation, math symbols, and full musical notation.'
    },
    {
      id: 'x_wrd_vowel_order', level: 'extra', theme: 'words', media: 'svg', svg: 'vowels_aeiou', cap: 'Alphabetical vowel puzzle across A, E, I, O, U', chip: 'Facetious',
      q: 'Which of these English words contains all five standard vowels (A, E, I, O, U) — each used exactly once and appearing in exact alphabetical order?',
      opts: ['Facetious', 'Education', 'Sequoia', 'Equation', 'Dialogue'],
      answer: 'Facetious',
      clue1: 'Test the letters in order: A must come before E, then I, then O, then U.',
      clue2: 'Check the word starting with F and trace its five vowels from left to right.',
      fact: '"Facetious" (meaning joking in a clever, slightly silly way) and "abstemious" are two of the rarest common English words with A-E-I-O-U in order — and "facetiously" even puts Y at the end.'
    },
    {
      id: 'x_wrd_oxymoron', level: 'extra', theme: 'words', media: 'svg', svg: 'oxymoron_pair', cap: 'Wordplay pairing opposite meanings together', chip: 'Oxymoron',
      q: 'Phrases like "deafening silence", "jumbo shrimp", and "original copy" tuck two directly opposite words right next to each other. What is that figure of speech called?',
      opts: ['Oxymoron', 'Hyperbole', 'Alliteration', 'Homonym', 'Palindrome'],
      answer: 'Oxymoron',
      clue1: 'The word itself is a joke in Ancient Greek: "oxys" means sharp or clever, and "moros" means dull or foolish.',
      clue2: 'Shakespeare used them constantly — like "parting is such sweet sorrow" — starting with "oxy-".',
      fact: 'Because "oxymoron" joins "sharp" and "dull", the term is literally an example of itself. Common everyday ones include "virtual reality", "open secret", and "bittersweet".'
    },
    {
      id: 'x_wrd_cacao_money', level: 'extra', theme: 'words', media: 'photo', img: 'img/cacao.jpg', cap: 'Cacao pods whose beans once served as Aztec currency', chip: 'Currency (money)',
      q: 'In the 1500s Aztec Empire, Spanish chroniclers recorded that 100 cacao beans could buy a whole turkey and 3 beans could buy a fresh egg — and clever crooks even made fake beans out of clay. What were cacao beans used as?',
      opts: ['Everyday money', 'Medical weights', 'Voting ballots', 'Weather dice', 'Postal stamps'],
      answer: 'Everyday money',
      clue1: 'Because cacao trees only grew in warm tropical lowlands far from the highland capital of Tenochtitlan, the beans were rare, portable, and easy to count.',
      clue2: 'Literally, in Aztec marketplaces, money grew on trees.',
      fact: 'Counterfeiters actually scooped the insides out of real cacao shells and packed them with mud or avocado pit shavings, forcing Aztec shoppers to pinch beans before accepting payment.'
    },
    {
      id: 'x_wrd_scale_light', level: 'extra', theme: 'words', media: 'svg', svg: 'lightyear_ruler', cap: 'Measuring astronomical distances in light-years', chip: 'Distance (~6 trillion mi)',
      q: 'Astronomers say the nearest star beyond our Sun (Proxima Centauri) is about 4.24 "light-years" away. What does a light-year actually measure?',
      opts: ['Distance light travels in a year', 'Time a spaceship needs to arrive', 'Brightness of a giant blue star', 'Age of an expanding galaxy', 'Speed of an orbiting comet'],
      answer: 'Distance light travels in a year',
      clue1: 'Even though the word "year" appears inside it, think of saying "the park is a 10-minute walk away".',
      clue2: 'Light travels 186,000 miles every second — multiply that across a whole year to get nearly 6 trillion miles.',
      fact: 'A light-year is strictly a unit of distance — about 5.88 trillion miles (9.46 trillion kilometers). Because Proxima Centauri is 4.24 light-years away, we always see it as it looked over four years ago.'
    },

    // ==================== GEOGRAPHY & LIVE MAP EXPANSION + MEDIUM CALIBRATION (+67 -> 307 TOTAL) ====================
    // --- Easy: +15 Geography & Live Map Questions (Ages 4–6, 4 choices) ---
    {
      id: 'e_geo_italy', level: 'easy', theme: 'geo', media: 'map', map: { lat: 42.0, lon: 13.0, zoom: 4.3, pin: [42.5, 12.6], label: 'Italy' }, chip: 'Italy',
      q: 'Look at the silly shape of this country in Europe — it looks just like a tall boot kicking a little island. Which country is it?',
      opts: ['Italy', 'Spain', 'Canada', 'Egypt'],
      answer: 'Italy',
      clue1: 'Pizza, spaghetti, and gelato all come from this sunny country shaped like a boot.',
      clue2: 'Its name starts with the letter I.',
      fact: 'Italy sticks down into the warm Mediterranean Sea like a giant boot, with the island of Sicily sitting right at its toe.'
    },
    {
      id: 'e_geo_egypt', level: 'easy', theme: 'geo', media: 'map', map: { lat: 26.5, lon: 30.5, zoom: 4.1, pin: [26.8, 30.8], route: [[22.0, 31.3], [24.1, 32.9], [26.2, 32.7], [30.0, 31.2], [31.5, 31.0]], label: 'Egypt & Nile River' }, chip: 'Egypt',
      q: 'This sunny desert country in North Africa is famous for giant stone pyramids and the long Nile River. Which country is it?',
      opts: ['Egypt', 'Brazil', 'Norway', 'Japan'],
      answer: 'Egypt',
      clue1: 'Long ago, pharaohs ruled here and built huge triangular stone tombs beside the river.',
      clue2: 'Its name starts with the letter E.',
      fact: 'Almost everyone in Egypt lives close to the green banks of the Nile River, while golden desert sands stretch out on both sides.'
    },
    {
      id: 'e_geo_usa', level: 'easy', theme: 'geo', media: 'map', map: { lat: 39.0, lon: -98.0, zoom: 2.7, pin: [39.5, -98.5], label: 'United States' }, chip: 'United States',
      q: 'Look at this big country stretching from the Atlantic Ocean on the right to the Pacific Ocean on the left. Which country is it?',
      opts: ['United States', 'Australia', 'Italy', 'India'],
      answer: 'United States',
      clue1: 'It has 50 states, including New York, Texas, California, and Hawaii.',
      clue2: 'Its flag has red and white stripes with 50 white stars on a blue corner.',
      fact: 'The United States spans six time zones from the snowy coast of Maine all the way across to Hawaii and Alaska.'
    },
    {
      id: 'e_geo_canada', level: 'easy', theme: 'geo', media: 'map', map: { lat: 57.0, lon: -102.0, zoom: 2.4, pin: [56.5, -106.0], label: 'Canada' }, chip: 'Canada',
      q: 'Which giant snowy country sits right ABOVE the United States on the map?',
      opts: ['Canada', 'Mexico', 'Brazil', 'China'],
      answer: 'Canada',
      clue1: 'Its red and white flag has a bright maple leaf right in the middle.',
      clue2: 'Polar bears, moose, and beavers live in its huge forests — starting with C.',
      fact: 'Canada is the second-largest country on Earth and has more freshwater lakes than the rest of the entire world put together.'
    },
    {
      id: 'e_geo_mexico', level: 'easy', theme: 'geo', media: 'map', map: { lat: 23.5, lon: -101.5, zoom: 3.5, pin: [23.6, -102.5], label: 'Mexico' }, chip: 'Mexico',
      q: 'Which warm sunny country sits right BELOW the United States on the map?',
      opts: ['Mexico', 'Canada', 'France', 'Russia'],
      answer: 'Mexico',
      clue1: 'Tacos, tortillas, and colorful monarch butterflies spending winter in mountain forests are famous here.',
      clue2: 'It shares North America with the United States and Canada, starting with M.',
      fact: 'Mexico is home to snowy volcanoes, desert cactuses, sunny beaches, and ancient Maya and Aztec stone pyramids.'
    },
    {
      id: 'e_geo_brazil', level: 'easy', theme: 'geo', media: 'map', map: { lat: -14.0, lon: -55.0, zoom: 2.8, pin: [-10.0, -53.0], label: 'Brazil' }, chip: 'Brazil',
      q: 'This huge country in South America is home to the giant Amazon rainforest and colorful toucans. Which country is it?',
      opts: ['Brazil', 'Canada', 'Egypt', 'Japan'],
      answer: 'Brazil',
      clue1: 'People here love soccer and speak Portuguese.',
      clue2: 'It is the biggest country in South America, starting with B.',
      fact: 'More than half of the giant Amazon rainforest grows inside Brazil, sheltering sloths, jaguars, pink river dolphins, and thousands of bird species.'
    },
    {
      id: 'e_geo_china', level: 'easy', theme: 'geo', media: 'map', map: { lat: 35.0, lon: 104.0, zoom: 3.0, pin: [35.8, 104.2], label: 'China' }, chip: 'China',
      q: 'Wild giant pandas munch bamboo in the misty mountains of this huge Asian country. Which country is it?',
      opts: ['China', 'Italy', 'Mexico', 'Brazil'],
      answer: 'China',
      clue1: 'The Great Wall winds across its northern mountains, and people here invented paper and kites.',
      clue2: 'Its name starts with "Ch-".',
      fact: 'China stretches from the snowy Himalayas in the west all the way to the Pacific Ocean in the east and is home to over a billion people.'
    },
    {
      id: 'e_geo_india', level: 'easy', theme: 'geo', media: 'map', map: { lat: 21.0, lon: 79.0, zoom: 3.5, pin: [21.5, 79.0], label: 'India' }, chip: 'India',
      q: 'Look at this big triangle-shaped country pointing down into warm ocean water, where Bengal tigers and elephants live. Which country is it?',
      opts: ['India', 'Canada', 'France', 'Peru'],
      answer: 'India',
      clue1: 'The snowy Himalayas rise along its northern edge, and the white marble Taj Mahal stands here.',
      clue2: 'The huge Indian Ocean right beneath it is named after this country.',
      fact: 'India is the only country on Earth where both wild tigers and wild lions live in nature, alongside Asian elephants and peacocks.'
    },
    {
      id: 'e_geo_hawaii', level: 'easy', theme: 'geo', media: 'map', map: { lat: 20.8, lon: -157.5, zoom: 5.0, pin: [20.5, -156.5], pins: [[22.1, -159.5], [21.4, -158.0], [20.8, -156.3], [19.6, -155.5]], label: 'Hawaii' }, chip: 'Hawaii',
      q: 'Look at this sunny chain of volcano islands floating right in the middle of the giant Pacific Ocean. Which American state is it?',
      opts: ['Hawaii', 'Texas', 'Alaska', 'Florida'],
      answer: 'Hawaii',
      clue1: 'People welcome visitors with flower necklaces called leis and say "Aloha!"',
      clue2: 'It is the only US state made entirely of tropical islands, starting with H.',
      fact: 'The Hawaiian Islands were built from the ocean floor up by underwater volcanoes over millions of years — and one volcano on the Big Island still erupts today.'
    },
    {
      id: 'e_geo_alaska', level: 'easy', theme: 'geo', media: 'map', map: { lat: 63.0, lon: -151.0, zoom: 3.2, pin: [64.2, -150.0], label: 'Alaska' }, chip: 'Alaska',
      q: 'Look way up north near the icy Arctic. Which giant snowy place is the BIGGEST state in the United States?',
      opts: ['Alaska', 'Florida', 'Hawaii', 'New York'],
      answer: 'Alaska',
      clue1: 'Grizzly bears catch salmon in its icy rivers, and bright Northern Lights dance in its winter sky.',
      clue2: 'It sits next to Canada in the far northwest and starts with A.',
      fact: 'Alaska is more than twice as big as Texas and has over 100,000 glaciers — more than half of all the glaciers in the United States.'
    },
    {
      id: 'e_geo_florida', level: 'easy', theme: 'geo', media: 'map', map: { lat: 28.0, lon: -82.0, zoom: 4.4, pin: [27.8, -81.7], label: 'Florida' }, chip: 'Florida',
      q: 'Look at this long sunny finger of land sticking down into warm ocean water, where alligators live. Which US state is it?',
      opts: ['Florida', 'Alaska', 'Colorado', 'Maine'],
      answer: 'Florida',
      clue1: 'Oranges grow in its sunny groves, and space rockets blast off from its eastern beach.',
      clue2: 'It is nicknamed the Sunshine State and starts with F.',
      fact: 'Florida is a peninsula — land surrounded by water on three sides — and its Everglades wetlands are the only place on Earth where both alligators and crocodiles live in the wild.'
    },
    {
      id: 'e_geo_uk', level: 'easy', theme: 'geo', media: 'map', map: { lat: 54.5, lon: -2.5, zoom: 4.5, pin: [54.5, -2.5], label: 'United Kingdom' }, chip: 'United Kingdom',
      q: 'This green island country in Europe is home to red double-decker buses, castles, and the city of London. Which country is it?',
      opts: ['United Kingdom', 'Egypt', 'Mexico', 'India'],
      answer: 'United Kingdom',
      clue1: 'England, Scotland, Wales, and Northern Ireland all belong to this island nation.',
      clue2: 'King Charles and the famous clock tower Big Ben are found here.',
      fact: 'The United Kingdom sits across a narrow strip of sea from France — and today high-speed trains zoom right underneath the ocean in the Channel Tunnel.'
    },
    {
      id: 'e_geo_south_america', level: 'easy', theme: 'geo', media: 'map', map: { lat: -20.0, lon: -60.0, zoom: 2.0, pin: [-15.0, -60.0], label: 'South America' }, chip: 'South America',
      q: 'Look at this big continent below North America, where llamas climb tall mountains and monkeys swing in rainforests. Which continent is it?',
      opts: ['South America', 'Europe', 'Asia', 'Antarctica'],
      answer: 'South America',
      clue1: 'Look at its name clue: it sits directly SOUTH of North America.',
      clue2: 'Brazil, Peru, and Argentina are all countries on this continent.',
      fact: 'South America holds the world\'s biggest rainforest (the Amazon), the longest mountain chain on land (the Andes), and the world\'s tallest waterfall (Angel Falls).'
    },
    {
      id: 'e_geo_pacific', level: 'easy', theme: 'geo', media: 'map', map: { lat: 6.0, lon: -140.0, zoom: 1.8, pin: [5.0, -145.0], label: 'Pacific Ocean' }, chip: 'Pacific Ocean',
      q: 'Look at this enormous stretch of blue water west of America. It is the BIGGEST ocean on Earth. What is it called?',
      opts: ['Pacific Ocean', 'Atlantic Ocean', 'Arctic Ocean', 'Indian Ocean'],
      answer: 'Pacific Ocean',
      clue1: 'Hawaii sits right in the middle of it, and California\'s beaches face it.',
      clue2: 'Its name means "peaceful" and starts with the letter P.',
      fact: 'The Pacific Ocean is so huge that all seven continents on Earth could easily fit inside it with water left over.'
    },
    {
      id: 'e_geo_equator', level: 'easy', theme: 'geo', media: 'map', map: { lat: 0.0, lon: 15.0, zoom: 1.6, pin: [0.0, 18.0], route: [[0.0, -175.0], [0.0, 175.0]], label: 'The Equator' }, chip: 'Warm all year',
      q: 'Look at the golden line wrapping right around the middle of Earth, called the Equator. What is the weather like there?',
      opts: ['Warm all year', 'Frozen with snow', 'Always pitch dark', 'No rain ever'],
      answer: 'Warm all year',
      clue1: 'The bright Sun shines almost straight down on the middle of Earth every single month.',
      clue2: 'Steamy green rainforests and sunny beaches stretch along this warm middle belt.',
      fact: 'Along the Equator, day and night are almost equal — about 12 hours of sunshine and 12 hours of night every single day of the year.'
    },

    // --- Medium: +16 Geography & Live Map Questions (Ages 6–8, 4 choices) ---
    {
      id: 'm_geo_continents', level: 'medium', theme: 'geo', media: 'map', map: { lat: 18.0, lon: 10.0, zoom: 1.3, pin: [15.0, 20.0], pins: [[44, -100], [-15, -60], [50, 15], [10, 20], [40, 95], [-25, 134], [-78, 20]], label: '7 Continents' }, chip: 'Seven continents',
      q: 'Look across this whole map of Earth with pins on every big landmass. How many continents are there in the world?',
      opts: ['Seven', 'Five', 'Nine', 'Twelve'],
      answer: 'Seven',
      clue1: 'Count them on your fingers: North America, South America, Europe, Africa, Asia, Australia, and Antarctica.',
      clue2: 'There is one for every day of the week.',
      fact: 'Asia is the biggest continent (with more than half of all people on Earth), while Australia is the smallest and Antarctica is the coldest.'
    },
    {
      id: 'm_geo_atlantic', level: 'medium', theme: 'geo', media: 'map', map: { lat: 28.0, lon: -42.0, zoom: 2.0, pin: [34.0, -40.0], route: [[40.7, -74.0], [46.0, -40.0], [51.5, -0.1]], label: 'Atlantic Ocean' }, chip: 'Atlantic Ocean',
      q: 'Look at the flight path between New York and London. Which big ocean lies between North America and Europe?',
      opts: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean'],
      answer: 'Atlantic Ocean',
      clue1: 'Early sailing ships like the Mayflower crossed this ocean to reach America.',
      clue2: 'It is Earth\'s second-biggest ocean, starting with A.',
      fact: 'Because Earth\'s crust spreads apart down the middle of the seafloor, the Atlantic Ocean actually grows about an inch wider every year — roughly as fast as your fingernails grow.'
    },
    {
      id: 'm_geo_nile', level: 'medium', theme: 'geo', media: 'map', map: { lat: 17.0, lon: 31.0, zoom: 3.0, pin: [24.0, 32.9], route: [[-1.0, 33.0], [4.9, 31.6], [15.6, 32.5], [24.1, 32.9], [30.0, 31.2], [31.5, 31.0]], label: 'Nile River, Africa' }, chip: 'Nile River',
      q: 'Look at the golden line snaking north through Africa\'s desert all the way to the sea in Egypt. Which famous river is it?',
      opts: ['Nile River', 'Amazon River', 'Mississippi River', 'Colorado River'],
      answer: 'Nile River',
      clue1: 'Ancient Egyptian pyramids and temples were built right along its fertile banks.',
      clue2: 'It is the longest river in Africa, starting with N.',
      fact: 'Unlike most rivers people picture, the Nile flows from south to north for over 4,100 miles across 11 African countries before emptying into the Mediterranean Sea.'
    },
    {
      id: 'm_geo_mississippi', level: 'medium', theme: 'geo', media: 'map', map: { lat: 37.5, lon: -91.0, zoom: 3.5, pin: [35.1, -90.0], route: [[47.2, -95.2], [44.9, -93.2], [38.6, -90.2], [35.1, -90.0], [29.9, -90.1], [29.1, -89.2]], label: 'Mississippi River' }, chip: 'Mississippi River',
      q: 'This famous American river winds south down the middle of the United States into the Gulf of Mexico. What is it called?',
      opts: ['Mississippi River', 'Amazon River', 'Nile River', 'Thames River'],
      answer: 'Mississippi River',
      clue1: 'Paddlewheel steamboats once carried cargo up and down this river from Minnesota to New Orleans.',
      clue2: 'Its name is famous for being fun to spell: M-I-S-S-I-S-S-I-P-P-I.',
      fact: 'A single raindrop falling at the start of the Mississippi River in northern Minnesota takes about 90 days to travel over 2,300 miles down to the ocean.'
    },
    {
      id: 'm_geo_greatlakes', level: 'medium', theme: 'geo', media: 'map', map: { lat: 45.0, lon: -84.0, zoom: 4.3, pin: [45.5, -84.5], pins: [[47.7, -87.5], [44.0, -87.0], [44.8, -82.4], [42.2, -81.2], [43.7, -77.9]], label: 'The Great Lakes' }, chip: 'Great Lakes',
      q: 'Look at these five giant freshwater lakes sitting along the border between the United States and Canada. What are they called?',
      opts: ['Great Lakes', 'Salt Lakes', 'Crystal Lakes', 'Finger Lakes'],
      answer: 'Great Lakes',
      clue1: 'People remember their five names with the word HOMES: Huron, Ontario, Michigan, Erie, and Superior.',
      clue2: 'Together they are so huge they look like inland oceans from space.',
      fact: 'The five Great Lakes hold about one-fifth of all the liquid fresh surface water on Earth — and Lake Superior alone is big enough to cover all of South Carolina.'
    },
    {
      id: 'm_geo_rockies', level: 'medium', theme: 'geo', media: 'map', map: { lat: 43.0, lon: -108.0, zoom: 3.1, pin: [40.4, -105.7], route: [[54.0, -120.0], [48.5, -114.0], [44.0, -110.5], [40.4, -105.7], [36.0, -105.5]], label: 'Rocky Mountains' }, chip: 'Rocky Mountains',
      q: 'This giant chain of snowy peaks stretches for 3,000 miles down the western side of North America. Which mountain range is it?',
      opts: ['Rocky Mountains', 'Himalayas', 'Alps', 'Andes'],
      answer: 'Rocky Mountains',
      clue1: 'They run through Canada, Montana, Wyoming, and Colorado, where bighorn sheep and elk live.',
      clue2: 'Their name describes what mountains are made of — starting with R.',
      fact: 'The Rocky Mountains act as North America\'s Continental Divide: rain falling on the western slopes flows toward the Pacific Ocean, while rain on the eastern side flows toward the Atlantic.'
    },
    {
      id: 'm_geo_andes', level: 'medium', theme: 'geo', media: 'map', map: { lat: -22.0, lon: -69.0, zoom: 2.6, pin: [-16.0, -69.5], route: [[6.0, -75.5], [-1.5, -78.5], [-13.5, -72.0], [-24.0, -68.0], [-36.0, -70.5], [-51.0, -73.0]], label: 'Andes Mountains' }, chip: 'Andes',
      q: 'Running like a giant rocky spine down the western edge of South America is the LONGEST mountain range on land. What is it called?',
      opts: ['Andes', 'Alps', 'Himalayas', 'Rocky Mountains'],
      answer: 'Andes',
      clue1: 'Llamas, alpacas, and giant soaring condors live high up on its ridges in Peru and Chile.',
      clue2: 'It stretches over 4,300 miles from Colombia down to the icy tip of South America — starting with A.',
      fact: 'The Andes are the longest mountain range on land and the highest outside of Asia. Potatoes and tomatoes were both first farmed in the Andes thousands of years ago.'
    },
    {
      id: 'm_geo_alps', level: 'medium', theme: 'geo', media: 'map', map: { lat: 46.5, lon: 9.5, zoom: 4.6, pin: [46.5, 8.5], route: [[45.5, 6.2], [46.5, 8.0], [47.0, 10.5], [47.2, 13.5], [46.4, 14.8]], label: 'The Alps, Europe' }, chip: 'Alps',
      q: 'Snowy peaks for skiing, mountain trains, and dairy cows curve across Switzerland, France, Italy, and Austria. Which famous mountain range is this?',
      opts: ['Alps', 'Andes', 'Himalayas', 'Rocky Mountains'],
      answer: 'Alps',
      clue1: 'Famous pointed peaks like the Matterhorn and Mont Blanc rise right here in central Europe.',
      clue2: 'Its short four-letter name starts with A.',
      fact: 'The Alps formed tens of millions of years ago when the African tectonic plate pushed north into Europe, crumpling ancient seabed rock into towering snowy peaks.'
    },
    {
      id: 'm_geo_japan_cap', level: 'medium', theme: 'geo', media: 'map', map: { lat: 36.0, lon: 138.0, zoom: 4.4, pin: [35.68, 139.69], label: 'Tokyo, Japan' }, chip: 'Tokyo',
      q: 'This glowing pin marks one of the biggest, brightest cities on Earth on Japan\'s main island. What is the capital of Japan?',
      opts: ['Tokyo', 'Beijing', 'Seoul', 'Bangkok'],
      answer: 'Tokyo',
      clue1: 'Bullet trains zip out of its stations at nearly 200 miles per hour past snowy Mount Fuji.',
      clue2: 'Its five-letter name starts with the letter T.',
      fact: 'Greater Tokyo is the largest city area on Earth, home to over 37 million people — and its famous Shibuya crosswalk lets up to 3,000 walkers cross in one green light.'
    },
    {
      id: 'm_geo_france_cap', level: 'medium', theme: 'geo', media: 'photo', img: 'img/eiffel_tower.jpg', cap: 'Eiffel Tower rising over Paris, France', chip: 'Paris',
      q: 'The sparkling iron Eiffel Tower rises high above the capital city of France. Which city is it?',
      opts: ['Paris', 'London', 'Rome', 'Madrid'],
      answer: 'Paris',
      clue1: 'The River Seine winds right through this city, which is also famous for bakeries and croissants.',
      clue2: 'It is nicknamed the City of Light and starts with P.',
      fact: 'Built for the 1889 World\'s Fair in Paris, the Eiffel Tower was originally meant to stand for only 20 years — until engineers discovered it made a wonderful radio antenna.'
    },
    {
      id: 'm_geo_uk_cap', level: 'medium', theme: 'geo', media: 'map', map: { lat: 53.0, lon: -2.0, zoom: 4.7, pin: [51.51, -0.12], label: 'London, UK' }, chip: 'London',
      q: 'Big Ben, red double-decker buses, and Buckingham Palace sit along the River Thames at this pin. Which capital city is it?',
      opts: ['London', 'Paris', 'Dublin', 'Berlin'],
      answer: 'London',
      clue1: 'It is the capital city of England and the United Kingdom.',
      clue2: 'Think of the bridge in the famous nursery song — starting with L.',
      fact: 'London was founded by the Romans nearly 2,000 years ago as "Londinium". Its Underground subway system, opened in 1863, is the oldest in the world.'
    },
    {
      id: 'm_geo_italy_cap', level: 'medium', theme: 'geo', media: 'map', map: { lat: 42.2, lon: 12.8, zoom: 4.6, pin: [41.9, 12.5], label: 'Rome, Italy' }, chip: 'Rome',
      q: 'Inside this boot-shaped country stands the ancient Colosseum and the capital city of Italy. Which city is it?',
      opts: ['Rome', 'Venice', 'Athens', 'Madrid'],
      answer: 'Rome',
      clue1: 'It was once the capital of the mighty Roman Empire.',
      clue2: 'Its short four-letter name starts with R.',
      fact: 'Rome is nicknamed the Eternal City because people have lived there for nearly 3,000 years. It even contains the world\'s smallest independent country — Vatican City — right inside its streets.'
    },
    {
      id: 'm_geo_us_cap', level: 'medium', theme: 'geo', media: 'map', map: { lat: 39.0, lon: -77.0, zoom: 4.9, pin: [38.9, -77.04], label: 'Washington, D.C.' }, chip: 'Washington, D.C.',
      q: 'This pin on the East Coast marks the capital city of the United States, where the President lives in the White House. Which city is it?',
      opts: ['Washington, D.C.', 'New York City', 'Boston', 'Chicago'],
      answer: 'Washington, D.C.',
      clue1: 'It is NOT part of any of the 50 states — it sits in its own special district along the Potomac River.',
      clue2: 'It is named after America\'s very first president.',
      fact: 'Washington, D.C. is home to the White House, the US Capitol, and the Smithsonian museums — which are all free for families to visit.'
    },
    {
      id: 'm_geo_taj', level: 'medium', theme: 'geo', media: 'photo', img: 'img/taj_mahal.jpg', cap: 'White marble Taj Mahal and reflecting pool in Agra, India', chip: 'India',
      q: 'This famous gleaming white marble palace-tomb with a giant dome is the Taj Mahal. Which country is it in?',
      opts: ['India', 'Egypt', 'China', 'Greece'],
      answer: 'India',
      clue1: 'It sits in the city of Agra in South Asia, south of the Himalayas.',
      clue2: 'Its country shares its name with the warm Indian Ocean.',
      fact: 'The Taj Mahal\'s white marble looks pink in the soft morning light, bright white at noon, and golden under the moonlight.'
    },
    {
      id: 'm_geo_texas', level: 'medium', theme: 'geo', media: 'map', map: { lat: 31.5, lon: -99.0, zoom: 4.0, pin: [31.5, -99.5], label: 'Texas' }, chip: 'Texas',
      q: 'Look at this huge southern state bordering Mexico. It is the second-biggest state in the United States, right after Alaska. Which state is it?',
      opts: ['Texas', 'California', 'Florida', 'Montana'],
      answer: 'Texas',
      clue1: 'It is famous for cowboys, NASA\'s Mission Control in Houston, and a single lone star on its flag.',
      clue2: 'Its five-letter name starts with T.',
      fact: 'Texas is bigger than the entire country of France. NASA astronauts talking to Earth from the Moon famously started with the word "Houston" — Texas\'s largest city.'
    },
    {
      id: 'm_geo_med', level: 'medium', theme: 'geo', media: 'map', map: { lat: 36.0, lon: 17.0, zoom: 3.3, pin: [35.5, 18.0], route: [[36.0, -5.5], [37.5, 11.0], [34.5, 22.0], [31.5, 32.3]], label: 'Mediterranean Sea' }, chip: 'Mediterranean Sea',
      q: 'Look at this warm blue sea tucked right between Europe on top and Africa underneath. What is it called?',
      opts: ['Mediterranean Sea', 'Caribbean Sea', 'Red Sea', 'Arctic Ocean'],
      answer: 'Mediterranean Sea',
      clue1: 'Italy, Greece, Spain, and Egypt all have sunny beaches along this enclosed sea.',
      clue2: 'Its name means "in the middle of the land" and starts with M.',
      fact: 'Almost completely surrounded by Europe, Africa, and Asia, the Mediterranean Sea connects to the Atlantic Ocean only through a narrow nine-mile gap near Spain.'
    },

    // --- Medium: +14 Accessible Cross-Topic Questions (Ages 6–8, 4 choices, zero image reuse in Medium) ---
    {
      id: 'm_ani_giraffe_tongue', level: 'medium', theme: 'animals', media: 'photo', img: 'img/giraffe.jpg', cap: 'Giraffe feeding on thorny acacia tree leaves', chip: 'Purple-black tongue',
      q: 'A giraffe\'s tongue is nearly as long as your arm so it can pull leaves off thorny branches. What surprising color is it?',
      opts: ['Purple-black', 'Bright pink', 'Sunny yellow', 'Snow white'],
      answer: 'Purple-black',
      clue1: 'Its tongue sticks out in the blazing African sunshine for hours every day while it eats.',
      clue2: 'Dark skin pigment acts like built-in sunscreen so the tip of its tongue does not get sunburned.',
      fact: 'A giraffe\'s 18-inch tongue is dark purple-black near the tip to protect it from sunburn — and it is tough enough to wrap around sharp acacia thorns without getting poked.'
    },
    {
      id: 'm_ani_elephant_ears', level: 'medium', theme: 'animals', media: 'photo', img: 'img/elephant.jpg', cap: 'African elephant flapping its wide ears', chip: 'Cool down body',
      q: 'African elephants have giant floppy ears bigger than kitchen tables. Besides helping them hear, what else do their ears do on hot days?',
      opts: ['Cool down their body', 'Help them swim faster', 'Store extra water', 'Shade their eyes only'],
      answer: 'Cool down their body',
      clue1: 'Elephants cannot sweat like humans do when the African sun gets scorching hot.',
      clue2: 'Flapping their thin ears works just like giant hand fans cooling warm blood flowing through them.',
      fact: 'An African elephant\'s ears are packed with tiny blood vessels close to the skin. Flapping them can cool the blood inside by over 10 degrees before it flows back into the body.'
    },
    {
      id: 'm_nat_lightning', level: 'medium', theme: 'nature', media: 'photo', img: 'img/lightning.jpg', cap: 'Bright lightning bolts flashing across a storm sky', chip: 'Light is faster',
      q: 'Lightning and thunder happen at the exact same instant during a storm. Why do we always SEE the lightning BEFORE we hear the thunder?',
      opts: ['Light travels faster than sound', 'Thunder starts later in clouds', 'Wind slows the flash down', 'Rain muffles light waves'],
      answer: 'Light travels faster than sound',
      clue1: 'Flashlight beams reach across a whole field almost instantly, while a distant shout takes a moment to reach your ears.',
      clue2: 'Light zooms nearly a million times faster than sound waves through air.',
      fact: 'You can estimate how far away a lightning strike was: count the seconds between the flash and the boom, then divide by five to get the rough distance in miles.',
      tryThis: 'During the next safe indoor thunderstorm, count "one-Mississippi, two-Mississippi" after a flash. Every five seconds means the storm is about one mile away.'
    },
    {
      id: 'm_nat_rainbow_top', level: 'medium', theme: 'nature', media: 'photo', img: 'img/rainbow.jpg', cap: 'Primary rainbow arching across a valley sky', chip: 'Red on top',
      q: 'Look closely at the colored bands of a rainbow arching across the sky. Which color is ALWAYS on the very TOP outside edge?',
      opts: ['Red', 'Blue', 'Yellow', 'Purple'],
      answer: 'Red',
      clue1: 'Remember the classic rainbow name ROY G. BIV — starting with the first letter R.',
      clue2: 'Red sits on top, followed by orange, yellow, green, blue, and violet on the bottom inside edge.',
      fact: 'In a single rainbow, red always bends the least inside raindrops so it forms the outer top arch. In a rare double rainbow, the faint second arch flips upside down with red on the bottom.'
    },
    {
      id: 'm_sci_fossil', level: 'medium', theme: 'science', media: 'photo', img: 'img/ammonite.jpg', cap: 'Spiral ammonite shell preserved in stone', chip: 'Fossil',
      q: 'Millions of years ago, this spiral shell belonged to a swimming sea animal before slowly turning into stone. What do scientists call hardened ancient remains like this?',
      opts: ['Fossil', 'Crystal', 'Meteor', 'Magnet'],
      answer: 'Fossil',
      clue1: 'Dinosaur bones, ancient footprints, and pressed leaves found inside rock are all examples of these.',
      clue2: 'The word comes from Latin meaning "dug up" and starts with F.',
      fact: 'Fossils form when mud or sand buries a plant or animal quickly, and over millions of years minerals slowly replace the shell or bone to turn it into rock.'
    },
    {
      id: 'm_sci_finger_twins', level: 'medium', theme: 'science', media: 'photo', img: 'img/fingerprint.jpg', cap: 'Swirling friction ridges on a human fingertip', chip: 'Different fingerprints',
      q: 'Look closely at the tiny swirly ridges on a fingertip. Even identical twins who look the exact same have what kind of fingerprints?',
      opts: ['Different fingerprints', 'Exact same fingerprints', 'Smooth blank fingertips', 'Double-wide fingerprints'],
      answer: 'Different fingerprints',
      clue1: 'Fingerprints form before birth from tiny random bumps and movements inside the womb, not just from DNA.',
      clue2: 'Not even two identical twins share the same swirls and loops.',
      fact: 'Every finger on your hands has its own unique pattern of loops, whorls, or arches — and those ridges also help your fingers grip smooth objects without slipping.'
    },
    {
      id: 'm_his_liberty_gift', level: 'medium', theme: 'history', media: 'photo', img: 'img/statue_liberty.jpg', cap: 'Statue of Liberty standing in New York Harbor', chip: 'Gift from France',
      q: 'The Statue of Liberty arrived in New York Harbor packed inside 214 wooden crates in 1885. Which country gave her to the United States as a friendship gift?',
      opts: ['France', 'England', 'Spain', 'Italy'],
      answer: 'France',
      clue1: 'The same engineer who later built the Eiffel Tower helped design her strong inner iron skeleton.',
      clue2: 'She was built in Paris before being shipped across the Atlantic Ocean — from a country starting with F.',
      fact: 'French sculptor Frédéric Auguste Bartholdi designed the Statue of Liberty and Gustave Eiffel built her iron frame. American schoolchildren even donated pennies to help pay for her stone pedestal.'
    },
    {
      id: 'm_his_greatwall', level: 'medium', theme: 'history', media: 'photo', img: 'img/great_wall.jpg', cap: 'Great Wall of China winding across mountain ridges', chip: 'Keep out invaders',
      q: 'The Great Wall of China stretches thousands of miles across steep mountains and deserts. Why did ancient emperors build it?',
      opts: ['Keep out invaders', 'Stop ocean floods', 'Guide lost sailors', 'Carry river water'],
      answer: 'Keep out invaders',
      clue1: 'Watchtowers along the top let guards spot riders approaching from far away and send smoke signals.',
      clue2: 'Think of why castles also have tall, thick stone walls all around them.',
      fact: 'Different Chinese dynasties built and linked sections of the Great Wall over more than 2,000 years. Soldiers atop the watchtowers sent fast warning messages using smoke by day and firelight by night.'
    },
    {
      id: 'm_his_mammoth_fur', level: 'medium', theme: 'history', media: 'photo', img: 'img/woolly_mammoth.jpg', cap: 'Life-size model of a shaggy woolly mammoth', chip: 'Stay warm in Ice Age',
      q: 'Thousands of years ago, giant woolly mammoths roamed Earth. Unlike modern elephants, why were mammoths covered in long shaggy fur?',
      opts: ['Stay warm in the Ice Age', 'Float easily across oceans', 'Hide in green jungles', 'Block bright desert heat'],
      answer: 'Stay warm in the Ice Age',
      clue1: 'Mammoths lived across snowy, windy plains in northern Europe, Asia, and North America.',
      clue2: 'Their fur coat grew up to three feet long over a thick layer of fat — just like a heavy winter parka.',
      fact: 'Woolly mammoths also had much smaller ears than African elephants so they would not lose precious body heat in freezing winds.'
    },
    {
      id: 'm_art_piano_pitch', level: 'medium', theme: 'art', media: 'photo', img: 'img/piano_keys.jpg', cap: 'White and black keys along a piano keyboard', chip: 'Low to high',
      q: 'When you press piano keys moving from the LEFT side all the way toward the RIGHT side, how do the musical notes change?',
      opts: ['From low to high', 'From high to low', 'From loud to soft', 'From fast to slow'],
      answer: 'From low to high',
      clue1: 'Think about the booming thunder notes on one end and tiny twinkling bell notes on the other.',
      clue2: 'Inside the piano, the longest thick strings sit on the left and the shortest thin strings sit on the right.',
      fact: 'Long, heavy strings on the left side of a piano vibrate slowly to make deep bass notes, while short, tight strings on the right vibrate fast to make sparkling high notes.'
    },
    {
      id: 'm_art_sagrada', level: 'medium', theme: 'art', media: 'photo', img: 'img/sagrada.jpg', cap: 'Towering stone spires of the Sagrada Familia in Barcelona', chip: 'Spain',
      q: 'This colorful, fairytale-like church in Barcelona has been under construction for over 140 years. Which European country is it in?',
      opts: ['Spain', 'Germany', 'Norway', 'Brazil'],
      answer: 'Spain',
      clue1: 'Barcelona is a sunny coastal city on the Mediterranean Sea where people speak Spanish and Catalan.',
      clue2: 'Its country shares a border with France and Portugal, starting with S.',
      fact: 'Architect Antoni Gaudí started building the Sagrada Família in Barcelona, Spain in 1882, designing its tall stone pillars to branch out like giant trees inside a sunny forest.'
    },
    {
      id: 'm_wrd_compound', level: 'medium', theme: 'words', media: 'svg', svg: 'odd_compound', cap: 'Combining sun + flower to build the compound word sunflower', chip: 'Elephant',
      q: 'Compound words glue two real smaller words together, like "sunflower" (sun + flower). Which word below is NOT a compound word?',
      opts: ['Elephant', 'Rainbow', 'Starfish', 'Popcorn'],
      answer: 'Elephant',
      clue1: 'Try slicing each word into two real words you already know: rain + bow, star + fish, pop + corn.',
      clue2: 'One animal name cannot be split into two smaller English words.',
      fact: 'English is packed with fun compound words like butterfly, backpack, treehouse, and waterfall — knowing the two smaller parts often gives away what the big word means.'
    },
    {
      id: 'm_wrd_homophone', level: 'medium', theme: 'words', media: 'svg', svg: 'homophone_pair', cap: 'Homophones sound identical aloud but have different meanings', chip: 'Sea and see',
      q: 'Words like "sun" and "son" sound the exact same out loud even though they mean different things. Which pair below sounds the exact same?',
      opts: ['Sea and see', 'Cat and hat', 'Tree and three', 'Ship and sheep'],
      answer: 'Sea and see',
      clue1: 'Tap the Hear button beside each pair and listen closely to whether both words sound identical.',
      clue2: 'One word means the salty blue ocean, and the other means looking with your eyes.',
      fact: 'Words that sound the exact same but have different spellings and meanings are called homophones — like sea/see, blue/blew, and flower/flour.'
    },
    {
      id: 'm_wrd_prefix_un', level: 'medium', theme: 'words', media: 'svg', svg: 'prefix_un', cap: 'Adding the prefix un- to change a word\'s meaning', chip: 'Means the opposite',
      q: 'Think about the words "unhappy", "unlock", and "untie". What does putting "un-" at the start of a word usually do?',
      opts: ['Means the opposite', 'Makes it plural', 'Makes it past tense', 'Makes it bigger'],
      answer: 'Means the opposite',
      clue1: 'Compare "happy" with "unhappy", and "tie your shoes" with "untie your shoes".',
      clue2: 'Adding "un-" flips the word to mean "not" or undoing the action.',
      fact: 'Little word starters like "un-", "re-" (again), and "pre-" (before) are called prefixes. Knowing just a few prefixes helps unlock hundreds of bigger words.'
    },

    // --- Hard: +10 Geography & Live Map Questions (Ages 9–11) ---
    {
      id: 'h_geo_australia_cap', level: 'hard', theme: 'geo', media: 'map', map: { lat: -27.0, lon: 135.0, zoom: 3.1, pin: [-35.28, 149.13], label: 'Canberra, Australia' }, chip: 'Canberra',
      q: 'Sydney and Melbourne are Australia\'s two biggest cities, yet neither one is its capital. What is the actual capital of Australia?',
      opts: ['Canberra', 'Sydney', 'Melbourne', 'Perth', 'Brisbane'],
      answer: 'Canberra',
      clue1: 'Sydney and Melbourne argued so fiercely over which should be capital that Australia built a brand-new planned city right between them.',
      clue2: 'Located inland in southeastern Australia, its name starts with C.',
      fact: 'Chosen as a compromise in 1908, Canberra was designed from scratch around a man-made lake and wide tree-lined avenues — earning it the nickname "the Bush Capital".'
    },
    {
      id: 'h_geo_brazil_cap', level: 'hard', theme: 'geo', media: 'map', map: { lat: -15.0, lon: -53.0, zoom: 3.1, pin: [-15.79, -47.88], label: 'Brasília, Brazil' }, chip: 'Brasília',
      q: 'Built from scratch in the 1950s in the shape of a giant airplane seen from above, what is the capital city of Brazil?',
      opts: ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Buenos Aires'],
      answer: 'Brasília',
      clue1: 'Rio de Janeiro used to be Brazil\'s capital, until leaders built a new central capital far inland from the coast.',
      clue2: 'Its name looks almost identical to the country name itself.',
      fact: 'Designed by urban planner Lúcio Costa and architect Oscar Niemeyer, Brasília was built in just 41 months and opened in 1960 to encourage growth in Brazil\'s central highlands.'
    },
    {
      id: 'h_geo_canada_cap', level: 'hard', theme: 'geo', media: 'map', map: { lat: 48.0, lon: -82.0, zoom: 3.7, pin: [45.42, -75.7], label: 'Ottawa, Canada' }, chip: 'Ottawa',
      q: 'Toronto is Canada\'s largest city, but its national capital sits farther east along a river between Ontario and Quebec. What is Canada\'s capital?',
      opts: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
      answer: 'Ottawa',
      clue1: 'Every winter, its frozen Rideau Canal turns into one of the world\'s longest outdoor ice-skating rinks.',
      clue2: 'Queen Victoria picked this lumber town in 1857 — starting with O.',
      fact: 'Ottawa sits right on the border between English-speaking Ontario and French-speaking Quebec, and Parliament Hill overlooks the Ottawa River.'
    },
    {
      id: 'h_geo_greenwich', level: 'hard', theme: 'geo', media: 'map', map: { lat: 48.0, lon: 0.0, zoom: 3.5, pin: [51.48, 0.0], route: [[62.0, 0.0], [20.0, 0.0]], label: 'Greenwich (0° Longitude)' }, chip: 'Greenwich',
      q: 'Zero degrees longitude — the Prime Meridian from which the world\'s time zones are measured — runs through the Royal Observatory in which London borough?',
      opts: ['Greenwich', 'Oxford', 'Cambridge', 'Dover'],
      answer: 'Greenwich',
      clue1: 'Visitors there can stand with one foot in the Eastern Hemisphere and one foot in the Western Hemisphere.',
      clue2: 'Its initials appear in GMT (___ Mean Time), starting with G.',
      fact: 'In 1884, representatives from 25 countries agreed to place 0 degrees longitude at the Royal Observatory in Greenwich, London, because most sea charts already used it.'
    },
    {
      id: 'h_geo_danube', level: 'hard', theme: 'geo', media: 'map', map: { lat: 46.8, lon: 18.0, zoom: 4.0, pin: [47.5, 19.04], route: [[48.0, 8.2], [48.2, 16.4], [47.5, 19.0], [44.8, 20.5], [44.0, 26.0], [45.2, 29.6]], label: 'Danube River (10 countries)' }, chip: 'Danube River',
      q: 'Flowing through or bordering 10 different European countries — more countries than any other river on Earth — which famous river is traced here?',
      opts: ['Danube River', 'Rhine River', 'Thames River', 'Seine River', 'Volga River'],
      answer: 'Danube River',
      clue1: 'It flows eastward through four national capitals: Vienna, Bratislava, Budapest, and Belgrade before reaching the Black Sea.',
      clue2: 'Composer Johann Strauss wrote a famous waltz about this "Blue" river — starting with D.',
      fact: 'Starting in Germany\'s Black Forest and flowing 1,770 miles to the Black Sea, the Danube passes through or borders 10 countries — more than even the Nile or Amazon.'
    },
    {
      id: 'h_geo_kilimanjaro', level: 'hard', theme: 'geo', media: 'map', map: { lat: -4.0, lon: 36.0, zoom: 4.3, pin: [-3.07, 37.35], label: 'Mount Kilimanjaro, Tanzania' }, chip: 'Mount Kilimanjaro',
      q: 'Rising over 19,300 feet near the Equator in Tanzania yet topped with snow and glaciers, what is the tallest mountain in all of Africa?',
      opts: ['Mount Kilimanjaro', 'Mount Everest', 'Mount Fuji', 'Matterhorn'],
      answer: 'Mount Kilimanjaro',
      clue1: 'Unlike mountains in long chains, this dormant volcano rises all by itself above the East African savanna.',
      clue2: 'Hikers climb from warm rainforest at the base to freezing arctic ice at the top — starting with K.',
      fact: 'Mount Kilimanjaro is the tallest free-standing mountain on Earth, soaring nearly 16,000 feet straight above its surrounding plains in Tanzania.'
    },
    {
      id: 'h_geo_barrier_reef', level: 'hard', theme: 'geo', media: 'map', map: { lat: -18.5, lon: 146.5, zoom: 4.1, pin: [-18.3, 147.7], route: [[-11.5, 143.8], [-15.5, 145.8], [-18.5, 147.6], [-21.5, 151.5], [-23.8, 152.4]], label: 'Great Barrier Reef' }, chip: 'Great Barrier Reef',
      q: 'Stretching over 1,400 miles off northeastern Australia, this is the largest coral reef system on Earth — visible even from space. What is it called?',
      opts: ['Great Barrier Reef', 'Belize Barrier Reef', 'Ring of Fire', 'Mariana Reef'],
      answer: 'Great Barrier Reef',
      clue1: 'It is made of nearly 3,000 individual reefs and 900 islands in the Coral Sea off Queensland.',
      clue2: 'Its three-word name begins with "Great".',
      fact: 'The Great Barrier Reef is the largest living structure on Earth, built over thousands of years by billions of tiny coral polyps and home to over 1,500 kinds of fish.'
    },
    {
      id: 'h_geo_gobi', level: 'hard', theme: 'geo', media: 'map', map: { lat: 43.0, lon: 103.0, zoom: 3.6, pin: [42.5, 104.0], label: 'Gobi Desert' }, chip: 'Gobi Desert',
      q: 'Stretching across northern China and southern Mongolia, this vast cold desert is famous for dinosaur fossils and winter snowstorms. What is it called?',
      opts: ['Gobi Desert', 'Sahara Desert', 'Mojave Desert', 'Kalahari Desert'],
      answer: 'Gobi Desert',
      clue1: 'The giant Himalayas to the south block wet monsoon clouds from ever reaching this high Asian plateau.',
      clue2: 'Paleontologists uncovered the first fossilized dinosaur eggs ever identified here — starting with G.',
      fact: 'The Gobi is a "rain-shadow" desert where temperatures swing wildly from over 100 degrees Fahrenheit in summer down to minus 40 in winter, and double-humped Bactrian camels live wild.'
    },
    {
      id: 'h_geo_norway', level: 'hard', theme: 'geo', media: 'map', map: { lat: 62.0, lon: 10.0, zoom: 3.8, pin: [61.2, 6.6], label: 'Norway\'s Fjords' }, chip: 'Norway',
      q: 'Carved by giant Ice Age glaciers along Europe\'s far northwestern coast, deep steep-walled sea inlets called fjords line which country?',
      opts: ['Norway', 'Switzerland', 'Portugal', 'Poland'],
      answer: 'Norway',
      clue1: 'The word "fjord" itself comes from the Old Norse language spoken by Vikings who sailed from here.',
      clue2: 'This long Scandinavian country borders Sweden along the North Atlantic and starts with N.',
      fact: 'Norway has over 1,000 glacial fjords. Its longest, Sognefjord, stretches 127 miles inland and plunges over 4,200 feet deep — deeper than many coastal seas.'
    },
    {
      id: 'h_geo_death_valley', level: 'hard', theme: 'geo', media: 'map', map: { lat: 36.5, lon: -117.0, zoom: 4.8, pin: [36.24, -116.82], label: 'Death Valley, California' }, chip: 'Death Valley',
      q: 'At 282 feet below sea level, this scorching California desert basin holds both the lowest elevation and hottest air temperature ever recorded in North America. What is it called?',
      opts: ['Death Valley', 'Grand Canyon', 'Yellowstone', 'Everglades'],
      answer: 'Death Valley',
      clue1: 'Forty-niners searching for California gold in 1849 gave this parched valley its dramatic name after struggling across it.',
      clue2: 'Its lowest salt flat is called Badwater Basin, sitting inside a famous national park in eastern California.',
      fact: 'Badwater Basin in Death Valley sits 282 feet below sea level — yet just 85 miles away rises Mount Whitney, the highest peak in the contiguous United States at 14,505 feet.'
    },

    // --- Extra Hard: +12 Geography & Live Map Questions (Ages 11+) ---
    {
      id: 'x_geo_lesotho', level: 'extra', theme: 'geo', media: 'map', map: { lat: -29.5, lon: 26.0, zoom: 4.3, pin: [-29.6, 28.2], label: 'Lesotho' }, chip: 'Lesotho',
      q: 'Completely surrounded on every single side by South Africa, this mountainous kingdom is one of only three enclaved countries on Earth. What is it called?',
      opts: ['Lesotho', 'Botswana', 'Namibia', 'Zimbabwe', 'Zambia'],
      answer: 'Lesotho',
      clue1: 'Nicknamed the "Kingdom in the Sky", its entire territory sits over 4,500 feet above sea level — the highest lowest-point of any country.',
      clue2: 'Alongside Vatican City and San Marino in Italy, it is the only nation completely inside another country — starting with L.',
      fact: 'Lesotho is the only independent nation on Earth whose entire land area lies more than 1,000 meters (3,280 feet) above sea level, so snow falls regularly in its southern winter.'
    },
    {
      id: 'x_geo_caspian', level: 'extra', theme: 'geo', media: 'map', map: { lat: 42.0, lon: 51.0, zoom: 4.0, pin: [41.5, 50.8], label: 'Caspian Sea' }, chip: 'Caspian Sea',
      q: 'Despite its name, this vast saltwater body bordered by five countries between Europe and Asia is actually the largest enclosed lake on Earth by surface area. What is it called?',
      opts: ['Caspian Sea', 'Black Sea', 'Aral Sea', 'Red Sea', 'Mediterranean Sea'],
      answer: 'Caspian Sea',
      clue1: 'Russia, Kazakhstan, Turkmenistan, Iran, and Azerbaijan all share its coastline, and Europe\'s longest river (the Volga) empties into it.',
      clue2: 'Its water is about one-third as salty as the ocean, and its name starts with C.',
      fact: 'Covering roughly 143,000 square miles — larger than Japan — the Caspian Sea is landlocked with no natural outlet to the ocean, making it Earth\'s largest lake by area.'
    },
    {
      id: 'x_geo_titicaca', level: 'extra', theme: 'geo', media: 'map', map: { lat: -16.0, lon: -69.5, zoom: 4.8, pin: [-15.8, -69.4], label: 'Lake Titicaca' }, chip: 'Lake Titicaca',
      q: 'Perched at 12,500 feet high in the Andes between Peru and Bolivia, what is the world\'s highest large navigable lake?',
      opts: ['Lake Titicaca', 'Lake Victoria', 'Lake Superior', 'Lake Geneva', 'Lake Como'],
      answer: 'Lake Titicaca',
      clue1: 'The indigenous Uros people famously build entire floating islands, homes, and boats on its waters using bundled totora reeds.',
      clue2: 'In the Inca creation story, the sun god Inti emerged from its sparkling waters — starting with T.',
      fact: 'At 12,507 feet above sea level, Lake Titicaca is higher than most Rocky Mountain ski summits yet holds enough water to moderate the climate so potatoes and quinoa grow along its shores.'
    },
    {
      id: 'x_geo_svalbard', level: 'extra', theme: 'geo', media: 'map', map: { lat: 77.0, lon: 16.0, zoom: 3.5, pin: [78.22, 15.63], label: 'Svalbard, Norway' }, chip: 'Svalbard',
      q: 'High above the Arctic Circle inside a frozen mountain, the Global Seed Vault backs up over a million crop seed samples on which Norwegian archipelago?',
      opts: ['Svalbard', 'Faroe Islands', 'Greenland', 'Azores', 'Aleutian Islands'],
      answer: 'Svalbard',
      clue1: 'Polar bears live alongside its tiny town of Longyearbyen, where the Sun never rises for nearly four months of winter.',
      clue2: 'Deep permafrost keeps the vault naturally chilled even if power fails — starting with S.',
      fact: 'Opened in 2008 on Spitsbergen in the Svalbard archipelago, the Global Seed Vault acts as a backup library for humanity\'s food crops in case war or disaster destroys seed banks elsewhere.'
    },
    {
      id: 'x_geo_horn', level: 'extra', theme: 'geo', media: 'map', map: { lat: -53.0, lon: -69.0, zoom: 3.9, pin: [-55.98, -67.27], route: [[-52.0, -76.5], [-56.4, -67.3], [-52.5, -62.0]], label: 'Cape Horn, Chile' }, chip: 'Cape Horn',
      q: 'Before the Panama Canal opened, sailing ships braved fierce Southern Ocean winds and giant waves rounding this rocky headland at the tip of South America. What is it called?',
      opts: ['Cape Horn', 'Cape of Good Hope', 'Cape Cod', 'Cape Canaveral', 'Cape Verde'],
      answer: 'Cape Horn',
      clue1: 'Dutch explorers named it in 1616 after their hometown of Hoorn in the Netherlands.',
      clue2: 'It sits on a rocky Chilean island just north of the Drake Passage toward Antarctica.',
      fact: 'Because no land blocks winds circling Antarctica at that latitude, Cape Horn earned a fearsome reputation among sailors for hurricane-force gales, icebergs, and towering waves.'
    },
    {
      id: 'x_geo_hormuz', level: 'extra', theme: 'geo', media: 'map', map: { lat: 26.5, lon: 55.5, zoom: 4.8, pin: [26.6, 56.3], label: 'Strait of Hormuz' }, chip: 'Strait of Hormuz',
      q: 'Narrowing to just 21 miles wide between Iran and Oman, roughly one-fifth of the world\'s seaborne oil passes through which strategic waterway?',
      opts: ['Strait of Hormuz', 'Strait of Gibraltar', 'Bering Strait', 'Strait of Magellan', 'Dover Strait'],
      answer: 'Strait of Hormuz',
      clue1: 'It is the only sea passage connecting the Persian Gulf out to the Gulf of Oman and the Arabian Sea.',
      clue2: 'Its name starts with the letter H.',
      fact: 'Even though the Strait of Hormuz is 21 miles wide at its narrowest choke point, the deep shipping lanes for giant supertankers are only two miles wide in each direction.'
    },
    {
      id: 'x_geo_kiribati', level: 'extra', theme: 'geo', media: 'map', map: { lat: 1.5, lon: -157.4, zoom: 2.3, pin: [1.87, -157.4], route: [[0.0, -179.0], [0.0, -120.0]], label: 'Kiribati' }, chip: 'Kiribati',
      q: 'Spread across millions of square miles of the central Pacific, which coral-atoll nation is the ONLY country on Earth located in all four hemispheres (North, South, East, and West)?',
      opts: ['Kiribati', 'Fiji', 'Samoa', 'Tonga', 'Maldives'],
      answer: 'Kiribati',
      clue1: 'Its 33 low-lying atolls straddle both the Equator and the 180-degree longitude line.',
      clue2: 'Pronounced "Kee-ree-bass", its name comes from the local spelling of the Gilbert Islands — starting with K.',
      fact: 'Because Kiribati shifted the International Date Line eastward in 1995 so all its islands share the same calendar day, its Line Islands are the very first inhabited places on Earth to welcome each New Year.'
    },
    {
      id: 'x_geo_bhutan', level: 'extra', theme: 'geo', media: 'map', map: { lat: 27.5, lon: 90.0, zoom: 4.9, pin: [27.5, 90.4], label: 'Bhutan' }, chip: 'Bhutan',
      q: 'Tucked high in the eastern Himalayas between India and China, which landlocked kingdom famously measures "Gross National Happiness" alongside economic output?',
      opts: ['Bhutan', 'Nepal', 'Laos', 'Mongolia', 'Kyrgyzstan'],
      answer: 'Bhutan',
      clue1: 'Its constitution requires at least 60% of the country to remain covered by forest forever, making it carbon-negative.',
      clue2: 'Locals call it "Druk Yul" (Land of the Thunder Dragon), and its English name starts with B.',
      fact: 'Bhutan\'s thick mountain forests absorb far more carbon dioxide than the whole country produces, and its capital Thimphu is famous for having zero traffic lights.'
    },
    {
      id: 'x_geo_reykjavik', level: 'extra', theme: 'geo', media: 'map', map: { lat: 64.5, lon: -19.0, zoom: 4.4, pin: [64.15, -21.94], label: 'Reykjavík, Iceland' }, chip: 'Reykjavík',
      q: 'Sitting at 64 degrees north latitude near the Arctic Circle, what is the northernmost capital of any sovereign country on Earth?',
      opts: ['Reykjavík', 'Oslo', 'Helsinki', 'Ottawa', 'Stockholm'],
      answer: 'Reykjavík',
      clue1: 'Its name means "Smoky Bay" in Old Norse — named by Viking settlers who saw steam rising from coastal hot springs.',
      clue2: 'It is the capital of Iceland, starting with R.',
      fact: 'At midsummer in June, Reykjavík gets nearly 21 hours of continuous daylight and twilight never turns fully dark — while in December the Sun barely rises for four hours.'
    },
    {
      id: 'x_geo_chimborazo', level: 'extra', theme: 'geo', media: 'map', map: { lat: -1.5, lon: -78.5, zoom: 4.9, pin: [-1.47, -78.82], label: 'Mount Chimborazo, Ecuador' }, chip: 'Mount Chimborazo',
      q: 'Because spinning Earth bulges outward at the Equator, the summit of which Ecuadorian volcano is actually farther from Earth\'s center than the top of Mount Everest?',
      opts: ['Mount Chimborazo', 'Mount Kilimanjaro', 'Mount Fuji', 'Mount Rainier', 'Mont Blanc'],
      answer: 'Mount Chimborazo',
      clue1: 'Even though Everest stands higher above sea level, Earth\'s radius at the Equator is about 13 miles wider than at the poles.',
      clue2: 'Sitting just one degree south of the Equator in Ecuador\'s Andes, its name starts with Ch-.',
      fact: 'Because Earth is slightly squashed at the poles and bulges at the Equator, standing atop Mount Chimborazo puts you about 1.3 miles farther from Earth\'s center — and closer to the stars — than standing atop Mount Everest.'
    },
    {
      id: 'x_geo_uzbekistan', level: 'extra', theme: 'geo', media: 'map', map: { lat: 41.0, lon: 64.0, zoom: 4.0, pin: [41.3, 64.6], label: 'Uzbekistan' }, chip: 'Uzbekistan',
      q: 'Along with tiny Liechtenstein in Europe, which Central Asian country is "doubly landlocked" — meaning you must cross at least TWO national borders to reach an open ocean?',
      opts: ['Uzbekistan', 'Kazakhstan', 'Mongolia', 'Bolivia', 'Afghanistan'],
      answer: 'Uzbekistan',
      clue1: 'Its Silk Road oasis cities of Samarkand and Bukhara sit in the heart of Central Asia, surrounded by five other landlocked nations.',
      clue2: 'Its name starts with the letter U.',
      fact: 'Only two countries on Earth are doubly landlocked: Uzbekistan (surrounded by Kazakhstan, Kyrgyzstan, Tajikistan, Afghanistan, and Turkmenistan) and Liechtenstein (between Switzerland and Austria).'
    },
    {
      id: 'x_geo_victoria_falls', level: 'extra', theme: 'geo', media: 'map', map: { lat: -17.5, lon: 26.0, zoom: 4.6, pin: [-17.92, 25.86], label: 'Victoria Falls (Mosi-oa-Tunya)' }, chip: 'Victoria Falls',
      q: 'Known locally as "Mosi-oa-Tunya" ("The Smoke That Thunders"), this mile-wide curtain of water plunges into a narrow gorge on the Zambezi River between Zambia and Zimbabwe. What is it called?',
      opts: ['Victoria Falls', 'Niagara Falls', 'Angel Falls', 'Iguazu Falls', 'Yosemite Falls'],
      answer: 'Victoria Falls',
      clue1: 'During peak flood season, its rising mist column can be seen from over 12 miles away and feeds a tiny rainforest right across the gorge.',
      clue2: 'Scottish explorer David Livingstone named it in 1855 after a British queen.',
      fact: 'Stretching over a mile wide and dropping 354 feet straight into a zigzagging basalt chasm, Victoria Falls forms the largest single sheet of falling water in the world.'
    }
  ];

  return { SVGS, LEVELS, THEMES, QUESTIONS };
})();
