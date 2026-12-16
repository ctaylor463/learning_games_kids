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
      <text x="180" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E669A">S  I  L  E  N  T</text>`)
  };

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
      id: 'ani_octopus', theme: 'animals', media: 'photo', img: 'img/octopus.jpg', cap: 'Common octopus on the ocean floor', chip: 'Three hearts',
      q: 'An octopus has blue blood and an unusual body plan. How many hearts beat inside a single octopus?',
      opts: ['Three hearts', 'One giant heart', 'Two hearts', 'Eight hearts', 'Zero hearts'],
      answer: 'Three hearts',
      clue1: 'It needs extra pumping power because its copper-based blue blood carries less oxygen than red blood.',
      clue2: 'Two hearts pump blood to its gills, and one more pumps blood to the rest of its body.',
      fact: 'An octopus has three hearts and copper-based blue blood. Even stranger, the heart that pumps blood to its body stops beating while it swims, which is why octopuses prefer crawling.'
    },
    {
      id: 'ani_axolotl', theme: 'animals', media: 'photo', img: 'img/axolotl.jpg', cap: 'Axolotl salamander native to lakes near Mexico City', chip: 'Regrowing limbs',
      q: 'This smiling amphibian from Mexico is famous among scientists for what superpower?',
      opts: ['Regrowing lost legs, tail, and even parts of its heart', 'Changing its skin color to match mossy lake stones', 'Producing a bright electric shock in muddy lakes', 'Gliding between tall trees using wide webbed feet'],
      answer: 'Regrowing lost legs, tail, and even parts of its heart',
      clue1: 'Doctors study this animal to learn how living bodies can repair serious injuries without leaving scars.',
      clue2: 'Think of regeneration — growing back missing body parts cleanly.',
      fact: 'Axolotls are salamanders that keep their feathery gills their whole lives. They can regrow entire limbs, spinal cord tissue, and parts of their heart and brain without scarring.'
    },
    {
      id: 'ani_hummingbird', theme: 'animals', media: 'photo', img: 'img/hummingbird.jpg', cap: 'Ruby-throated hummingbird hovering in midair', chip: 'Hover & fly backward',
      q: 'Hummingbirds beat their wings over 50 times every second. What flight trick can they do that almost no other bird can?',
      opts: ['Hover in place and fly straight backward', 'Glide nonstop across the Pacific Ocean', 'Dive 500 feet deep underwater for fish', 'Sleep while soaring high above the clouds'],
      answer: 'Hover in place and fly straight backward',
      clue1: 'Their shoulder joints swivel like a tiny helicopter rotor so their wings push air on both the forward and back strokes.',
      clue2: 'Think about how they pull their long beak neatly back out of a narrow flower.',
      fact: 'Hummingbirds rotate their wings in a figure-eight pattern, giving them lift on every stroke so they can hover motionless, fly sideways, and even zoom backward.'
    },
    {
      id: 'ani_penguin', theme: 'animals', media: 'photo', img: 'img/penguin.jpg', cap: 'Emperor penguins with a chick on Antarctic sea ice', chip: 'Father penguin',
      q: 'In the freezing Antarctic winter, which parent balances the Emperor penguin\'s single egg on its feet for two months without eating?',
      opts: ['The father penguin', 'The mother penguin', 'They swap turns every single day', 'An older brother penguin'],
      answer: 'The father penguin',
      clue1: 'One parent treks far back to the open sea to hunt fish right after the egg is laid.',
      clue2: 'He tucks the egg under a warm belly flap on top of his feet while huddling against blizzards.',
      fact: 'Male Emperor penguins fast for over two months in temperatures below -40 degrees Fahrenheit, balancing the egg off the ice on top of their feet until the mother returns.'
    },
    {
      id: 'ani_narwhal', theme: 'animals', media: 'photo', img: 'img/narwhal.jpg', cap: 'Arctic narwhal surfacing with its spiral tusk', chip: 'Giant spiral tooth',
      q: 'The Arctic narwhal looks like a unicorn of the sea. What is its long spiral tusk actually made of?',
      opts: ['A giant spiral tooth growing through its lip', 'A hardened bone horn growing from its brow', 'A hollow breathing snorkel made of cartilage', 'A long spear-shaped nose bone from its skull'],
      answer: 'A giant spiral tooth growing through its lip',
      clue1: 'It is packed with millions of tiny nerve endings, just like something inside your own mouth when you bite into ice cream.',
      clue2: 'It is actually an overgrown left canine tooth that spirals up to 10 feet long.',
      fact: 'A narwhal\'s tusk is an inside-out spiral tooth packed with millions of nerve endings. Scientists think narwhals use it to sense water temperature, saltiness, and nearby fish.'
    },
    {
      id: 'ani_pangolin', theme: 'animals', media: 'photo', img: 'img/pangolin.jpg', cap: 'Ground pangolin covered in overlapping scales', chip: 'Keratin scales',
      q: 'This shy mammal curls into an armored ball when scared. What are its tough overlapping scales made of?',
      opts: ['Keratin scales', 'Limestone rock plates', 'Beetle-shell chitin', 'Bony turtle plates'],
      answer: 'Keratin scales',
      clue1: 'Human hair, claws, and rhino horns are all built out of this exact same tough protein.',
      clue2: 'It is the same flexible material that forms your own fingernails — starting with K.',
      fact: 'Pangolins are the only mammals completely covered in scales. Their scales are made of keratin — the same protein found in human fingernails — and make up about 20% of their weight.'
    },
    {
      id: 'ani_cheetah', theme: 'animals', media: 'photo', img: 'img/cheetah.jpg', cap: 'Cheetah scanning the African savanna', chip: 'Absorb sun glare',
      q: 'Cheetahs are the fastest land animals on Earth. Why do they have dark black tear-stripe marks running down from their eyes?',
      opts: ['To absorb bright sunlight glare while hunting', 'To warn hungry lions that they are venomous', 'To trap rainwater to drink in the dry desert', 'To help other cheetahs spot them in the dark'],
      answer: 'To absorb bright sunlight glare while hunting',
      clue1: 'Baseball and football players sometimes paint dark black strips right under their eyes for the exact same reason.',
      clue2: 'Unlike most big cats, cheetahs hunt in bright daytime sun and need clear vision.',
      fact: 'Those black tear marks soak up harsh daytime glare from the sun, working like natural anti-glare eye black so cheetahs can focus while sprinting up to 60 miles per hour.'
    },
    {
      id: 'ani_honeybee', theme: 'animals', media: 'photo', img: 'img/honeybee.jpg', cap: 'Honeybee collecting golden pollen from a flower', chip: 'Waggle dance',
      q: 'When a scout honeybee finds a patch of great flowers, how does it tell the rest of the hive the exact direction and distance?',
      opts: ['By performing a figure-eight "waggle dance"', 'By buzzing in rapid Morse-code wing clicks', 'By painting arrows on wax with yellow pollen', 'By flying back and tapping each bee\'s wings', 'By leaving glowing scent trails in the air'],
      answer: 'By performing a figure-eight "waggle dance"',
      clue1: 'The scout moves across the vertical honeycomb inside the dark hive, angling its body relative to the sun.',
      clue2: 'Scientists named this famous bee signal after the shaking dance step it does in the middle.',
      fact: 'The angle of a bee\'s waggle dance shows the direction to the flowers compared to the sun, and the length of the waggle tells hive-mates how far away the flowers are.'
    },
    {
      id: 'ani_blue_whale', theme: 'animals', media: 'photo', img: 'img/blue_whale.jpg', cap: 'Blue whale surfacing in the open ocean', chip: 'Tiny krill',
      q: 'The blue whale is the largest animal ever known to live on Earth — bigger than any dinosaur. What is its main food?',
      opts: ['Tiny shrimp-like krill', 'Giant deep-sea squids', 'Thick ocean kelp forests', 'Large schools of tuna'],
      answer: 'Tiny shrimp-like krill',
      clue1: 'Instead of sharp teeth, blue whales have comb-like baleen plates that act like a giant kitchen strainer.',
      clue2: 'Surprisingly, the biggest animal in the ocean eats some of the tiniest ocean creatures.',
      fact: 'A blue whale gulps huge mouthfuls of seawater and pushes the water out through comb-like baleen plates, trapping up to 4 tons of tiny krill every single day in summer.'
    },
    {
      id: 'ani_chameleon', theme: 'animals', media: 'photo', img: 'img/chameleon.jpg', cap: 'Veiled chameleon standing on a rock', chip: 'Independent eyes',
      q: 'Chameleons are famous for changing color, but what is another astonishing thing their eyes can do?',
      opts: ['Look in two directions at once', 'See right through wooden bark', 'Glow like flashlights in darkness', 'Zoom in from half a mile away'],
      answer: 'Look in two directions at once',
      clue1: 'Each cone-shaped eyelid swivels on its own, giving the chameleon almost a full 360-degree view around its body.',
      clue2: 'One eye can look forward at a bug while the other checks behind for a hungry bird.',
      fact: 'Chameleon eyes swivel separately to scan all around, then lock both eyes forward at the same instant to judge exact distance before firing their sticky tongue.'
    },

    // ==================== 2. EARTH & NATURE (10) ====================
    {
      id: 'nat_volcano', theme: 'nature', media: 'photo', img: 'img/volcano.jpg', cap: 'Glowing molten lava erupting from a volcano', chip: 'Magma vs. lava',
      q: 'Geologists use two different words for melted rock: magma and lava. What is the difference between them?',
      opts: ['Magma is underground; lava has reached the surface', 'Lava is hotter and blue; magma is cooler and grey', 'Magma comes from oceans; lava comes from mountains', 'Lava is solid grey ash; magma is melted rock'],
      answer: 'Magma is underground; lava has reached the surface',
      clue1: 'Both are the exact same molten rock — the name simply changes based on where the rock is located.',
      clue2: 'Think of the moment it breaks out of a volcano into the open air.',
      fact: 'Deep inside Earth\'s crust, molten rock is called magma. The instant it erupts onto Earth\'s surface or ocean floor, scientists call it lava.'
    },
    {
      id: 'nat_aurora', theme: 'nature', media: 'photo', img: 'img/aurora.jpg', cap: 'Green and violet aurora ribbons glowing across a night sky', chip: 'Solar particles',
      q: 'What causes the shimmering green and purple curtains of the Northern Lights (aurora borealis) near the poles?',
      opts: ['Solar particles hitting gases in Earth\'s atmosphere', 'Moonlight reflecting off giant floating sea icebergs', 'High-altitude lightning shining through icy clouds', 'Volcanic gases glowing in the cold polar night air'],
      answer: 'Solar particles hitting gases in Earth\'s atmosphere',
      clue1: 'Earth\'s magnetic field funnels invisible streams of energy from the Sun toward the North and South Poles.',
      clue2: 'When those fast particles collide with oxygen and nitrogen high up in the air, the gases glow like a giant neon sign.',
      fact: 'Streams of charged particles from the Sun are steered by Earth\'s magnetic field toward the poles. Colliding with oxygen gives off bright green or red light, while nitrogen glows purple and blue.'
    },
    {
      id: 'nat_sequoia', theme: 'nature', media: 'photo', img: 'img/sequoia.jpg', cap: 'Giant sequoia trees in California\'s Sierra Nevada', chip: 'Forest fires',
      q: 'Giant sequoia trees in California can live over 3,000 years. Surprisingly, what natural event helps their cones open and release seeds?',
      opts: ['Forest fires that heat their woody cones open', 'Heavy summer hailstorms that crack their cones', 'Strong earthquakes that shake their seeds loose', 'Hungry mountain bears that chew open each cone'],
      answer: 'Forest fires that heat their woody cones open',
      clue1: 'Their spongy bark is over two feet thick and flame-resistant, protecting the adult tree while clearing away shady brush.',
      clue2: 'The heat dries and pops open the woody cones so seeds can drop into fresh sunny ash.',
      fact: 'Thick fire-resistant bark protects giant sequoias during low forest fires. The rising heat dries out their cones so seeds rain down onto sunlit, nutrient-rich ash.'
    },
    {
      id: 'nat_flytrap', theme: 'nature', media: 'photo', img: 'img/venus_flytrap.jpg', cap: 'Venus flytrap showing tiny trigger hairs inside its open leaf', chip: 'Nutrient-poor soil',
      q: 'Why do Venus flytraps catch and digest insects even though they are green plants that use sunlight?',
      opts: ['Their boggy soil lacks key nutrients like nitrogen', 'They grow only in dark shady forest hollows', 'Their shallow roots cannot soak up fresh rainwater', 'Trapped insects carry pollen to their lower stems'],
      answer: 'Their boggy soil lacks key nutrients like nitrogen',
      clue1: 'Plants make sugar from sunlight, air, and water — but they still need mineral building blocks from the soil.',
      clue2: 'Wet acidic bogs in North and South Carolina have almost no nitrogen, so bugs act like tiny fertilizer packets.',
      fact: 'Venus flytraps are native to poor, swampy soils in the Carolinas. A leaf only snaps shut if a bug bumps two tiny trigger hairs within about 20 seconds, avoiding false alarms from raindrops.'
    },
    {
      id: 'nat_coral', theme: 'nature', media: 'photo', img: 'img/coral_reef.jpg', cap: 'Colorful coral colonies at Flynn Reef on the Great Barrier Reef', chip: 'Tiny living animals',
      q: 'Coral reefs look like colorful underwater rocks and plants, but what are corals actually?',
      opts: ['Colonies of thousands of tiny living animals', 'Hardened ocean mushrooms and sea fungi', 'Painted volcanic stones shaped by tides', 'Underwater cactus trees with rocky bark'],
      answer: 'Colonies of thousands of tiny living animals',
      clue1: 'Each tiny polyp has a ring of stinging tentacles — making corals close cousins of jellyfish and sea anemones.',
      clue2: 'They build hard limestone skeletons around their soft animal bodies over centuries.',
      fact: 'Reef-building corals are colonies of tiny animals called polyps. Microscopic algae live right inside their tissues, giving corals bright colors and making food from sunlight.'
    },
    {
      id: 'nat_ammonite', theme: 'nature', media: 'photo', img: 'img/ammonite.jpg', cap: 'Spiral ammonite fossil preserved in stone', chip: 'Rising seafloors',
      q: 'Spiral ammonite fossils are sometimes found high up on snowy mountain peaks like the Himalayas. How did sea shells end up on mountaintops?',
      opts: ['Moving continents pushed ancient seafloors upward', 'Flooding oceans covered Everest 1,000 years ago', 'Glaciers carried shells up from coastal beaches', 'Ancient hikers buried millions of shells in rock'],
      answer: 'Moving continents pushed ancient seafloors upward',
      clue1: 'Earth\'s outer shell is broken into slow-moving tectonic plates that collide over millions of years.',
      clue2: 'Before India crashed into Asia, the rocks at the top of Mount Everest sat beneath an ancient ocean.',
      fact: 'Earth\'s continents slowly drift on tectonic plates. When plates collide, ancient seafloors full of marine fossils crumple and rise thousands of feet into the sky.'
    },
    {
      id: 'nat_geyser', theme: 'nature', media: 'photo', img: 'img/geyser.jpg', cap: 'Old Faithful geyser erupting in Yellowstone National Park', chip: 'Volcanic steam',
      q: 'What shoots boiling water over 100 feet into the air at Yellowstone\'s Old Faithful geyser?',
      opts: ['Underground water heated by volcanic rock into steam', 'High-pressure ocean tides flowing beneath Wyoming', 'Hidden water pipes pumped by park rangers underground', 'Melting glacier rivers rushing through narrow caves'],
      answer: 'Underground water heated by volcanic rock into steam',
      clue1: 'Yellowstone sits right on top of a huge hot volcanic chamber deep beneath the ground.',
      clue2: 'When trapped water boils into expanding steam inside narrow rocky pipes, it blasts out like a shaken soda bottle.',
      fact: 'Rain and snow seep down cracks in Yellowstone\'s rock, heat up above volcanic magma, and flash into steam that blasts boiling water skyward roughly every 90 minutes.'
    },
    {
      id: 'nat_quartz', theme: 'nature', media: 'photo', img: 'img/quartz.jpg', cap: 'Crystalline purple amethyst quartz geode', chip: 'Diamond',
      q: 'Minerals like this sparkling quartz crystal are ranked from 1 to 10 on the Mohs hardness scale. Which natural mineral scores a perfect 10 as the hardest on Earth?',
      opts: ['Diamond', 'Quartz', 'Gold', 'Topaz', 'Iron'],
      answer: 'Diamond',
      clue1: 'It scores a 10 out of 10 on the Mohs scale and is made of pure carbon squeezed under immense pressure deep inside Earth.',
      clue2: 'It is famous both as a sparkling gemstone and on industrial drill bits because almost nothing can scratch it.',
      fact: 'Diamonds form about 100 miles underground where carbon atoms lock into a super-tight crystal grid. Only another diamond can easily scratch a diamond.'
    },
    {
      id: 'nat_ring', theme: 'nature', media: 'map', map: { lat: 24, lon: 134, zoom: 1.7, pin: [35.36, 138.73], pins: [[43.0, 144.0], [35.36, 138.73], [24.0, 121.5], [14.6, 121.0], [1.5, 127.4]], label: 'Pacific Ring of Fire' }, chip: 'Pacific Ocean',
      q: 'Around 75% of all active volcanoes on Earth sit in a giant horseshoe-shaped belt bordering which ocean?',
      opts: ['The Pacific Ocean', 'The Atlantic Ocean', 'The Indian Ocean', 'The Arctic Ocean'],
      answer: 'The Pacific Ocean',
      clue1: 'This volcanic horseshoe borders Japan, the Philippines, and Indonesia on one side, and stretches across to Alaska and South America on the other.',
      clue2: 'Scientists call this volcanic horseshoe the "Ring of Fire" — surrounding Earth\'s biggest ocean.',
      fact: 'The Pacific Ring of Fire traces the edges where the giant Pacific tectonic plate grinds and dives beneath neighboring plates, triggering most of Earth\'s volcanoes and earthquakes.'
    },
    {
      id: 'nat_water', theme: 'nature', media: 'svg', svg: 'water_cycle', cap: 'Water evaporating, forming clouds, and falling back as rain',
      q: 'In the water cycle, what is the scientific word for invisible water vapor cooling high in the sky to form liquid cloud droplets?',
      opts: ['Condensation', 'Evaporation', 'Erosion', 'Photosynthesis', 'Gravity'],
      answer: 'Condensation',
      clue1: 'It is the exact same thing that makes tiny water drops bead up on the outside of an ice-cold glass on a humid day.',
      clue2: 'Evaporation turns liquid into gas; this word starts with "Con-" and turns gas back into tiny liquid droplets.',
      fact: 'Every cloud is made of billions of microscopic liquid droplets or ice crystals formed by condensation as rising air cools high above Earth.'
    },

    // ==================== 3. SPACE & SCIENCE (10) ====================
    {
      id: 'sci_uranus', theme: 'science', media: 'photo', img: 'img/uranus.jpg', cap: 'Pale cyan ice giant Uranus photographed by Voyager 2', darkFit: true, chip: 'Uranus',
      q: 'Almost every planet spins upright like a spinning top, except one pale blue ice giant that rolls sideways on its side. Which planet is it?',
      opts: ['Uranus', 'Neptune', 'Mars', 'Jupiter', 'Venus'],
      answer: 'Uranus',
      clue1: 'It orbits far beyond Saturn and gets its pale cyan color from methane gas in its icy atmosphere.',
      clue2: 'Its tilt is an extreme 98 degrees — and its name starts with the letter U.',
      fact: 'Uranus is tilted almost completely sideways, probably from a colossal collision billions of years ago. As a result, each pole gets 42 straight years of sunlight followed by 42 years of darkness.'
    },
    {
      id: 'sci_saturn', theme: 'science', media: 'photo', img: 'img/saturn.jpg', cap: 'Saturn and its gleaming rings seen by the Cassini spacecraft', darkFit: true, chip: 'Ice & rock rings',
      q: 'Saturn\'s famous gleaming rings stretch nearly three-quarters of the way from Earth to the Moon. What are they mostly made of?',
      opts: ['Billions of chunks of water ice and rock', 'Solid hoops of shiny gold metal', 'Swirling bands of glowing orange fire', 'Thick clouds of swirling yellow dust'],
      answer: 'Billions of chunks of water ice and rock',
      clue1: 'Because they reflect sunlight so brightly, astronomers realized they must be mostly frozen and shiny rather than dark soot.',
      clue2: 'The pieces range from tiny frost grains up to house-sized ice boulders orbiting together.',
      fact: 'Saturn\'s rings are over 90% water ice mixed with rocky dust. Even though they span 175,000 miles across, in most places they are thinner than a tall apartment building.'
    },
    {
      id: 'sci_mars', theme: 'science', media: 'photo', img: 'img/mars.jpg', cap: 'Rusty red deserts and canyons of Mars', darkFit: true, chip: 'Iron oxide rust',
      q: 'Why does Mars glow rusty red-orange in our night sky?',
      opts: ['Its surface dust is full of iron oxide (rust)', 'Its entire surface is covered in hot lava', 'Thick orange dust storms hide blue oceans', 'Red mineral clouds trap sunlight above it'],
      answer: 'Its surface dust is full of iron oxide (rust)',
      clue1: 'Leave a steel bicycle chain out in the rain and oxygen turns the iron into this exact same reddish compound.',
      clue2: 'Mars is cold and dry today, coated in fine rusty iron dust.',
      fact: 'Martian rocks contain lots of iron that reacted with oxygen billions of years ago, coating the planet in fine iron-oxide dust — literally rust. Mars is also home to Olympus Mons, a volcano nearly three times taller than Mount Everest.'
    },
    {
      id: 'sci_jupiter', theme: 'science', media: 'photo', img: 'img/jupiter.jpg', cap: 'Swirling clouds and Great Red Spot on Jupiter', darkFit: true, chip: 'Great Red Spot storm',
      q: 'What is the famous Great Red Spot on Jupiter, which is wide enough to swallow the entire planet Earth?',
      opts: ['A giant hurricane-like storm', 'A towering erupting volcano', 'A deep red asteroid crater', 'A frozen sea of red methane'],
      answer: 'A giant hurricane-like storm',
      clue1: 'Jupiter is a gas giant with no solid rocky surface at all — only deep swirling layers of gas and clouds.',
      clue2: 'Astronomers with telescopes have watched this towering whirlwind spin for nearly 200 years.',
      fact: 'Jupiter\'s Great Red Spot is a colossal high-pressure storm with winds over 250 miles per hour. Because Jupiter has no solid land to slow storms down, it has raged for centuries.'
    },
    {
      id: 'sci_iss', theme: 'science', media: 'photo', img: 'img/iss.jpg', cap: 'The International Space Station orbiting high above Earth', darkFit: true, chip: '16 sunrises/day',
      q: 'Astronauts aboard the International Space Station orbit Earth at 17,500 miles per hour. Roughly how many sunrises do they see every 24 hours?',
      opts: ['16 sunrises every day', '1 sunrise, just like on Earth', '2 sunrises every day', '100 sunrises every day'],
      answer: '16 sunrises every day',
      clue1: 'One complete lap all the way around Earth takes the Space Station about 90 minutes.',
      clue2: 'Divide 24 hours by 1.5 hours per orbit to find the number of laps.',
      fact: 'Because the Space Station zips around Earth once every 90 minutes, astronauts cross from day to night 16 times every 24 hours — seeing 16 sunrises and 16 sunsets daily.'
    },
    {
      id: 'sci_eclipse', theme: 'science', media: 'photo', img: 'img/eclipse.jpg', cap: 'Total solar eclipse showing the Sun\'s glowing corona', darkFit: true, chip: 'The Moon',
      q: 'What lines up directly between the Earth and the Sun to cause a total solar eclipse?',
      opts: ['The Moon', 'Venus', 'Mars', 'Halley\'s Comet', 'A giant storm cloud'],
      answer: 'The Moon',
      clue1: 'Even though the Sun is 400 times wider, this nearby neighbor happens to be about 400 times closer to Earth.',
      clue2: 'Its shadow sweeps across Earth in daylight, turning noon into twilight for a few minutes.',
      fact: 'A remarkable cosmic coincidence makes total solar eclipses possible: the Sun is roughly 400 times larger than the Moon, and also about 400 times farther away, so they look the same size in our sky.'
    },
    {
      id: 'sci_prism', theme: 'science', media: 'svg', svg: 'prism', cap: 'Glass prism bending white light into a rainbow spectrum', chip: 'Prism spectrum',
      q: 'When white sunlight passes through a glass prism, it fans out into a full rainbow. Why does that happen?',
      opts: ['White light holds all rainbow colors, each bending differently', 'Glass crystals add colored mineral tint as light passes through', 'Sunlight heats the glass edges until they glow in colored bands', 'Static electricity inside the glass sparks into bright colors'],
      answer: 'White light holds all rainbow colors, each bending differently',
      clue1: 'Isaac Newton proved this by shining the rainbow through a second prism and combining it right back into white light.',
      clue2: 'Violet light bends the most in glass and red bends the least, separating the hidden colors already inside white light.',
      fact: 'White sunlight is a blend of every color of the rainbow. Raindrops act like millions of tiny prisms after a storm, bending each wavelength slightly differently to paint a rainbow.'
    },
    {
      id: 'sci_sound', theme: 'science', media: 'svg', svg: 'sound_space', cap: 'Outer space is a near-empty vacuum between Earth and the Moon', chip: 'Vacuum of space',
      q: 'In outer space, even a gigantic rocket explosion would be completely silent to a nearby astronaut floating outside. Why?',
      opts: ['Sound needs air or matter to vibrate, and space is empty', 'Outer space is far too cold for sound waves to keep moving', 'Gravity from nearby planets pulls all sound waves downward', 'Thick astronaut helmets bounce every space noise right back'],
      answer: 'Sound needs air or matter to vibrate, and space is empty',
      clue1: 'Think about how sound actually travels from a ringing bell to your eardrum.',
      clue2: 'Light can travel across empty space, but sound is a chain reaction of bumping molecules — and space has almost none.',
      fact: 'Sound travels as vibrations bumping from one molecule to the next through air, water, or solid rock. Because space is an almost empty vacuum, astronauts rely on radio waves (a form of light) to talk.'
    },
    {
      id: 'sci_bones', theme: 'science', media: 'svg', svg: 'skeleton', cap: 'Human skeletal system', chip: 'Newborn baby',
      q: 'Surprising human-body fact: who actually has more separate bones inside their skeleton?',
      opts: ['A newborn baby', 'A full-grown adult', 'Both have the exact same number', 'A teenager has twice as many as a baby'],
      answer: 'A newborn baby',
      clue1: 'As kids grow up, many smaller soft bones and cartilage pieces slowly join together into larger solid bones.',
      clue2: 'Adults end up with 206 bones because nearly 100 smaller bones fuse together as you grow.',
      fact: 'Newborn babies start with around 300 bones and cartilage pieces — including separate skull plates that help them grow — which fuse into 206 sturdy adult bones.'
    },
    {
      id: 'sci_microscope', theme: 'science', media: 'photo', img: 'img/dna.jpg', cap: 'Optical laboratory microscope', chip: 'Living cells',
      q: 'Under a microscope like this one, scientists can see the tiny living building blocks that make up every plant, animal, and person. What are they called?',
      opts: ['Cells', 'Crystals', 'Spores', 'Fibers', 'Pollen'],
      answer: 'Cells',
      clue1: 'Scientist Robert Hooke named them in 1665 after looking at thin cork under a microscope and thinking the tiny boxes looked like monks\' rooms.',
      clue2: 'Your own body is built out of roughly 30 trillion of these microscopic units.',
      fact: 'Every living organism is made of one or more cells. Some living things, like bacteria, are just one single cell, while a human body contains tens of trillions working together.'
    },

    // ==================== 4. WORLD GEOGRAPHY (10 — 6 LIVE LEAFLET MAPS + 4 LANDMARK PHOTOS) ====================
    {
      id: 'geo_amazon', theme: 'geo', media: 'map', map: { lat: -10, lon: -60, zoom: 1.9, pin: [-3.1, -60.0], label: 'Amazon River, South America' },
      q: 'Look at this South American map pin. Which mighty river here carries more fresh water to the ocean than any other river on Earth?',
      opts: ['The Amazon River', 'The Nile River', 'The Mississippi River', 'The Danube River', 'The Yangtze River'],
      answer: 'The Amazon River',
      clue1: 'It winds eastward from the Andes Mountains right through the world\'s largest tropical rainforest in Brazil.',
      clue2: 'It shares its name with a giant rainforest — and starts with the first letter of the alphabet.',
      fact: 'The Amazon discharges about one-fifth of all river water entering Earth\'s oceans. It is so wide in places during the rainy season that you cannot see the opposite bank.'
    },
    {
      id: 'geo_sahara', theme: 'geo', media: 'map', map: { lat: 21, lon: 13, zoom: 2.0, pin: [23.4, 12.0], label: 'Sahara Desert, North Africa' },
      q: 'This pin marks Earth\'s largest hot desert, roughly the size of the entire United States. What is its name?',
      opts: ['The Sahara Desert', 'The Gobi Desert', 'The Mojave Desert', 'The Atacama Desert'],
      answer: 'The Sahara Desert',
      clue1: 'It stretches across 11 countries in northern Africa from the Atlantic Ocean all the way to the Red Sea.',
      clue2: 'Its name comes from the Arabic word "sahra", which literally means "desert".',
      fact: 'The Sahara spans over 3.5 million square miles across North Africa. Scientists have found ancient rock paintings of hippos and giraffes proving parts of it were lush green grasslands 7,000 years ago.'
    },
    {
      id: 'geo_greenland', theme: 'geo', media: 'map', map: { lat: 64, lon: -42, zoom: 1.9, pin: [70.0, -40.0], label: 'Greenland' },
      q: 'This massive icy land in the far North Atlantic is the largest island on Earth (since Australia counts as a continent). What is it called?',
      opts: ['Greenland', 'Iceland', 'Madagascar', 'New Guinea', 'Borneo'],
      answer: 'Greenland',
      clue1: 'Despite its colorful name, about 80% of this island is covered by a mile-thick sheet of white ice.',
      clue2: 'Viking explorer Erik the Red gave it an inviting leafy-sounding name to attract settlers.',
      fact: 'Greenland is the world\'s largest island and is covered by an enormous ice sheet up to two miles thick. Viking sagas say Erik the Red named it "Greenland" to encourage settlers to move there.'
    },
    {
      id: 'geo_panama', theme: 'geo', media: 'map', map: { lat: 10, lon: -80, zoom: 3.2, pin: [9.08, -79.68], label: 'Panama Canal' },
      q: 'Ships save an 8,000-mile voyage around the bottom of South America by sailing through a famous shortcut at this narrow strip of land. What is it called?',
      opts: ['The Panama Canal', 'The Suez Canal', 'The Erie Canal', 'The Strait of Gibraltar'],
      answer: 'The Panama Canal',
      clue1: 'Giant water elevators called locks lift cargo ships 85 feet up over Central America between the Atlantic and Pacific Oceans.',
      clue2: 'It is named after the narrow Central American country it cuts across.',
      fact: 'Opened in 1914, the 51-mile Panama Canal connects the Atlantic and Pacific Oceans. Huge locks fill with fresh lake water to lift ships up and over the central hills.'
    },
    {
      id: 'geo_australia', theme: 'geo', media: 'map', map: { lat: -25, lon: 134, zoom: 2.2, pin: [-25.3, 131.0], label: 'Australia' },
      q: 'Which place shown on this map is BOTH a single country AND its own continent?',
      opts: ['Australia', 'Antarctica', 'Brazil', 'India', 'New Zealand'],
      answer: 'Australia',
      clue1: 'It sits in the Southern Hemisphere and is home to kangaroos, koalas, platypuses, and the Great Barrier Reef.',
      clue2: 'It is the smallest of the seven continents — and one entire nation covers it.',
      fact: 'Australia is the only country that takes up an entire continent. Because it drifted isolated for millions of years, over 80% of its mammals — including kangaroos and wombats — live nowhere else on Earth.'
    },
    {
      id: 'geo_iceland', theme: 'geo', media: 'map', map: { lat: 62, lon: -16, zoom: 2.7, pin: [64.9, -19.0], label: 'Iceland' },
      q: 'Nicknamed the "Land of Fire and Ice", this volcanic island just south of the Arctic Circle heats most of its homes with underground hot springs. Which country is it?',
      opts: ['Iceland', 'Norway', 'Ireland', 'Finland'],
      answer: 'Iceland',
      clue1: 'Its capital, Reykjavik, is the northernmost capital of any sovereign country in the world.',
      clue2: 'Look at this island sitting in the North Atlantic between Greenland and Great Britain.',
      fact: 'Iceland sits right on the crack where the North American and Eurasian tectonic plates pull apart, giving it both huge glaciers and steaming geothermal springs that heat nearly all its homes.'
    },
    {
      id: 'geo_everest', theme: 'geo', media: 'photo', img: 'img/everest.jpg', cap: 'Mount Everest rising above the Himalayas',
      q: 'Mount Everest rises 29,032 feet above sea level, making it the tallest mountain above sea level on Earth. Which Asian mountain range is it part of?',
      opts: ['The Himalayas', 'The Alps', 'The Andes', 'The Rocky Mountains', 'The Appalachians'],
      answer: 'The Himalayas',
      clue1: 'This giant mountain wall stretches along the border between Nepal, Tibet, and India.',
      clue2: 'Its name comes from ancient Sanskrit words meaning "Home of Snow" — starting with H.',
      fact: 'Mount Everest sits in the Himalayas on the border of Nepal and Tibet. In Nepali it is called Sagarmatha, and in Tibetan it is called Chomolungma ("Goddess Mother of the World").'
    },
    {
      id: 'geo_machu', theme: 'geo', media: 'photo', img: 'img/machu_picchu.jpg', cap: 'Stone terraces of Machu Picchu high in Peru\'s Andes Mountains', chip: 'The Inca',
      q: 'High in the misty Andes Mountains of Peru, which ancient civilization built this famous stone city of Machu Picchu?',
      opts: ['The Inca', 'The Maya', 'The Aztec', 'The Ancient Egyptians'],
      answer: 'The Inca',
      clue1: 'Their empire stretched along the west coast of South America and used knotted strings called quipu to keep records.',
      clue2: 'They fitted giant stones together so tightly without mortar that not even a thin knife blade fits between them.',
      fact: 'Built by the Inca Empire in the 1400s, Machu Picchu sits nearly 8,000 feet high in the Peruvian Andes. Its interlocking stones were designed to wiggle slightly and survive earthquakes.'
    },
    {
      id: 'geo_petra', theme: 'geo', media: 'photo', img: 'img/petra.jpg', cap: 'The Monastery (Ad-Deir) carved straight into rose-pink sandstone cliffs at Petra, Jordan', chip: 'Carved into cliffs',
      q: 'Nicknamed the "Rose City", Petra in Jordan is famous because its ancient buildings were made in what extraordinary way?',
      opts: ['Carved straight into pink sandstone cliffs', 'Stacked from giant blocks of white marble', 'Built on wooden stilts over a desert lake', 'Molded from sun-dried desert mud bricks'],
      answer: 'Carved straight into pink sandstone cliffs',
      clue1: 'Look closely at the cliff face surrounding the doorway and columns in the photograph.',
      clue2: 'Ancient Nabataean sculptors chiseled from the top down straight into the canyon rock wall.',
      fact: 'Over 2,000 years ago, the Nabataeans carved Petra\'s temples, tombs, and water channels directly into rose-colored canyon cliffs in southern Jordan, creating an oasis along desert spice routes.'
    },
    {
      id: 'geo_venice', theme: 'geo', media: 'photo', img: 'img/venice.jpg', cap: 'Boats gliding down the Grand Canal in Venice, Italy',
      q: 'This famous Italian city is built across over 100 small islands where boats and water buses replace cars along winding canals. Which city is it?',
      opts: ['Venice', 'Rome', 'Florence', 'Milan', 'Naples'],
      answer: 'Venice',
      clue1: 'Over 400 footbridges link its islands together, and sleek black rowing boats called gondolas glide past its palaces.',
      clue2: 'It sits in a sheltered lagoon in northeastern Italy and starts with the letter V.',
      fact: 'Venice is built on millions of wooden tree trunks driven deep into the lagoon mud centuries ago. Underwater without oxygen, the wood hardened almost like stone.'
    },

    // ==================== 5. HISTORY & INVENTIONS (10) ====================
    {
      id: 'his_pyramids', theme: 'history', media: 'photo', img: 'img/pyramids.jpg', cap: 'The Great Pyramid of Giza near Cairo, Egypt',
      q: 'Built over 4,500 years ago, the Great Pyramid of Giza is the ONLY one of the Seven Wonders of the Ancient World still standing. Which river flows near it?',
      opts: ['The Nile River', 'The Amazon River', 'The Tigris River', 'The Thames River'],
      answer: 'The Nile River',
      clue1: 'Ancient Egyptians floated massive limestone blocks on barges along this famous river flowing north through Egypt.',
      clue2: 'It is the longest river in Africa and starts with the letter N.',
      fact: 'The Great Pyramid was built for Pharaoh Khufu out of more than two million stone blocks. For over 3,800 years, it was the tallest human-made structure on Earth.'
    },
    {
      id: 'his_rosetta', theme: 'history', media: 'photo', img: 'img/rosetta_stone.jpg', cap: 'The Rosetta Stone, carved with three scripts in 196 BCE', chip: 'Rosetta Stone',
      q: 'Why was discovering the Rosetta Stone in 1799 such a huge breakthrough for historians?',
      opts: ['It held the same message in three scripts, unlocking hieroglyphs', 'It was the first carved stone map of the Mediterranean Sea', 'It listed the secret formula for making ancient Roman concrete', 'It was the oldest stone calendar predicting solar eclipses'],
      answer: 'It held the same message in three scripts, unlocking hieroglyphs',
      clue1: 'Scholars could already read Ancient Greek at the bottom of the slab, so they could compare it line by line with the picture writing at the top.',
      clue2: 'Before this discovery, nobody on Earth had been able to read Ancient Egyptian tomb inscriptions for over 1,400 years.',
      fact: 'The Rosetta Stone carries the same royal decree in three scripts: Egyptian hieroglyphs, everyday Demotic, and Ancient Greek. Using royal names in ovals called cartouches, scholar Jean-François Champollion cracked the code in 1822.'
    },
    {
      id: 'his_gutenberg', theme: 'history', media: 'photo', img: 'img/printing_press.jpg', cap: 'Historic wooden printing press with movable metal type', chip: 'Copied by hand',
      q: 'In the 1440s, Johannes Gutenberg changed world history by building a mechanical printing press with movable metal letters. Before that, how were books in Europe made?',
      opts: ['Copied one page at a time by hand', 'Typed on early brass typewriters', 'Printed with giant rubber stamps', 'Photographed onto glass plates'],
      answer: 'Copied one page at a time by hand',
      clue1: 'Before the press, producing even a single copy of a book took months, so only wealthy libraries could afford them.',
      clue2: 'Trained scribes sat at wooden desks carefully writing every single line in ink with a quill.',
      fact: 'Movable type printing let workshops produce hundreds of books in the time it once took to copy one by hand — spreading science, maps, and stories across the world. (Woodblock and clay movable type had already been invented even earlier in China and Korea.)'
    },
    {
      id: 'his_wright', theme: 'history', media: 'photo', img: 'img/wright_flyer.jpg', cap: 'The Wright Flyer lifting off at Kitty Hawk, North Carolina, 1903',
      q: 'In December 1903, Orville and Wilbur Wright made the first powered airplane flight at Kitty Hawk, North Carolina. What did they build and repair for a living before airplanes?',
      opts: ['Bicycles', 'Steam locomotives', 'Sailing ships', 'Grand pianos', 'Pocket watches'],
      answer: 'Bicycles',
      clue1: 'Their shop in Dayton, Ohio taught them how to build super-light frames, chains, and how leaning helps steer a balancing machine.',
      clue2: 'Think of a two-wheeled human-powered vehicle.',
      fact: 'The Wright brothers ran a bicycle shop in Dayton, Ohio. Their first flight lasted just 12 seconds and covered 120 feet — shorter than the wingspan of a modern jumbo jet.'
    },
    {
      id: 'his_apollo', theme: 'history', media: 'photo', img: 'img/apollo.jpg', cap: 'Apollo 11 astronauts walking on the Moon in July 1969', darkFit: true, chip: 'Neil Armstrong',
      q: 'In July 1969, who became the first human being to step onto the surface of the Moon during Apollo 11?',
      opts: ['Neil Armstrong', 'Yuri Gagarin', 'Sally Ride', 'Galileo Galilei', 'John Glenn'],
      answer: 'Neil Armstrong',
      clue1: 'As his boot touched the dusty lunar soil, he spoke the famous words: "That\'s one small step for a man, one giant leap for mankind."',
      clue2: 'He landed the Eagle module alongside Buzz Aldrin, and his last name means "strong arm".',
      fact: 'Neil Armstrong and Buzz Aldrin explored the Moon\'s Sea of Tranquility while Michael Collins orbited above. Because there is no wind or rain on the Moon, their footprints could last millions of years.'
    },
    {
      id: 'his_terracotta', theme: 'history', media: 'photo', img: 'img/terracotta.jpg', cap: 'Rows of life-sized clay soldiers in Xi\'an, China', chip: 'Emperor Qin Shi Huang',
      q: 'In 1974, farmers digging a well in China accidentally uncovered thousands of life-sized clay soldiers buried underground. Who were they built to guard?',
      opts: ['China\'s first emperor, Qin Shi Huang', 'Kublai Khan of the Mongol Empire', 'Chinese explorer Admiral Zheng He', 'Ancient Silk Road merchant princes'],
      answer: 'China\'s first emperor, Qin Shi Huang',
      clue1: 'They were sculpted over 2,200 years ago near his giant underground tomb to protect him in the afterlife.',
      clue2: 'He was the ruler who first united China into one empire and connected early sections of the Great Wall.',
      fact: 'The Terracotta Army includes over 8,000 clay soldiers, 130 chariots, and 670 horses made for Emperor Qin Shi Huang — the ruler who unified China and linked early sections of the Great Wall.'
    },
    {
      id: 'his_colosseum', theme: 'history', media: 'photo', img: 'img/colosseum.jpg', cap: 'The Colosseum amphitheater in Rome, Italy', chip: 'Sunshade awning',
      q: 'Finished in 80 CE, the Roman Colosseum could seat over 50,000 spectators — and it even had a giant retractable canvas awning overhead. What was the awning for?',
      opts: ['To shade the crowd from the hot Italian sun', 'To catch rainwater for indoor swimming races', 'To launch hot-air balloons above the stadium', 'To bounce echoes so speakers sounded louder'],
      answer: 'To shade the crowd from the hot Italian sun',
      clue1: 'Roman sailors from the navy were specially stationed on the top rim to pull ropes and rigging across the open roof.',
      clue2: 'Sitting in an outdoor stadium in summer in Rome gets scorching hot without shade.',
      fact: 'Called the velarium, the Colosseum\'s huge retractable sunshade was operated by Roman navy sailors using ropes and masts. Beneath the arena floor was a maze of trapdoors and elevators for animals and scenery.'
    },
    {
      id: 'his_trex', theme: 'history', media: 'photo', img: 'img/trex.jpg', cap: 'Fossilized skeleton of Tyrannosaurus rex', chip: 'Cretaceous Period',
      q: 'Many movies lump all dinosaurs together, but Tyrannosaurus rex actually lived during which prehistoric period — closer in time to humans than to Stegosaurus?',
      opts: ['The Cretaceous Period', 'The Jurassic Period', 'The Ice Age', 'The Bronze Age'],
      answer: 'The Cretaceous Period',
      clue1: 'Stegosaurus lived in the Jurassic Period and had already been extinct for over 80 million years before T. rex ever walked Earth.',
      clue2: 'This was the final age of non-bird dinosaurs, ending 66 million years ago with an asteroid impact — starting with C.',
      fact: 'Tyrannosaurus rex lived near the very end of the Cretaceous Period, about 68 to 66 million years ago. That means T. rex is closer in time to you today than it was to Stegosaurus.'
    },
    {
      id: 'his_silkroad', theme: 'history', media: 'map', map: { lat: 36, lon: 68, zoom: 1.4, pin: [39.65, 66.96], route: [[34.26, 108.94], [40.14, 94.66], [39.47, 75.99], [39.65, 66.96], [35.69, 51.39], [41.01, 28.98]], label: 'The Silk Road' }, chip: 'The Silk Road',
      q: 'For over 1,500 years, camel caravans carried silk, spices, paper, and ideas across Asia between China and the Mediterranean. What were these famous trade routes called?',
      opts: ['The Silk Road', 'The Oregon Trail', 'The Pony Express', 'The Spice Highway'],
      answer: 'The Silk Road',
      clue1: 'Explorer Marco Polo famously wrote about traveling along branches of these Asian trade routes in the 1200s.',
      clue2: 'They were named after China\'s most prized luxury fabric, spun from the cocoons of tiny caterpillars.',
      fact: 'The Silk Road was a giant network of desert and mountain trails linking China, Central Asia, India, Persia, and Europe. Along with silk and spices, travelers shared paper, compasses, astronomy, and music.'
    },
    {
      id: 'his_olympics', theme: 'history', media: 'map', map: { lat: 38.5, lon: 22.0, zoom: 3.4, pin: [37.64, 21.63], label: 'Olympia, Greece' },
      q: 'The very first Olympic Games were held nearly 2,800 years ago at this site shown on the map — where winners received a wreath of olive leaves. Which country is it?',
      opts: ['Greece', 'Egypt', 'Spain', 'Turkey', 'Sweden'],
      answer: 'Greece',
      clue1: 'The festival took place in a sanctuary called Olympia every four years in honor of Zeus.',
      clue2: 'Look at the sunny Mediterranean peninsula south of the Balkans.',
      fact: 'Beginning around 776 BCE in Olympia, Greece, the ancient Olympics inspired a temporary peace truce so athletes and spectators could travel safely. Modern Olympic Games revived the tradition in Athens in 1896.'
    },

    // ==================== 6. ART, MUSIC & MYTH (10) ====================
    {
      id: 'art_starry', theme: 'art', media: 'photo', img: 'img/starry_night.jpg', cap: 'The Starry Night (1889), oil on canvas',
      q: 'Who painted this swirling night sky masterpiece, "The Starry Night", in 1889?',
      opts: ['Vincent van Gogh', 'Pablo Picasso', 'Claude Monet', 'Frida Kahlo', 'Michelangelo'],
      answer: 'Vincent van Gogh',
      clue1: 'This Dutch artist loved thick, energetic brushstrokes of bright yellow and deep cobalt blue — and also painted famous sunflowers.',
      clue2: 'His last name starts with "van" and is pronounced "van Go" in English.',
      fact: 'Dutch painter Vincent van Gogh painted "The Starry Night" from memory looking out his window in southern France. Amazingly, scientists found that his swirling sky closely matches real mathematical patterns of wind turbulence.'
    },
    {
      id: 'art_wave', theme: 'art', media: 'photo', img: 'img/great_wave.jpg', cap: 'The Great Wave off Kanagawa (c. 1831) by Katsushika Hokusai',
      q: 'In this famous Japanese woodblock print by Hokusai, a towering blue ocean wave rises over fishing boats. What famous landmark peeks out in the background?',
      opts: ['Mount Fuji', 'Mount Everest', 'The Eiffel Tower', 'The Great Wall'],
      answer: 'Mount Fuji',
      clue1: 'Look low near the center under the giant claw-like crest of foam for a snow-capped cone.',
      clue2: 'It is Japan\'s tallest and most iconic volcanic peak.',
      fact: 'Katsushika Hokusai carved "The Great Wave" as part of a series called "Thirty-Six Views of Mount Fuji". Because woodblocks could be inked and stamped repeatedly, thousands of prints were sold for the price of a bowl of noodles.'
    },
    {
      id: 'art_mona', theme: 'art', media: 'photo', img: 'img/mona_lisa.jpg', cap: 'Mona Lisa (c. 1503–1519) by Leonardo da Vinci',
      q: 'Leonardo da Vinci painted the mysterious smile of the "Mona Lisa" over 500 years ago. Which world-famous museum in Paris displays it today?',
      opts: ['The Louvre', 'The Smithsonian', 'The British Museum', 'The Prado'],
      answer: 'The Louvre',
      clue1: 'This enormous former royal palace in France has a famous glass pyramid right in its courtyard.',
      clue2: 'Its name starts with "The L..." and it is the most visited art museum on Earth.',
      fact: 'Leonardo da Vinci kept the Mona Lisa with him for years, adding ultra-thin layers of paint to blend soft shadows around her eyes and smile. Today millions of visitors see it behind bulletproof glass at the Louvre in Paris.'
    },
    {
      id: 'art_parthenon', theme: 'art', media: 'photo', img: 'img/parthenon.jpg', cap: 'The Parthenon temple atop the Acropolis in Athens', chip: 'Athena',
      q: 'Built on a rocky hilltop in Athens, the ancient Parthenon honored which Greek goddess of wisdom and crafts?',
      opts: ['Athena', 'Artemis', 'Hera', 'Aphrodite', 'Demeter'],
      answer: 'Athena',
      clue1: 'In Greek myth, her sacred bird was the wise owl and she gifted the city an olive tree.',
      clue2: 'The city of Athens itself is named directly after her.',
      fact: 'Myth says Athena won the honor of naming Athens by gifting the people an olive tree, which gave them food, oil, and wood. The Parthenon\'s marble columns curve slightly outward so they look perfectly straight from afar.'
    },
    {
      id: 'art_sagrada', theme: 'art', media: 'photo', img: 'img/sagrada.jpg', cap: 'The Sagrada Familia basilica designed by Antoni Gaudi in Barcelona', chip: '140+ years building',
      q: 'Architect Antoni Gaudí designed this extraordinary church in Barcelona with stone columns that branch like forest trees. What is unusual about its construction?',
      opts: ['Builders have been working on it for over 140 years', 'Every stone wall was shipped piece by piece from Egypt', 'Its tallest spires are cast entirely out of hammered bronze', 'It was originally constructed as a medieval royal castle'],
      answer: 'Builders have been working on it for over 140 years',
      clue1: 'Work began way back in 1882 — and Gaudí knew he would never live to see the final towers finished.',
      clue2: 'Even today, cranes still lift carved stones into place on its soaring spires.',
      fact: 'Construction on the Sagrada Família began in 1882 — taking longer than Egypt\'s Great Pyramid. Gaudí modeled its soaring interior columns after branching trees so stained-glass light feels like sunlight filtering through a forest.'
    },
    {
      id: 'art_cello', theme: 'art', media: 'photo', img: 'img/cello.jpg', cap: 'Wooden orchestral cello shown front and side', chip: 'The double bass',
      q: 'This cello is much larger than a violin, so it plays deep notes — but one even bigger cousin in the string family plays the lowest notes of all. Which instrument is it?',
      opts: ['The double bass', 'The concert harp', 'The viola', 'The acoustic guitar'],
      answer: 'The double bass',
      clue1: 'In music physics, bigger instruments with longer, thicker strings vibrate more slowly and make lower pitches.',
      clue2: 'This giant instrument is so tall that musicians stand up or sit on a high stool to play it.',
      fact: 'The double bass stands over six feet tall and anchors both symphony orchestras and jazz bands with deep, booming notes. Longer strings vibrate more slowly, creating lower sounds.'
    },
    {
      id: 'art_marimba', theme: 'art', media: 'photo', img: 'img/marimba.jpg', cap: 'Wooden-bar marimba with resonator tubes underneath', chip: 'Percussion',
      q: 'You play a marimba or xylophone by tapping tuned wooden bars with mallets. Which instrument family do they belong to?',
      opts: ['Percussion', 'Woodwinds', 'Brass', 'Strings'],
      answer: 'Percussion',
      clue1: 'Even though its bars are made of wood, instrument families are grouped by how you make them vibrate.',
      clue2: 'Any instrument you strike, shake, or scrape — from drums to triangles to xylophones — belongs to this family.',
      fact: 'The marimba is a pitched percussion instrument with roots in Africa and Central America. Hanging metal pipes under the rosewood bars amplify each note so it rings warmly.'
    },
    {
      id: 'art_origami', theme: 'art', media: 'photo', img: 'img/origami.jpg', cap: 'Paper cranes folded using Japanese origami', chip: 'A special wish',
      q: 'The Japanese word "origami" comes from two words: "ori" (folding) and "kami" (paper). According to Japanese tradition, what happens if you fold 1,000 paper cranes?',
      opts: ['You are granted a special wish', 'You unlock a secret royal palace', 'It summons rain for the harvest', 'You earn the title of Grand Master'],
      answer: 'You are granted a special wish',
      clue1: 'Cranes are symbols of peace, hope, and long life in Japan, and strings of 1,000 are called "senbazuru".',
      clue2: 'People often fold them together for friends or family hoping for healing or a heartfelt wish.',
      fact: 'Traditional origami uses a single uncut square of paper. Even NASA engineers now borrow origami folding math to pack giant solar panels tightly inside rockets so they can unfold smoothly in space.'
    },
    {
      id: 'art_notes', theme: 'art', media: 'svg', svg: 'music_staff', cap: 'The seven letter names of the Western musical alphabet', chip: 'The note A',
      q: 'In Western music, the musical alphabet uses seven letter names from A to G. What note comes immediately after G?',
      opts: ['The note A', 'The note H', 'The note M', 'The note Z', 'A silent beat'],
      answer: 'The note A',
      clue1: 'Look at a piano keyboard — the exact same pattern of white and black keys repeats over and over from left to right.',
      clue2: 'When you reach G, the cycle loops right back to the very first letter.',
      fact: 'Every time you step seven white piano keys up — from A to the next A — the sound wave vibrates exactly twice as fast. Musicians call that matching jump an octave.'
    },
    {
      id: 'art_colors', theme: 'art', media: 'svg', svg: 'color_wheel', cap: 'Additive color mixing: red light plus green light makes bright yellow', chip: 'Bright yellow',
      q: 'Mixing red and green paint makes muddy brown. But when you shine red and green LIGHT beams onto the exact same spot on a wall (like pixels on a TV screen), what bright color appears?',
      opts: ['Yellow', 'Purple', 'Brown', 'Sky blue'],
      answer: 'Yellow',
      clue1: 'Mixing light works differently from paint: adding red and green light together stimulates both red and green color sensors in your eyes at once.',
      clue2: 'Your brain reads equal red plus green light as the bright color of a banana or sunshine.',
      fact: 'Paint absorbs light, whereas screens and stage spotlights ADD colored light together. Every digital screen builds millions of colors using just tiny red, green, and blue lights — and red plus green light makes vivid yellow.'
    },

    // ==================== 7. WORDS, LOGIC & ODD FACTS (10 — ALL CRISP CUSTOM SVG PUZZLES) ====================
    {
      id: 'wrd_palindrome', theme: 'words', media: 'svg', svg: 'palindrome', cap: 'Words that read identically forward and backward',
      q: 'Words like "racecar", "level", and "kayak" spell the exact same thing forward and backward. What is the special name for a word like that?',
      opts: ['A palindrome', 'A synonym', 'An acronym', 'A metaphor', 'A tongue-twister'],
      answer: 'A palindrome',
      clue1: 'Its name comes from ancient Greek words meaning "running back again".',
      clue2: 'Numbers like 12321 and whole sentences like "Taco cat" can be one too — and the word starts with P.',
      fact: 'Palindromes work with words, dates, and even whole phrases like "Never odd or even" and "Was it a car or a cat I saw?".'
    },
    {
      id: 'wrd_roman', theme: 'words', media: 'svg', svg: 'roman_num', cap: 'Roman numerals I (1), V (5), X (10), L (50)',
      q: 'In Roman numerals, I = 1, V = 5, X = 10, and L = 50. When a smaller numeral sits BEFORE a larger one, you subtract it. What number is XLII?',
      opts: ['42', '62', '52', '38', '44'],
      answer: '42',
      clue1: 'Break it into two chunks: XL (10 before 50) plus II (1 + 1).',
      clue2: '50 minus 10 equals 40, plus 2 more.',
      fact: 'Roman numerals are still used on clock faces, Super Bowl titles, book chapters, and movie sequels. Putting X before L subtracts 10 from 50 to make 40.'
    },
    {
      id: 'wrd_flamingos', theme: 'words', media: 'svg', svg: 'flamingos', cap: 'A colorful group of pink flamingos standing in shallow water', chip: 'A flamboyance',
      q: 'English has wonderfully strange names for animal groups — a "pride" of lions, a "pod" of whales. What is a group of bright pink flamingos called?',
      opts: ['A flamboyance', 'A kaleidoscope', 'A spectacle', 'A procession', 'A constellation'],
      answer: 'A flamboyance',
      clue1: 'It comes from a word meaning showy, bold, and brightly colorful — just like bright pink feathers.',
      clue2: 'It starts with the exact same "flam-" sound as "flamingo".',
      fact: 'A group of flamingos is called a flamboyance. Even cooler, baby flamingos are actually born grey and white — they only turn pink from natural pigments in the tiny shrimp and algae they eat.'
    },
    {
      id: 'wrd_pangram', theme: 'words', media: 'svg', svg: 'pangram', cap: 'A sentence containing all 26 letters of the alphabet', chip: 'A pangram',
      q: '"The quick brown fox jumps over the lazy dog" uses every single letter of the English alphabet from A to Z. What do word lovers call a sentence like this?',
      opts: ['A pangram', 'A haiku', 'A limerick', 'A riddle'],
      answer: 'A pangram',
      clue1: 'In Greek, "pan" means "all" (just like in panorama or Pangaea) and "gram" means "letter or writing".',
      clue2: 'Put "all" + "letters" together — starting with P.',
      fact: 'Font designers and keyboard testers love pangrams because one short sentence shows off every single letter A through Z. Another fun one is "Sphinx of black quartz, judge my vow."'
    },
    {
      id: 'wrd_fibonacci', theme: 'words', media: 'svg', svg: 'fibonacci', cap: 'Famous number sequence found in sunflowers and pinecones', chip: '21 (Fibonacci)',
      q: 'In the famous Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, ...), each number is the sum of the two numbers right before it. What number comes right after 13?',
      opts: ['21', '18', '20', '26', '19'],
      answer: '21',
      clue1: 'Look at the last two numbers in the list: 8 and 13.',
      clue2: 'Add 8 + 13 carefully.',
      fact: 'Fibonacci numbers pop up all over nature — if you count the spirals of seeds on a sunflower head or the scales on a pinecone, the counts are almost always Fibonacci numbers like 13, 21, or 34.'
    },
    {
      id: 'wrd_dino', theme: 'words', media: 'svg', svg: 'etymology_dino', cap: 'Greek word roots deinos + sauros', chip: 'Terrible lizard',
      q: 'In 1842, scientist Richard Owen invented the word "dinosaur" from two Greek words: "deinos" and "sauros". What does "dinosaur" literally translate to?',
      opts: ['Terrible lizard', 'Thunder lizard', 'Giant dragon', 'Ancient monster'],
      answer: 'Terrible lizard',
      clue1: '"Sauros" means "lizard" (you can spot it at the end of Tyrannosaurus and Stegosaurus).',
      clue2: '"Deinos" meant "fearfully great" or "terrible" in Ancient Greek.',
      fact: 'Even though "dinosaur" means "terrible lizard", dinosaurs were not actually lizards — their legs stood straight underneath their bodies rather than sprawling out to the sides, and birds are living dinosaurs today.'
    },
    {
      id: 'wrd_silent', theme: 'words', media: 'svg', svg: 'silent_letters', cap: 'English words with silent opening letters', chip: 'Silent letters',
      q: 'Why do English words like "knight", "knee", and "know" start with a silent letter K that nobody pronounces today?',
      opts: ['People actually pronounced the K centuries ago', 'Early printers added K by mistake to use ink', 'A medieval king added K to all brave words', 'It was borrowed from silent letters in Spanish'],
      answer: 'People actually pronounced the K centuries ago',
      clue1: 'English spelling froze in place around the time printing presses became popular, while spoken pronunciation kept shifting.',
      clue2: 'In Old and Middle English, speakers really did say "k-nee" and "k-night" out loud.',
      fact: 'English spelling is like a fossil museum of older speech. Hundreds of years ago, people really pronounced the "k" in "knight" and the "g" in "gnat" — just as German speakers still pronounce the "k" in "Knie" (knee).'
    },
    {
      id: 'wrd_brunch', theme: 'words', media: 'svg', svg: 'portmanteau', cap: 'Blending two words into one new word',
      q: 'Words like "brunch" (breakfast + lunch), "smog" (smoke + fog), and "spork" (spoon + fork) blend two words into one. What is this type of blended word called?',
      opts: ['A portmanteau', 'An antonym', 'A homophone', 'A prefix'],
      answer: 'A portmanteau',
      clue1: 'Lewis Carroll popularized this French word in "Through the Looking-Glass", comparing it to a suitcase with two halves packed into one.',
      clue2: 'Think of a fancy French suitcase word starting with "port-".',
      fact: 'In "Through the Looking-Glass", Humpty Dumpty explains that "slithy" packs "lithe" and "slimy" together like a two-sided portmanteau suitcase. Today we use portmanteaus all the time, like "podcast" and "motel".'
    },
    {
      id: 'wrd_chess', theme: 'words', media: 'svg', svg: 'chess_grid', cap: 'Standard 8 by 8 chessboard grid',
      q: 'A standard chessboard has 8 rows and 8 columns of alternating light and dark squares. How many total squares are on a chessboard (counting individual 1x1 squares)?',
      opts: ['64 squares', '48 squares', '56 squares', '72 squares', '100 squares'],
      answer: '64 squares',
      clue1: 'Multiply the number of rows (8) by the number of squares in each row (8).',
      clue2: 'Half are light (32) and half are dark (32) — add 32 + 32.',
      fact: 'There are 64 single squares on a chessboard (8 x 8). And if you count all the bigger 2x2, 3x3, up to 8x8 squares hidden inside the grid too, there are actually 204 squares in total.'
    },
    {
      id: 'wrd_anagram', theme: 'words', media: 'svg', svg: 'anagram', cap: 'Rearranging all the exact same letters to form a new word',
      q: 'If you rearrange all the letters in "LISTEN", you get "SILENT" — and "EARTH" rearranges into "HEART". What do word-puzzle fans call a pair like this?',
      opts: ['An anagram', 'A rhyme', 'A syllable', 'A compound word', 'A simile'],
      answer: 'An anagram',
      clue1: 'Every single letter gets reused exactly once, just shuffled into a brand-new order.',
      clue2: 'Its name ends in "-gram" (letter) and starts with "ana-".',
      fact: 'Anagrams shuffle the exact same letters into a brand-new word or phrase. Even "astronomer" rearranges neatly into "moon starer", and "dormitory" rearranges into "dirty room".'
    }
  ];

  return { SVGS, THEMES, QUESTIONS };
})();
