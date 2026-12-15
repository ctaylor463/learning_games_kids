// Spanish Explorer v2 Curriculum Data
// 10 Topic Packs x 12 Words (120 total), 80 Sentences (8 per pack), 5 Interactive Mini-Stories, Verb Drills, Custom SVGs

window.SP_DATA = (() => {
  function svgCard(bg, inner) {
    return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="110" fill="${bg}"/>${inner}</svg>`;
  }

  const CUSTOM_VISUALS = {
    // Core Power Verbs (12)
    ser: svgCard('#DCEEFB', '<rect x="34" y="24" width="92" height="62" rx="14" fill="#1E669A"/><circle cx="62" cy="50" r="11" fill="#FFFFFF"/><path d="M46 76c2-11 30-11 32 0" fill="#FFFFFF"/><path d="M84 44h30M84 56h24M84 68h18" stroke="#A6D4FA" stroke-width="5" stroke-linecap="round"/>'),
    estar: svgCard('#D9EFE0', '<path d="M80 20c-16 0-28 12-28 27 0 21 28 45 28 45s28-24 28-45c0-15-12-27-28-27Z" fill="#2A8C53"/><circle cx="80" cy="47" r="10" fill="#FFFFFF"/>'),
    tener: svgCard('#FCF1D2', '<rect x="38" y="34" width="84" height="52" rx="12" fill="#D6921A"/><path d="M62 34v-8a18 18 0 0 1 36 0v8" fill="none" stroke="#8C5900" stroke-width="6"/><rect x="72" y="54" width="16" height="14" rx="4" fill="#FFFFFF"/>'),
    ir: svgCard('#FCE7DA', '<circle cx="80" cy="55" r="34" fill="#D45428"/><path d="M60 55h36M82 41l16 14-16 14" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
    querer: svgCard('#FCE7E9', '<path d="M80 86 C46 62 38 38 55 28 C66 22 76 30 80 39 C84 30 94 22 105 28 C122 38 114 62 80 86 Z" fill="#D94558"/><circle cx="116" cy="30" r="7" fill="#F2B429"/>'),
    hacer: svgCard('#EDE4FB', '<circle cx="80" cy="55" r="22" fill="none" stroke="#7D3FC0" stroke-width="10" stroke-dasharray="10 7"/><circle cx="80" cy="55" r="10" fill="#7D3FC0"/>'),
    poder: svgCard('#DAF3E4', '<path d="M90 18 48 60h27l-5 32 42-42H85l5-32Z" fill="#2A8C53" stroke="#185934" stroke-width="3" stroke-linejoin="round"/>'),
    comer: svgCard('#FCE7DA', '<circle cx="80" cy="55" r="30" fill="#FFFFFF" stroke="#D45428" stroke-width="5"/><circle cx="80" cy="55" r="17" fill="#F5B429"/><path d="M36 30v50M31 30v15M41 30v15M124 30v50" stroke="#5A687A" stroke-width="4.5" stroke-linecap="round"/>'),
    beber: svgCard('#DCEEFB', '<path d="M56 24h48l-7 62H63l-7-62Z" fill="#FFFFFF" stroke="#1E669A" stroke-width="5" stroke-linejoin="round"/><path d="M60 46h40l-4 36H64l-4-36Z" fill="#56A5DD"/>'),
    ver: svgCard('#E6F0FB', '<path d="M24 55 Q80 18 136 55 Q80 92 24 55 Z" fill="#FFFFFF" stroke="#1E669A" stroke-width="5"/><circle cx="80" cy="55" r="16" fill="#1E669A"/><circle cx="80" cy="55" r="7" fill="#0F172A"/><circle cx="85" cy="50" r="3" fill="#FFFFFF"/>'),
    hablar: svgCard('#FCF1D2', '<rect x="30" y="24" width="76" height="48" rx="18" fill="#D45428"/><path d="M46 70 L38 86 L62 70 Z" fill="#D45428"/><path d="M114 38a14 14 0 0 1 0 22M124 30a24 24 0 0 1 0 38" fill="none" stroke="#1E669A" stroke-width="5" stroke-linecap="round"/>'),
    saber: svgCard('#FEF6D4', '<path d="M80 20a24 24 0 0 0-13 44v10h26V64a24 24 0 0 0-13-44Z" fill="#F0B81D" stroke="#A66D00" stroke-width="4"/><rect x="69" y="78" width="22" height="10" rx="4" fill="#5A687A"/>'),

    // Everyday Phrases (12)
    buenos_dias: svgCard('#FFF0CC', '<circle cx="80" cy="62" r="24" fill="#F29F1D"/><path d="M80 22v10M48 34l7 7M112 34l-7 7M34 62h10M116 62h10" stroke="#E06D22" stroke-width="5" stroke-linecap="round"/><rect x="0" y="78" width="160" height="32" fill="#3C9A63"/>'),
    como_estas: svgCard('#DCEEFB', '<rect x="30" y="24" width="100" height="58" rx="22" fill="#1E669A"/><path d="M52 80 L42 96 L68 80 Z" fill="#1E669A"/><circle cx="64" cy="48" r="5" fill="#FFFFFF"/><circle cx="96" cy="48" r="5" fill="#FFFFFF"/><path d="M64 62 Q80 74 96 62" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>'),
    muchas_gracias: svgCard('#FCE7E9', '<path d="M80 88 C42 62 34 36 52 26 C64 20 75 28 80 38 C85 28 96 20 108 26 C126 36 118 62 80 88 Z" fill="#D94558"/>'),
    por_favor: svgCard('#EDE4FB', '<polygon points="80,20 93,46 122,50 101,69 106,96 80,82 54,96 59,69 38,50 67,46" fill="#8C54C7"/>'),
    lo_siento: svgCard('#E5ECF3', '<path d="M46 70h68a18 18 0 0 0 2-36 26 26 0 0 0-50-6 18 18 0 0 0-20 42Z" fill="#7C96B0"/><path d="M62 80l-4 12M80 80l-4 12M98 80l-4 12" stroke="#1E669A" stroke-width="4.5" stroke-linecap="round"/>'),
    no_entiendo: svgCard('#FBEBD0', '<circle cx="80" cy="55" r="34" fill="#D6921A"/><path d="M69 44a11 11 0 1 1 17 9c-4 3-6 5-6 10" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="75" r="4.5" fill="#FFFFFF"/>'),
    donde_esta: svgCard('#D9EFE0', '<circle cx="80" cy="55" r="34" fill="#FFFFFF" stroke="#2A8C53" stroke-width="6"/><polygon points="80,30 90,55 80,80 70,55" fill="#D45428"/><polygon points="80,55 90,55 80,80 70,55" fill="#1E669A"/>'),
    hasta_luego: svgCard('#DCEEFB', '<circle cx="80" cy="55" r="33" fill="#2E7DB5"/><path d="M62 66 Q80 42 98 46" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M88 36 L102 46 L90 58" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
    tengo_hambre: svgCard('#FCE7DA', '<circle cx="80" cy="55" r="32" fill="#FFFFFF" stroke="#D45428" stroke-width="5"/><circle cx="80" cy="55" r="20" fill="#FBF0D1"/><path d="M36 32v46M30 32v14M42 32v14M124 32v46M124 32c6 6 6 18 0 24" stroke="#5A687A" stroke-width="4.5" stroke-linecap="round" fill="none"/>'),
    me_gusta: svgCard('#DAF3E4', '<circle cx="80" cy="55" r="34" fill="#2A8C53"/><path d="M62 56 L75 69 L100 42" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),
    de_nada: svgCard('#E6F4EC', '<circle cx="62" cy="55" r="24" fill="#2A8C53"/><circle cx="98" cy="55" r="24" fill="#1E669A" opacity=".88"/><path d="M72 55h16" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>'),
    buena_suerte: svgCard('#D9EFE0', '<circle cx="68" cy="44" r="14" fill="#2A9454"/><circle cx="92" cy="44" r="14" fill="#2A9454"/><circle cx="68" cy="66" r="14" fill="#2A9454"/><circle cx="92" cy="66" r="14" fill="#2A9454"/><path d="M80 68 Q82 84 92 92" fill="none" stroke="#1E683B" stroke-width="5" stroke-linecap="round"/>'),

    // Colors & Time (12)
    rojo: svgCard('#FCE5E5', '<circle cx="80" cy="55" r="34" fill="#D93838"/><circle cx="69" cy="43" r="8" fill="#FFFFFF" opacity=".32"/>'),
    azul: svgCard('#DCEEFB', '<circle cx="80" cy="55" r="34" fill="#1F6EC4"/><circle cx="69" cy="43" r="8" fill="#FFFFFF" opacity=".32"/>'),
    verde: svgCard('#DAF3E4', '<circle cx="80" cy="55" r="34" fill="#2A9454"/><circle cx="69" cy="43" r="8" fill="#FFFFFF" opacity=".32"/>'),
    amarillo: svgCard('#FEF6D4', '<circle cx="80" cy="55" r="34" fill="#F0B81D"/><circle cx="69" cy="43" r="8" fill="#FFFFFF" opacity=".38"/>'),
    morado: svgCard('#EFE2FA', '<circle cx="80" cy="55" r="34" fill="#7D3FC0"/><circle cx="69" cy="43" r="8" fill="#FFFFFF" opacity=".32"/>'),
    hoy: svgCard('#FEF1D6', '<rect x="44" y="24" width="72" height="64" rx="12" fill="#FFFFFF" stroke="#D45428" stroke-width="5"/><rect x="44" y="24" width="72" height="20" rx="8" fill="#D45428"/><circle cx="80" cy="65" r="13" fill="#F0B81D"/>'),
    manana: svgCard('#DCEEFB', '<path d="M22 80 Q80 62 138 80 L138 110 L22 110 Z" fill="#2A8C53"/><circle cx="80" cy="68" r="22" fill="#F5B429"/><path d="M80 28v11M51 40l8 8M109 40l-8 8M112 58h14" stroke="#E57B28" stroke-width="5" stroke-linecap="round"/>'),
    ayer: svgCard('#E5ECF3', '<circle cx="80" cy="55" r="32" fill="#FFFFFF" stroke="#4E6680" stroke-width="5"/><path d="M88 55H62M72 43L59 55l13 12" fill="none" stroke="#D45428" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
    siempre: svgCard('#E6F0FB', '<path d="M48 55c0-13 18-17 32 0s32 13 32 0-18-17-32 0-32 13-32 0Z" fill="none" stroke="#1E669A" stroke-width="9" stroke-linecap="round"/>'),
    nunca: svgCard('#FDE5E5', '<circle cx="80" cy="55" r="32" fill="none" stroke="#C83E3E" stroke-width="8"/><path d="M57 32l46 46" stroke="#C83E3E" stroke-width="8" stroke-linecap="round"/>'),
    rapido: svgCard('#FCE7DA', '<path d="M90 18 46 60h28l-6 34 46-44H86l4-32Z" fill="#E56B38" stroke="#A63414" stroke-width="3" stroke-linejoin="round"/>'),
    despacio: svgCard('#DAF3E4', '<path d="M40 72c0-22 17-36 38-36s38 14 38 36H40Z" fill="#2A8C53"/><circle cx="122" cy="62" r="10" fill="#52B778"/><circle cx="125" cy="59" r="2.2" fill="#1E293B"/><rect x="52" y="72" width="12" height="14" rx="5" fill="#52B778"/><rect x="94" y="72" width="12" height="14" rx="5" fill="#52B778"/>'),

    // Days & Question Words (12)
    lunes: svgCard('#DCEEFB', '<rect x="36" y="22" width="88" height="68" rx="14" fill="#FFFFFF" stroke="#1E669A" stroke-width="4.5"/><rect x="36" y="22" width="88" height="22" rx="10" fill="#1E669A"/><text x="80" y="75" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#1E669A">MON</text>'),
    viernes: svgCard('#FCF1D2', '<rect x="36" y="22" width="88" height="68" rx="14" fill="#FFFFFF" stroke="#D6921A" stroke-width="4.5"/><rect x="36" y="22" width="88" height="22" rx="10" fill="#D6921A"/><text x="80" y="75" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#B8760A">FRI</text>'),
    sabado: svgCard('#DAF3E4', '<rect x="36" y="22" width="88" height="68" rx="14" fill="#FFFFFF" stroke="#2A8C53" stroke-width="4.5"/><rect x="36" y="22" width="88" height="22" rx="10" fill="#2A8C53"/><text x="80" y="75" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#2A8C53">SAT</text>'),
    domingo: svgCard('#FCE7DA', '<rect x="36" y="22" width="88" height="68" rx="14" fill="#FFFFFF" stroke="#D45428" stroke-width="4.5"/><rect x="36" y="22" width="88" height="22" rx="10" fill="#D45428"/><text x="80" y="75" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#D45428">SUN</text>'),
    semana: svgCard('#EDE4FB', '<rect x="18" y="34" width="124" height="44" rx="12" fill="#FFFFFF" stroke="#7D3FC0" stroke-width="4"/><g fill="#7D3FC0"><rect x="26" y="45" width="11" height="22" rx="3"/><rect x="42" y="45" width="11" height="22" rx="3"/><rect x="58" y="45" width="11" height="22" rx="3"/><rect x="74" y="45" width="11" height="22" rx="3"/><rect x="90" y="45" width="11" height="22" rx="3"/><rect x="106" y="45" width="11" height="22" rx="3"/><rect x="122" y="45" width="11" height="22" rx="3"/></g>'),
    hora: svgCard('#E6F0FB', '<circle cx="80" cy="55" r="34" fill="#FFFFFF" stroke="#1E669A" stroke-width="5"/><path d="M80 34v21l15 9" fill="none" stroke="#D45428" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="55" r="4" fill="#1E669A"/>'),
    que: svgCard('#FCE7DA', '<circle cx="80" cy="55" r="35" fill="#D45428"/><text x="80" y="67" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="36" fill="#FFFFFF">¿?</text>'),
    quien: svgCard('#DCEEFB', '<circle cx="80" cy="40" r="15" fill="#1E669A"/><path d="M52 84c2-18 54-18 56 0" fill="#1E669A"/><text x="122" y="48" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#D45428">?</text>'),
    cuando: svgCard('#FCF1D2', '<circle cx="72" cy="55" r="28" fill="#FFFFFF" stroke="#D6921A" stroke-width="5"/><path d="M72 39v16l11 7" fill="none" stroke="#D6921A" stroke-width="5" stroke-linecap="round"/><text x="118" y="62" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#D45428">?</text>'),
    por_que: svgCard('#EDE4FB', '<rect x="30" y="26" width="100" height="58" rx="20" fill="#7D3FC0"/><text x="80" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#FFFFFF">WHY</text>'),
    cuanto: svgCard('#DAF3E4', '<circle cx="80" cy="55" r="35" fill="#2A8C53"/><text x="80" y="67" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">123?</text>'),
    porque: svgCard('#DCEEFB', '<path d="M32 55h76M92 37l20 18-20 18" fill="none" stroke="#1E669A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="55" r="10" fill="#D45428"/>'),

    // Descriptions & Feelings (12)
    grande: svgCard('#FCE7DA', '<circle cx="96" cy="55" r="34" fill="#D45428"/><circle cx="42" cy="76" r="11" fill="#9AA8B8"/>'),
    pequeno: svgCard('#DCEEFB', '<circle cx="58" cy="55" r="32" fill="#CBD5E1"/><circle cx="112" cy="74" r="11" fill="#1E669A"/>'),
    facil: svgCard('#DAF3E4', '<circle cx="80" cy="55" r="34" fill="#2A8C53"/><path d="M62 56l13 13 24-26" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),
    dificil: svgCard('#FCE7DA', '<path d="M24 88 L64 34 L94 64 L114 42 L136 88 Z" fill="#C85227"/><path d="M56 44 L64 34 L73 43 L68 47 L64 43 L60 47 Z" fill="#FFFFFF"/>'),
    caliente: svgCard('#FCE5E5', '<path d="M80 18 C64 40 52 52 52 68 a28 28 0 0 0 56 0 C108 52 96 40 80 18 Z" fill="#E04F26"/><path d="M80 46 C72 56 68 62 68 70 a12 12 0 0 0 24 0 C92 62 88 56 80 46 Z" fill="#F8C94C"/>'),
    frio: svgCard('#DCEEFB', '<g stroke="#1E669A" stroke-width="5.5" stroke-linecap="round"><path d="M80 20v70M45 38l70 34M115 38L45 72"/></g><circle cx="80" cy="55" r="9" fill="#56A5DD"/>'),
    feliz: svgCard('#FEF6D4', '<circle cx="80" cy="55" r="35" fill="#F2B829"/><circle cx="67" cy="47" r="4.5" fill="#1E293B"/><circle cx="93" cy="47" r="4.5" fill="#1E293B"/><path d="M63 62 Q80 78 97 62" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>'),
    triste: svgCard('#E5ECF3', '<circle cx="80" cy="55" r="35" fill="#7D9CC0"/><circle cx="67" cy="47" r="4.5" fill="#1E293B"/><circle cx="93" cy="47" r="4.5" fill="#1E293B"/><path d="M64 72 Q80 58 96 72" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>'),
    cansado: svgCard('#EDE4FB', '<circle cx="80" cy="55" r="34" fill="#8C6AB8"/><path d="M60 49h14M86 49h14M68 68h24" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><text x="116" y="34" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#5D3C8A">Zzz</text>'),
    nuevo: svgCard('#FEF6D4', '<polygon points="80,14 91,42 122,44 98,63 106,93 80,76 54,93 62,63 38,44 69,42" fill="#F0B81D" stroke="#C87A08" stroke-width="3"/>'),
    divertido: svgCard('#FCE7E9', '<polygon points="44,86 64,30 100,66" fill="#D45428"/><circle cx="102" cy="34" r="7" fill="#2A8C53"/><circle cx="118" cy="54" r="6" fill="#1E669A"/><circle cx="84" cy="24" r="5" fill="#F0B81D"/>'),
    interesante: svgCard('#DCEEFB', '<circle cx="72" cy="50" r="24" fill="#FFFFFF" stroke="#1E669A" stroke-width="6"/><path d="M90 68l22 22" stroke="#D45428" stroke-width="8" stroke-linecap="round"/>')
  };

  // 10 Topic Packs (symmetrical 5x2 grid on iPad, 12 words & 8 sentences each)
  const PACKS = [
    { id: 'food', name: 'Food & Drinks', icon: 'pk_food', rule: 'Nouns carry gender: "el" for masculine (el pan, el queso) and "la" for feminine (la manzana, la sopa). Exception: "el agua" uses "el" for smooth sound.' },
    { id: 'animals', name: 'Animals & Nature', icon: 'pk_animals', rule: 'Watch Spanish sounds: double "rr" rolls (perro), "j" sounds like strong "h" (pájaro), "ll" sounds like "y" (caballo), and "ñ" sounds like "ny" (montaña).' },
    { id: 'places', name: 'Places & Travel', icon: 'pk_places', rule: 'Use "está" (never "es") for location: "¿Dónde está la biblioteca?". Words ending in "-dad" like "la ciudad" are always feminine.' },
    { id: 'verbs', name: 'Action Verbs', icon: 'pk_verbs', rule: 'Every Spanish verb ends in "-ar", "-er", or "-ir" in its base "to ___" form. Keep that base form right after "me gusta" or "quiero".' },
    { id: 'power', name: 'Power Verbs', icon: 'pk_power', rule: 'Two verbs mean "to be": "ser" for traits/identity (es grande) and "estar" for locations/feelings/today\'s states (está feliz, está cerca).' },
    { id: 'phrases', name: 'Everyday Phrases', icon: 'pk_phrases', rule: 'Spanish starts questions with "¿" and exclamations with "¡". Put "no" directly in front of any verb to make it negative (No entiendo).' },
    { id: 'basics', name: 'Colors & Time', icon: 'pk_basics', rule: 'Colors ending in "-o" change to "-a" with feminine nouns (manzana roja). Colors like "azul" and "verde" stay the same for both.' },
    { id: 'questions', name: 'Days & Questions', icon: 'pk_questions', rule: 'All question words carry an accent mark (¿qué?, ¿quién?, ¿dónde?, ¿cuándo?, ¿por qué?). Days of the week are NOT capitalized in Spanish.' },
    { id: 'school', name: 'School & Hobbies', icon: 'pk_school', rule: 'Many school and hobby words are close cognates (la música, la bicicleta, la guitarra), which helps you build longer sentences right away.' },
    { id: 'feelings', name: 'Feelings & Traits', icon: 'pk_feelings', rule: 'Adjectives usually come AFTER the noun (el libro nuevo, la sopa caliente) and match its gender (perro pequeño, casa pequeña).' }
  ];

  // 120 Words (12 per pack) — `cat` separates sub-categories so Quiz distractors stay sharp
  const WORDS = [
    // 1. Food & Drinks (12)
    { id: 'manzana', pack: 'food', cat: 'food', es: 'la manzana', en: 'apple', img: 'img/manzana.jpg', note: 'Feminine noun: uses "la" (the) or "una" (a).' },
    { id: 'pan', pack: 'food', cat: 'food', es: 'el pan', en: 'bread', img: 'img/pan.jpg', note: 'A bakery is a "panadería" — built right from "pan".' },
    { id: 'queso', pack: 'food', cat: 'food', es: 'el queso', en: 'cheese', img: 'img/queso.jpg', note: 'That is where the word "quesadilla" comes from.' },
    { id: 'agua', pack: 'food', cat: 'food', es: 'el agua', en: 'water', img: 'img/agua.jpg', note: 'Fun trick: "agua" is feminine ("agua fría"), but uses "el" so two "a" sounds do not blur.' },
    { id: 'naranja', pack: 'food', cat: 'food', es: 'la naranja', en: 'orange', img: 'img/naranja.jpg', note: 'Works for both the fruit and the color orange.' },
    { id: 'huevo', pack: 'food', cat: 'food', es: 'el huevo', en: 'egg', img: 'img/huevo.jpg', note: 'The "h" in Spanish is always completely silent.' },
    { id: 'fresa', pack: 'food', cat: 'food', es: 'la fresa', en: 'strawberry', img: 'img/fresa.jpg', note: 'In parts of South America, strawberries are called "frutillas".' },
    { id: 'chocolate', pack: 'food', cat: 'food', es: 'el chocolate', en: 'chocolate', img: 'img/chocolate.jpg', note: 'Comes from Nahuatl (Aztec) "xocolatl" and entered English via Spanish.' },
    { id: 'sopa', pack: 'food', cat: 'food', es: 'la sopa', en: 'soup', img: 'img/sopa.jpg', note: 'Close cognate with English "soup".' },
    { id: 'helado', pack: 'food', cat: 'food', es: 'el helado', en: 'ice cream', img: 'img/helado.jpg', note: 'Literally means "frozen" — related to "hielo" (ice).' },
    { id: 'arroz', pack: 'food', cat: 'food', es: 'el arroz', en: 'rice', img: 'img/arroz.jpg', note: 'Came into Spanish from Arabic "ar-ruzz", like many Spanish words starting with "al-" or "ar-".' },
    { id: 'pollo', pack: 'food', cat: 'food', es: 'el pollo', en: 'chicken', img: 'img/pollo.jpg', note: 'Double "ll" sounds like "y" (POH-yoh).' },

    // 2. Animals & Nature (12)
    { id: 'perro', pack: 'animals', cat: 'animal', es: 'el perro', en: 'dog', img: 'img/perro.jpg', note: 'Double "rr" gets a rolled tongue trill; single "r" is a quick tap.' },
    { id: 'gato', pack: 'animals', cat: 'animal', es: 'el gato', en: 'cat', img: 'img/gato.jpg', note: 'Use "el gato" for a male cat and "la gata" for a female cat.' },
    { id: 'pajaro', pack: 'animals', cat: 'animal', es: 'el pájaro', en: 'bird', img: 'img/pajaro.jpg', note: 'The Spanish "j" sounds like a strong English "h" (PAH-ha-roh).' },
    { id: 'caballo', pack: 'animals', cat: 'animal', es: 'el caballo', en: 'horse', img: 'img/caballo.jpg', note: 'Double "ll" sounds like "y" (ka-BAH-yoh).' },
    { id: 'tortuga', pack: 'animals', cat: 'animal', es: 'la tortuga', en: 'turtle', img: 'img/tortuga.jpg', note: 'Used for both sea turtles and land tortoises.' },
    { id: 'mariposa', pack: 'animals', cat: 'animal', es: 'la mariposa', en: 'butterfly', img: 'img/mariposa.jpg', note: 'Monarch butterflies migrate thousands of miles to mountain forests in Mexico.' },
    { id: 'oso', pack: 'animals', cat: 'animal', es: 'el oso', en: 'bear', img: 'img/oso.jpg', note: 'A teddy bear is an "osito" (little bear).' },
    { id: 'lobo', pack: 'animals', cat: 'animal', es: 'el lobo', en: 'wolf', img: 'img/lobo.jpg', note: 'Notice the "b" between vowels is soft — lips barely touch.' },
    { id: 'pez', pack: 'animals', cat: 'animal', es: 'el pez', en: 'fish', img: 'img/pez.jpg', note: 'A living swimming fish is "el pez"; cooked fish on a plate is "el pescado".' },
    { id: 'montana', pack: 'animals', cat: 'nature', es: 'la montaña', en: 'mountain', img: 'img/montana.jpg', note: 'The tilde over "ñ" makes an "ny" sound, like in "canyon".' },
    { id: 'rio', pack: 'animals', cat: 'nature', es: 'el río', en: 'river', img: 'img/rio.jpg', note: 'You see this word in US place names like Rio Grande ("Big River").' },
    { id: 'bosque', pack: 'animals', cat: 'nature', es: 'el bosque', en: 'forest', img: 'img/bosque.jpg', note: 'Remember "qu" before "e" or "i" sounds like "k" (BOHS-keh).' },

    // 3. Places & Travel (12)
    { id: 'playa', pack: 'places', cat: 'place', es: 'la playa', en: 'beach', img: 'img/playa.jpg', note: 'One of the most recognizable coastal Spanish words.' },
    { id: 'ciudad', pack: 'places', cat: 'place', es: 'la ciudad', en: 'city', img: 'img/ciudad.jpg', note: 'Almost every Spanish noun ending in "-dad" is feminine.' },
    { id: 'biblioteca', pack: 'places', cat: 'place', es: 'la biblioteca', en: 'library', img: 'img/biblioteca.jpg', note: 'Watch out for the false friend: "librería" actually means bookstore.' },
    { id: 'tren', pack: 'places', cat: 'place', es: 'el tren', en: 'train', img: 'img/tren.jpg', note: 'Close cognate with English "train".' },
    { id: 'puente', pack: 'places', cat: 'place', es: 'el puente', en: 'bridge', img: 'img/puente.jpg', note: 'A long holiday weekend is also playfully called a "puente" (bridge).' },
    { id: 'mercado', pack: 'places', cat: 'place', es: 'el mercado', en: 'market', img: 'img/mercado.jpg', note: 'A supermarket is a "supermercado".' },
    { id: 'escuela', pack: 'places', cat: 'place', es: 'la escuela', en: 'school', img: 'img/escuela.jpg', note: 'In many countries people also say "el colegio".' },
    { id: 'museo', pack: 'places', cat: 'place', es: 'el museo', en: 'museum', img: 'img/museo.jpg', note: 'Easy cognate — swap English "-um" for Spanish "-o".' },
    { id: 'parque', pack: 'places', cat: 'place', es: 'el parque', en: 'park', img: 'img/parque.jpg', note: '"qu" sounds like "k" (PAR-keh).' },
    { id: 'casa', pack: 'places', cat: 'place', es: 'la casa', en: 'house', img: 'img/casa.jpg', note: 'Used in "Mi casa es tu casa" (My home is your home).' },
    { id: 'aeropuerto', pack: 'places', cat: 'place', es: 'el aeropuerto', en: 'airport', img: 'img/aeropuerto.jpg', note: 'Built from "aero" (air) + "puerto" (port).' },
    { id: 'calle', pack: 'places', cat: 'place', es: 'la calle', en: 'street', img: 'img/calle.jpg', note: 'Pronounced KAH-yeh — feminine noun even though it ends in "-e".' },

    // 4. Action Verbs (12)
    { id: 'correr', pack: 'verbs', cat: 'verb', es: 'correr', en: 'to run', img: 'img/correr.jpg', note: 'Regular "-er" verb: "yo corro" (I run), "ella corre" (she runs).' },
    { id: 'leer', pack: 'verbs', cat: 'verb', es: 'leer', en: 'to read', img: 'img/leer.jpg', note: 'Pronounce both "e" vowels clearly (leh-EHR).' },
    { id: 'nadar', pack: 'verbs', cat: 'verb', es: 'nadar', en: 'to swim', img: 'img/nadar.jpg', note: 'Regular "-ar" verb: "yo nado" (I swim), "él nada" (he swims).' },
    { id: 'cocinar', pack: 'verbs', cat: 'verb', es: 'cocinar', en: 'to cook', img: 'img/cocinar.jpg', note: 'Related to "la cocina" (the kitchen).' },
    { id: 'escribir', pack: 'verbs', cat: 'verb', es: 'escribir', en: 'to write', img: 'img/escribir.jpg', note: 'Same Latin root as English "scribe" and "describe".' },
    { id: 'cantar', pack: 'verbs', cat: 'verb', es: 'cantar', en: 'to sing', img: 'img/cantar.jpg', note: 'A singer is "un cantante" or "una cantante".' },
    { id: 'viajar', pack: 'verbs', cat: 'verb', es: 'viajar', en: 'to travel', img: 'img/viajar.jpg', note: 'Same root as English "voyage".' },
    { id: 'dormir', pack: 'verbs', cat: 'verb', es: 'dormir', en: 'to sleep', img: 'img/dormir.jpg', note: 'Stem-changer: "o" turns into "ue" in "duermo" (I sleep) and "duerme".' },
    { id: 'dibujar', pack: 'verbs', cat: 'verb', es: 'dibujar', en: 'to draw', img: 'img/dibujar.jpg', note: 'A drawing is "un dibujo".' },
    { id: 'jugar', pack: 'verbs', cat: 'verb', es: 'jugar', en: 'to play', img: 'img/jugar.jpg', note: 'Used for games and sports (musical instruments use "tocar").' },
    { id: 'aprender', pack: 'verbs', cat: 'verb', es: 'aprender', en: 'to learn', img: 'img/aprender.jpg', note: 'Same Latin root as English "apprentice".' },
    { id: 'escuchar', pack: 'verbs', cat: 'verb', es: 'escuchar', en: 'to listen', img: 'img/escuchar.jpg', note: 'No extra "to" needed: "escuchar música" means "to listen to music".' },

    // 5. Core Power Verbs (12)
    { id: 'ser', pack: 'power', cat: 'verb', es: 'ser', en: 'to be (identity / traits)', note: 'Used for identity, traits, and clock time: "soy" (I am), "es" (is), "somos" (we are).' },
    { id: 'estar', pack: 'power', cat: 'verb', es: 'estar', en: 'to be (location/state)', note: 'Used for locations and temporary feelings: "estoy" (I am), "está" (is).' },
    { id: 'tener', pack: 'power', cat: 'verb', es: 'tener', en: 'to have', note: 'Also used for age and hunger: "tengo once años" (I am 11), "tengo hambre".' },
    { id: 'ir', pack: 'power', cat: 'verb', es: 'ir', en: 'to go', note: 'Irregular forms: "voy" (I go), "va" (goes), "vamos" (we go / let us go).' },
    { id: 'querer', pack: 'power', cat: 'verb', es: 'querer', en: 'to want', note: 'Stem-changer: "quiero" (I want), "quiere" (he/she wants).' },
    { id: 'hacer', pack: 'power', cat: 'verb', es: 'hacer', en: 'to do / make', note: 'Also used for weather: "hace calor" (it is hot), "hace frío" (it is cold).' },
    { id: 'poder', pack: 'power', cat: 'verb', es: 'poder', en: 'to be able / can', note: 'Stem-changer: "puedo" (I can), "puede" (can). Related to English "power".' },
    { id: 'comer', pack: 'power', cat: 'verb', es: 'comer', en: 'to eat', note: 'Regular "-er" verb: "como" (I eat), "come" (eats), "comemos" (we eat).' },
    { id: 'beber', pack: 'power', cat: 'verb', es: 'beber', en: 'to drink', note: 'Related to English "beverage". In Mexico, "tomar" is also common.' },
    { id: 'ver', pack: 'power', cat: 'verb', es: 'ver', en: 'to see', note: '"Veo" (I see), "ve" (sees). Used for movies and TV too.' },
    { id: 'hablar', pack: 'power', cat: 'verb', es: 'hablar', en: 'to speak', note: 'Silent "h": "hablo español" (I speak Spanish).' },
    { id: 'saber', pack: 'power', cat: 'verb', es: 'saber', en: 'to know (facts)', note: '"Sé" (I know), "no sé" (I do not know). Used for facts and skills.' },

    // 6. Everyday Phrases (12)
    { id: 'buenos_dias', pack: 'phrases', cat: 'phrase', es: 'Buenos días', en: 'Good morning', note: '"Días" is masculine even though it ends in "-a", so it takes "buenos".' },
    { id: 'como_estas', pack: 'phrases', cat: 'phrase', es: '¿Cómo estás?', en: 'How are you?', note: 'Spanish starts questions with an upside-down question mark (¿).' },
    { id: 'muchas_gracias', pack: 'phrases', cat: 'phrase', es: 'Muchas gracias', en: 'Thank you very much', note: '"Gracias" is plural feminine, so "muchas" ends in "-as".' },
    { id: 'por_favor', pack: 'phrases', cat: 'phrase', es: 'Por favor', en: 'Please', note: 'Literally means "by favor".' },
    { id: 'lo_siento', pack: 'phrases', cat: 'phrase', es: 'Lo siento', en: 'I am sorry', note: 'Literally means "I feel it".' },
    { id: 'no_entiendo', pack: 'phrases', cat: 'phrase', es: 'No entiendo', en: 'I do not understand', note: 'Put "no" directly before any verb to make it negative.' },
    { id: 'donde_esta', pack: 'phrases', cat: 'phrase', es: '¿Dónde está?', en: 'Where is it?', note: 'Always use "está" when asking where something is located.' },
    { id: 'hasta_luego', pack: 'phrases', cat: 'phrase', es: 'Hasta luego', en: 'See you later', note: 'Literally translates to "until later".' },
    { id: 'tengo_hambre', pack: 'phrases', cat: 'phrase', es: 'Tengo hambre', en: 'I am hungry', note: 'Spanish says "I have hunger" (tengo hambre) instead of "I am hungry".' },
    { id: 'me_gusta', pack: 'phrases', cat: 'phrase', es: 'Me gusta mucho', en: 'I like it a lot', note: 'Literally means "it pleases me a lot".' },
    { id: 'de_nada', pack: 'phrases', cat: 'phrase', es: 'De nada', en: 'You are welcome', note: 'Literally means "of nothing" — the classic reply to "gracias".' },
    { id: 'buena_suerte', pack: 'phrases', cat: 'phrase', es: '¡Buena suerte!', en: 'Good luck!', note: '"Suerte" is feminine, so it uses "buena" instead of "bueno".' },

    // 7. Colors & Time (12)
    { id: 'rojo', pack: 'basics', cat: 'color', es: 'rojo', en: 'red', note: 'Changes to "roja" with feminine nouns, like "una manzana roja".' },
    { id: 'azul', pack: 'basics', cat: 'color', es: 'azul', en: 'blue', note: 'Stays "azul" for both masculine and feminine nouns.' },
    { id: 'verde', pack: 'basics', cat: 'color', es: 'verde', en: 'green', note: 'Same root as English "verdant" and the state Vermont ("Green Mountain").' },
    { id: 'amarillo', pack: 'basics', cat: 'color', es: 'amarillo', en: 'yellow', note: 'Double "ll" sounds like "y" (ah-mah-REE-yoh).' },
    { id: 'morado', pack: 'basics', cat: 'color', es: 'morado', en: 'purple', note: 'Comes from "mora" (blackberry/mulberry).' },
    { id: 'hoy', pack: 'basics', cat: 'time', es: 'hoy', en: 'today', note: 'Silent "h" — pronounced just like "oy".' },
    { id: 'manana', pack: 'basics', cat: 'time', es: 'mañana', en: 'tomorrow', note: 'Means both "tomorrow" and "morning" depending on context.' },
    { id: 'ayer', pack: 'basics', cat: 'time', es: 'ayer', en: 'yesterday', note: 'Often paired with past tense verbs like "fui" (I went).' },
    { id: 'siempre', pack: 'basics', cat: 'time', es: 'siempre', en: 'always', note: 'Opposite of "nunca" (never).' },
    { id: 'nunca', pack: 'basics', cat: 'time', es: 'nunca', en: 'never', note: 'Spanish allows double negatives: "No como nunca sopa fría" is correct.' },
    { id: 'rapido', pack: 'basics', cat: 'time', es: 'rápido', en: 'fast', note: 'Close cognate with English "rapid".' },
    { id: 'despacio', pack: 'basics', cat: 'time', es: 'despacio', en: 'slowly', note: 'Say "Habla despacio, por favor" when someone speaks too fast.' },

    // 8. Days & Question Words (12)
    { id: 'lunes', pack: 'questions', cat: 'day', es: 'lunes', en: 'Monday', note: 'Named after "la luna" (the Moon) — days are lowercase in Spanish.' },
    { id: 'viernes', pack: 'questions', cat: 'day', es: 'viernes', en: 'Friday', note: 'Named after the planet Venus (just like French "vendredi").' },
    { id: 'sabado', pack: 'questions', cat: 'day', es: 'sábado', en: 'Saturday', note: 'Uses "el sábado" to mean "on Saturday".' },
    { id: 'domingo', pack: 'questions', cat: 'day', es: 'domingo', en: 'Sunday', note: 'A weekend is "el fin de semana" (the end of the week).' },
    { id: 'semana', pack: 'questions', cat: 'day', es: 'la semana', en: 'week', note: '"Esta semana" means "this week".' },
    { id: 'hora', pack: 'questions', cat: 'day', es: 'la hora', en: 'hour / time', note: 'Silent "h": "¿Qué hora es?" asks "What time is it?".' },
    { id: 'que', pack: 'questions', cat: 'qword', es: '¿qué?', en: 'what?', note: 'Carries an accent mark when asking a question.' },
    { id: 'quien', pack: 'questions', cat: 'qword', es: '¿quién?', en: 'who?', note: 'Becomes "¿quiénes?" when asking about more than one person.' },
    { id: 'cuando', pack: 'questions', cat: 'qword', es: '¿cuándo?', en: 'when?', note: 'Without an accent ("cuando"), it means "when" inside a statement.' },
    { id: 'por_que', pack: 'questions', cat: 'qword', es: '¿por qué?', en: 'why?', note: 'Two words with an accent for "why?"; one word without an accent ("porque") for "because".' },
    { id: 'cuanto', pack: 'questions', cat: 'qword', es: '¿cuánto?', en: 'how much?', note: 'Say "¿Cuánto cuesta?" at a market to ask "How much does it cost?".' },
    { id: 'porque', pack: 'questions', cat: 'qword', es: 'porque', en: 'because', note: 'One word, no accent — the direct answer to "¿por qué?".' },

    // 9. School, Friends & Hobbies (12)
    { id: 'amigo', pack: 'school', cat: 'school', es: 'el amigo', en: 'friend', img: 'img/amigo.jpg', note: 'Use "el amigo" for a boy friend and "la amiga" for a girl friend.' },
    { id: 'mochila', pack: 'school', cat: 'school', es: 'la mochila', en: 'backpack', img: 'img/mochila.jpg', note: 'The "ch" sounds just like in English "cheese".' },
    { id: 'libro', pack: 'school', cat: 'school', es: 'el libro', en: 'book', img: 'img/libro.jpg', note: 'Related to "librería" (bookstore), NOT "biblioteca" (library).' },
    { id: 'musica', pack: 'school', cat: 'school', es: 'la música', en: 'music', img: 'img/musica.jpg', note: 'Accent on the "u" keeps the stress on the first syllable (MOO-see-kah).' },
    { id: 'deporte', pack: 'school', cat: 'school', es: 'el deporte', en: 'sport', img: 'img/deporte.jpg', note: 'Related to old French/English "disport" (recreation).' },
    { id: 'ciencia', pack: 'school', cat: 'school', es: 'la ciencia', en: 'science', img: 'img/ciencia.jpg', note: 'In Latin America, "c" before "i" or "e" sounds like "s" (see-EHN-see-ah).' },
    { id: 'juego', pack: 'school', cat: 'school', es: 'el juego', en: 'game', img: 'img/juego.jpg', note: 'Video game is "el videojuego". Related to the verb "jugar".' },
    { id: 'equipo', pack: 'school', cat: 'school', es: 'el equipo', en: 'team', img: 'img/equipo.jpg', note: 'Means both a sports team and gear/equipment.' },
    { id: 'guitarra', pack: 'school', cat: 'school', es: 'la guitarra', en: 'guitar', img: 'img/guitarra.jpg', note: 'English borrowed "guitar" directly from Spanish "guitarra".' },
    { id: 'bicicleta', pack: 'school', cat: 'school', es: 'la bicicleta', en: 'bicycle', img: 'img/bicicleta.jpg', note: 'Kids often shorten it to "la bici" (the bike).' },
    { id: 'computadora', pack: 'school', cat: 'school', es: 'la computadora', en: 'computer', img: 'img/computadora.jpg', note: 'Standard in Latin America; in Spain people say "el ordenador".' },
    { id: 'cuaderno', pack: 'school', cat: 'school', es: 'el cuaderno', en: 'notebook', img: 'img/cuaderno.jpg', note: 'Comes from Latin "quaternus" (folded sheets of four pages).' },

    // 10. Descriptions & Feelings (12)
    { id: 'grande', pack: 'feelings', cat: 'adj', es: 'grande', en: 'big', note: 'Same ending for both genders: "perro grande", "casa grande".' },
    { id: 'pequeno', pack: 'feelings', cat: 'adj', es: 'pequeño', en: 'small', note: 'Changes to "pequeña" with feminine nouns (tortuga pequeña).' },
    { id: 'facil', pack: 'feelings', cat: 'adj', es: 'fácil', en: 'easy', note: 'Same ending for masculine and feminine nouns.' },
    { id: 'dificil', pack: 'feelings', cat: 'adj', es: 'difícil', en: 'hard / difficult', note: 'Close cognate with English "difficult".' },
    { id: 'caliente', pack: 'feelings', cat: 'adj', es: 'caliente', en: 'hot', note: 'Use for hot food or objects ("sopa caliente"), NOT "I am hot".' },
    { id: 'frio', pack: 'feelings', cat: 'adj', es: 'frío', en: 'cold', note: 'Changes to "fría" for feminine nouns ("agua fría").' },
    { id: 'feliz', pack: 'feelings', cat: 'feeling', es: 'feliz', en: 'happy', note: 'Plural changes "z" to "c": "felices" (happy, plural).' },
    { id: 'triste', pack: 'feelings', cat: 'feeling', es: 'triste', en: 'sad', note: 'Same ending for boys and girls: "estoy triste".' },
    { id: 'cansado', pack: 'feelings', cat: 'feeling', es: 'cansado', en: 'tired', note: 'Boys say "estoy cansado"; girls say "estoy cansada".' },
    { id: 'nuevo', pack: 'feelings', cat: 'adj', es: 'nuevo', en: 'new', note: 'Changes to "nueva" for feminine nouns ("bicicleta nueva").' },
    { id: 'divertido', pack: 'feelings', cat: 'adj', es: 'divertido', en: 'fun', note: 'Changes to "divertida" for feminine nouns ("música divertida").' },
    { id: 'interesante', pack: 'feelings', cat: 'adj', es: 'interesante', en: 'interesting', note: 'Adjectives ending in "-e" stay identical for masculine and feminine nouns.' }
  ];

  // 80 Sentences (8 dedicated sentences per pack — non-leaking content glosses + natural alt word orders)
  const SENTENCES = [
    // 1. Food & Drinks (8)
    { id: 's1', pack: 'food', en: 'I want a red apple.', es: ['Quiero', 'una', 'manzana', 'roja'], extra: ['queso', 'azul'], gloss: { quiero: 'I want', una: 'a (fem.)' }, tip: 'Adjectives like "roja" usually come after the noun and match its feminine gender.' },
    { id: 's2', pack: 'food', en: 'The hot soup is delicious.', es: ['La', 'sopa', 'caliente', 'está', 'deliciosa'], extra: ['fría', 'el'], gloss: { deliciosa: 'delicious' }, tip: 'Use "está" for how a specific meal tastes right now, and feminine "deliciosa" to match "la sopa".' },
    { id: 's3', pack: 'food', en: 'I like chocolate ice cream.', es: ['Me', 'gusta', 'el', 'helado', 'de', 'chocolate'], extra: ['con', 'pan'], gloss: { de: 'of (for flavors)', con: 'with' }, tip: 'Spanish uses "de" for flavors: "helado de chocolate" (ice cream of chocolate).' },
    { id: 's4', pack: 'food', en: 'Bread and cheese, please.', es: ['Pan', 'y', 'queso,', 'por', 'favor'], alt: [['Por', 'favor,', 'pan', 'y', 'queso']], extra: ['agua', 'gracias'], gloss: { y: 'and' }, tip: 'The word "y" means "and" and sounds just like the English letter "e".' },
    { id: 's25', pack: 'food', en: 'I eat chicken with rice.', es: ['Como', 'pollo', 'con', 'arroz'], extra: ['bebo', 'pan'], gloss: { como: 'I eat', bebo: 'I drink', con: 'with' }, tip: 'Spanish drops "yo" when the "-o" ending on "como" already shows "I".' },
    { id: 's26', pack: 'food', en: 'She drinks cold water.', es: ['Ella', 'bebe', 'agua', 'fría'], extra: ['come', 'caliente'], gloss: { ella: 'she', bebe: 'drinks', come: 'eats' }, tip: 'Even though "water" takes "el agua", it is still feminine — so cold water is "agua fría".' },
    { id: 's27', pack: 'food', en: 'We want fresh strawberries.', es: ['Queremos', 'fresas', 'frescas'], extra: ['naranjas', 'quiero'], gloss: { queremos: 'we want', quiero: 'I want', frescas: 'fresh (pl.)' }, tip: 'Add "-s" to make both the noun ("fresas") and its adjective ("frescas") plural.' },
    { id: 's28', pack: 'food', en: 'The orange is very sweet.', es: ['La', 'naranja', 'está', 'muy', 'dulce'], extra: ['el', 'huevo'], gloss: { muy: 'very', dulce: 'sweet' }, tip: '"Dulce" ends in "-e", so it works unchanged for masculine and feminine foods.' },

    // 2. Animals & Nature (8)
    { id: 's5', pack: 'animals', en: 'The dog runs in the park.', es: ['El', 'perro', 'corre', 'en', 'el', 'parque'], extra: ['gato', 'duerme'], gloss: { corre: 'runs', duerme: 'sleeps', en: 'in' }, tip: 'Notice how "correr" (to run) changes to "corre" for he, she, or it.' },
    { id: 's6', pack: 'animals', en: 'The blue bird sings in the forest.', es: ['El', 'pájaro', 'azul', 'canta', 'en', 'el', 'bosque'], extra: ['rojo', 'río'], gloss: { canta: 'sings', en: 'in' }, tip: '"Pájaro" has an accent mark on the first "a" to show which syllable gets the stress.' },
    { id: 's7', pack: 'animals', en: 'The turtle swims in the river.', es: ['La', 'tortuga', 'nada', 'en', 'el', 'río'], extra: ['corre', 'playa'], gloss: { nada: 'swims', corre: 'runs' }, tip: '"Nadar" (to swim) becomes "nada" when talking about one animal or person.' },
    { id: 's8', pack: 'animals', en: 'The bear lives near the mountain.', es: ['El', 'oso', 'vive', 'cerca', 'de', 'la', 'montaña'], extra: ['caballo', 'lejos'], gloss: { vive: 'lives', cerca: 'near', lejos: 'far' }, tip: 'The tilde over "ñ" in "montaña" makes an "ny" sound, like in "canyon".' },
    { id: 's29', pack: 'animals', en: 'The wolf runs through the forest.', es: ['El', 'lobo', 'corre', 'por', 'el', 'bosque'], extra: ['oso', 'nada'], gloss: { corre: 'runs', nada: 'swims', por: 'through' }, tip: '"Por" often means "through" or "along" when describing movement.' },
    { id: 's30', pack: 'animals', en: 'A small fish swims fast.', es: ['Un', 'pez', 'pequeño', 'nada', 'rápido'], extra: ['grande', 'pájaro'], gloss: { un: 'a (masc.)', nada: 'swims' }, tip: 'Use "un" (a) for masculine nouns like "pez" and "una" for feminine nouns.' },
    { id: 's31', pack: 'animals', en: 'The butterfly is yellow and orange.', es: ['La', 'mariposa', 'es', 'amarilla', 'y', 'naranja'], extra: ['el', 'azul'], gloss: { amarilla: 'yellow (fem.)' }, tip: 'Use "es" for permanent traits like an animal\'s colors.' },
    { id: 's32', pack: 'animals', en: 'The big horse drinks from the river.', es: ['El', 'caballo', 'grande', 'bebe', 'en', 'el', 'río'], extra: ['pequeño', 'come'], gloss: { bebe: 'drinks', come: 'eats', en: 'at / in' }, tip: '"Grande" stays the same for both masculine and feminine nouns.' },

    // 3. Places & Travel (8)
    { id: 's9', pack: 'places', en: 'Where is the library?', es: ['¿Dónde', 'está', 'la', 'biblioteca?'], extra: ['es', 'escuela'], gloss: { está: 'is (location/state)', es: 'is (identity/trait)' }, tip: 'Spanish starts questions with "¿" and always uses "está" for locations.' },
    { id: 's10', pack: 'places', en: 'The train arrives at the city.', es: ['El', 'tren', 'llega', 'a', 'la', 'ciudad'], extra: ['parque', 'de'], gloss: { llega: 'arrives', a: 'to / at', de: 'of / from' }, tip: 'Words ending in "-dad" like "ciudad" (city) are always feminine.' },
    { id: 's11', pack: 'places', en: 'We are going to the beach tomorrow.', es: ['Vamos', 'a', 'la', 'playa', 'mañana'], alt: [['Mañana', 'vamos', 'a', 'la', 'playa']], extra: ['hoy', 'museo'], gloss: { vamos: 'we go / are going', a: 'to' }, tip: '"Vamos" means "we go" or "let us go" — no extra word for "we" is needed.' },
    { id: 's12', pack: 'places', en: 'The market is near my house.', es: ['El', 'mercado', 'está', 'cerca', 'de', 'mi', 'casa'], extra: ['es', 'puente'], gloss: { cerca: 'near', mi: 'my' }, tip: 'Use "está" whenever you describe where a place or person is located.' },
    { id: 's33', pack: 'places', en: 'The airport is very big.', es: ['El', 'aeropuerto', 'es', 'muy', 'grande'], extra: ['está', 'pequeño'], gloss: { muy: 'very' }, tip: 'Size is a lasting trait, so "ser" ("es") fits here.' },
    { id: 's34', pack: 'places', en: 'My street is quiet and green.', es: ['Mi', 'calle', 'es', 'tranquila', 'y', 'verde'], extra: ['el', 'ruidosa'], gloss: { tranquila: 'quiet', ruidosa: 'noisy', mi: 'my' }, tip: '"La calle" is feminine, so "tranquila" takes an "-a" ending.' },
    { id: 's35', pack: 'places', en: 'The bridge crosses the river.', es: ['El', 'puente', 'cruza', 'el', 'río'], extra: ['la', 'bosque'], gloss: { cruza: 'crosses' }, tip: '"El puente" is masculine even though it ends in "-e".' },
    { id: 's36', pack: 'places', en: 'We visit the museum today.', es: ['Visitamos', 'el', 'museo', 'hoy'], alt: [['Hoy', 'visitamos', 'el', 'museo']], extra: ['mañana', 'playa'], gloss: { visitamos: 'we visit' }, tip: 'The "-amos" ending on "-ar" verbs always means "we".' },

    // 4. Action Verbs (8)
    { id: 's13', pack: 'verbs', en: 'I like to read at school.', es: ['Me', 'gusta', 'leer', 'en', 'la', 'escuela'], extra: ['escribir', 'casa'], gloss: { en: 'at / in' }, tip: 'After "me gusta", keep the action verb in its basic "-ar/-er/-ir" form (leer).' },
    { id: 's14', pack: 'verbs', en: 'My cat always sleeps on the sofa.', es: ['Mi', 'gato', 'siempre', 'duerme', 'en', 'el', 'sofá'], alt: [['Mi', 'gato', 'duerme', 'siempre', 'en', 'el', 'sofá']], extra: ['nunca', 'perro'], gloss: { duerme: 'sleeps', sofá: 'sofa', mi: 'my' }, tip: '"Dormir" is a stem-changing verb: the "o" shifts to "ue" in "duerme".' },
    { id: 's15', pack: 'verbs', en: 'I want to travel by train.', es: ['Quiero', 'viajar', 'en', 'tren'], extra: ['jugar', 'puente'], gloss: { quiero: 'I want', en: 'by / in' }, tip: 'Just like "me gusta", "quiero" (I want) pairs with the basic verb form "viajar".' },
    { id: 's16', pack: 'verbs', en: 'She likes to draw and cook.', es: ['A', 'ella', 'le', 'gusta', 'dibujar', 'y', 'cocinar'], extra: ['cantar', 'nadar'], gloss: { ella: 'she / her', le: 'to her' }, tip: 'Use "me gusta" for "I like" and "a ella le gusta" for "she likes".' },
    { id: 's37', pack: 'verbs', en: 'I want to learn Spanish.', es: ['Quiero', 'aprender', 'español'], extra: ['hablar', 'escribir'], gloss: { quiero: 'I want', español: 'Spanish' }, tip: 'Names of languages like "español" are lowercase in Spanish.' },
    { id: 's38', pack: 'verbs', en: 'We listen to music at home.', es: ['Escuchamos', 'música', 'en', 'casa'], extra: ['cantamos', 'escuela'], gloss: { escuchamos: 'we listen to', cantamos: 'we sing' }, tip: 'Notice "escuchar" already includes the idea of "to" — no extra "a" before "música".' },
    { id: 's39', pack: 'verbs', en: 'I write in my new notebook.', es: ['Escribo', 'en', 'mi', 'cuaderno', 'nuevo'], alt: [['Escribo', 'en', 'mi', 'nuevo', 'cuaderno']], extra: ['leo', 'libro'], gloss: { escribo: 'I write', leo: 'I read', mi: 'my' }, tip: 'Regular "-ir" verbs like "escribir" drop "-ir" and add "-o" for "I".' },
    { id: 's40', pack: 'verbs', en: 'He sings very well.', es: ['Él', 'canta', 'muy', 'bien'], extra: ['ella', 'mal'], gloss: { él: 'he', ella: 'she', bien: 'well', mal: 'badly' }, tip: 'Notice the accent mark: "él" means "he", while "el" without an accent means "the".' },

    // 5. Core Power Verbs (8)
    { id: 's41', pack: 'power', en: 'I have a small dog.', es: ['Tengo', 'un', 'perro', 'pequeño'], extra: ['soy', 'gato'], gloss: { tengo: 'I have', soy: 'I am', un: 'a (masc.)' }, tip: '"Tener" is irregular for "I" — it takes "-go" ("tengo").' },
    { id: 's42', pack: 'power', en: 'Can you speak slowly?', es: ['¿Puedes', 'hablar', 'despacio?'], extra: ['puedo', 'rápido'], gloss: { puedes: 'can you', puedo: 'I can' }, tip: '"Poder" changes "o" to "ue" ("puedo", "puedes") and pairs with a base verb ("hablar").' },
    { id: 's43', pack: 'power', en: 'I know where the park is.', es: ['Sé', 'dónde', 'está', 'el', 'parque'], extra: ['es', 'quiero'], gloss: { sé: 'I know', quiero: 'I want' }, tip: '"Sé" (I know) carries an accent mark to distinguish it from the pronoun "se".' },
    { id: 's44', pack: 'power', en: 'I am going to make soup.', es: ['Voy', 'a', 'hacer', 'sopa'], extra: ['vamos', 'comer'], gloss: { voy: 'I am going', vamos: 'we are going' }, tip: '"Voy a + verb" is the easiest way to talk about the near future ("I am going to...").' },
    { id: 's45', pack: 'power', en: 'We see the moon tonight.', es: ['Vemos', 'la', 'luna', 'esta', 'noche'], alt: [['Esta', 'noche', 'vemos', 'la', 'luna']], extra: ['ven', 'hoy'], gloss: { vemos: 'we see', ven: 'they see', luna: 'moon', noche: 'night' }, tip: '"Ver" uses "vemos" for "we see".' },
    { id: 's46', pack: 'power', en: 'My friend is very smart.', es: ['Mi', 'amigo', 'es', 'muy', 'inteligente'], extra: ['está', 'cansado'], gloss: { inteligente: 'smart', muy: 'very' }, tip: 'Personality and intelligence use "ser" ("es"), not "estar".' },
    { id: 's47', pack: 'power', en: 'We are at the library.', es: ['Estamos', 'en', 'la', 'biblioteca'], extra: ['somos', 'escuela'], gloss: { estamos: 'we are (location)', somos: 'we are (identity)' }, tip: 'Location ALWAYS uses "estar": "estamos en la biblioteca".' },
    { id: 's48', pack: 'power', en: 'Do you want to eat bread?', es: ['¿Quieres', 'comer', 'pan?'], extra: ['quiero', 'beber'], gloss: { quieres: 'do you want', quiero: 'I want' }, tip: 'To turn a Spanish statement into a yes/no question, just raise your voice and add "¿...?".' },

    // 6. Everyday Phrases (8)
    { id: 's17', pack: 'phrases', en: 'Good morning, how are you?', es: ['Buenos', 'días,', '¿cómo', 'estás?'], extra: ['gracias', 'adiós'], gloss: { adiós: 'goodbye' }, tip: '"Días" is masculine even though it ends in "-a", so it takes "buenos".' },
    { id: 's18', pack: 'phrases', en: 'I am sorry, I do not understand.', es: ['Lo', 'siento,', 'no', 'entiendo'], extra: ['sí', 'hola'], gloss: { siento: 'I feel / am sorry', entiendo: 'I understand' }, tip: 'Put "no" directly before any verb to make it negative.' },
    { id: 's19', pack: 'phrases', en: 'I am hungry and I want soup.', es: ['Tengo', 'hambre', 'y', 'quiero', 'sopa'], extra: ['agua', 'frío'], gloss: { quiero: 'I want' }, tip: 'Spanish literally says "I have hunger" (tengo hambre) instead of "I am hungry".' },
    { id: 's20', pack: 'phrases', en: 'Thank you very much, see you later.', es: ['Muchas', 'gracias,', 'hasta', 'luego'], extra: ['por', 'favor'], gloss: { hasta: 'until', luego: 'later' }, tip: '"Hasta luego" literally means "until later".' },
    { id: 's49', pack: 'phrases', en: 'You are welcome, good luck.', es: ['De', 'nada,', '¡buena', 'suerte!'], extra: ['gracias', 'malo'], gloss: { malo: 'bad', nada: 'nothing' }, tip: 'Spanish exclamations open with an upside-down exclamation mark (¡).' },
    { id: 's50', pack: 'phrases', en: 'I like this game a lot.', es: ['Me', 'gusta', 'mucho', 'este', 'juego'], alt: [['Me', 'gusta', 'este', 'juego', 'mucho']], extra: ['esta', 'libro'], gloss: { este: 'this (masc.)', esta: 'this (fem.)' }, tip: 'Use "este" for masculine nouns ("este juego") and "esta" for feminine nouns.' },
    { id: 's51', pack: 'phrases', en: 'Please, where is the train?', es: ['Por', 'favor,', '¿dónde', 'está', 'el', 'tren?'], alt: [['¿Dónde', 'está', 'el', 'tren,', 'por', 'favor?']], extra: ['es', 'puente'], gloss: {}, tip: '"Por favor" can go at either the start or the end of a polite question.' },
    { id: 's52', pack: 'phrases', en: 'I am very well, thank you.', es: ['Estoy', 'muy', 'bien,', 'gracias'], extra: ['soy', 'mal'], gloss: { estoy: 'I am (feeling)', soy: 'I am (identity)', bien: 'well', mal: 'badly' }, tip: 'Always answer "¿Cómo estás?" with "Estoy..." (not "Soy...").' },

    // 7. Colors & Time (8)
    { id: 's21', pack: 'basics', en: 'Today the sky is very blue.', es: ['Hoy', 'el', 'cielo', 'está', 'muy', 'azul'], alt: [['El', 'cielo', 'está', 'muy', 'azul', 'hoy']], extra: ['verde', 'mañana'], gloss: { cielo: 'sky', muy: 'very' }, tip: 'Because "hoy" describes how the sky looks today, natural Spanish uses "está" rather than "es".' },
    { id: 's22', pack: 'basics', en: 'The horse runs very fast.', es: ['El', 'caballo', 'corre', 'muy', 'rápido'], extra: ['despacio', 'oso'], gloss: { corre: 'runs', muy: 'very' }, tip: '"Muy" means "very" and goes right before an adjective or adverb.' },
    { id: 's23', pack: 'basics', en: 'Please speak slowly.', es: ['Por', 'favor,', 'habla', 'despacio'], alt: [['Habla', 'despacio,', 'por', 'favor']], extra: ['rápido', 'siempre'], gloss: { habla: 'speak (command)' }, tip: 'Both "Por favor, habla despacio" and "Habla despacio, por favor" are completely natural.' },
    { id: 's24', pack: 'basics', en: 'Tomorrow I want to play in the park.', es: ['Mañana', 'quiero', 'jugar', 'en', 'el', 'parque'], alt: [['Quiero', 'jugar', 'en', 'el', 'parque', 'mañana']], extra: ['hoy', 'leer'], gloss: { quiero: 'I want' }, tip: 'Time words like "mañana" can sit cleanly at either the beginning or end of a sentence.' },
    { id: 's53', pack: 'basics', en: 'Yesterday I saw a green turtle.', es: ['Ayer', 'vi', 'una', 'tortuga', 'verde'], alt: [['Vi', 'una', 'tortuga', 'verde', 'ayer']], extra: ['hoy', 'roja'], gloss: { vi: 'I saw', una: 'a (fem.)' }, tip: '"Vi" is the short past-tense form of "ver" (to see).' },
    { id: 's54', pack: 'basics', en: 'I never eat cold soup.', es: ['Nunca', 'como', 'sopa', 'fría'], extra: ['siempre', 'caliente'], gloss: { como: 'I eat' }, tip: 'When "nunca" goes before the verb, you do not need "no".' },
    { id: 's55', pack: 'basics', en: 'My backpack is purple and new.', es: ['Mi', 'mochila', 'es', 'morada', 'y', 'nueva'], extra: ['morado', 'vieja'], gloss: { vieja: 'old (fem.)', mi: 'my' }, tip: 'Both adjectives ("morada" and "nueva") shift to "-a" to agree with "la mochila".' },
    { id: 's56', pack: 'basics', en: 'We always read before sleeping.', es: ['Siempre', 'leemos', 'antes', 'de', 'dormir'], alt: [['Leemos', 'siempre', 'antes', 'de', 'dormir']], extra: ['nunca', 'comer'], gloss: { leemos: 'we read', antes: 'before' }, tip: 'After prepositions like "antes de", Spanish uses the base verb ("dormir"), not "-ing".' },

    // 8. Days & Questions (8)
    { id: 's57', pack: 'questions', en: 'What time is it now?', es: ['¿Qué', 'hora', 'es', 'ahora?'], extra: ['quién', 'está'], gloss: { ahora: 'now' }, tip: 'Clock time always uses "ser": "¿Qué hora es ahora?".' },
    { id: 's58', pack: 'questions', en: 'Who plays guitar on Friday?', es: ['¿Quién', 'toca', 'la', 'guitarra', 'el', 'viernes?'], extra: ['qué', 'lunes'], gloss: { toca: 'plays (instrument)' }, tip: 'Use "el" before a day of the week to say "on Friday" ("el viernes") — and "tocar" for instruments.' },
    { id: 's59', pack: 'questions', en: 'When does the train arrive?', es: ['¿Cuándo', 'llega', 'el', 'tren?'], extra: ['dónde', 'sale'], gloss: { llega: 'arrives', sale: 'leaves' }, tip: 'Spanish does not need an extra helper word like English "does" inside questions.' },
    { id: 's60', pack: 'questions', en: 'Why are you happy on Saturday?', es: ['¿Por', 'qué', 'estás', 'feliz', 'el', 'sábado?'], extra: ['porque', 'triste'], gloss: { estás: 'are you (feeling)' }, tip: 'Notice "¿por qué?" is two words with an accent mark for questions.' },
    { id: 's61', pack: 'questions', en: 'Because we do not have school.', es: ['Porque', 'no', 'tenemos', 'escuela'], extra: ['por', 'qué'], gloss: { tenemos: 'we have' }, tip: '"Porque" (one word, no accent) means "because".' },
    { id: 's62', pack: 'questions', en: 'How much does the cheese cost?', es: ['¿Cuánto', 'cuesta', 'el', 'queso?'], extra: ['cuándo', 'pan'], gloss: { cuesta: 'costs' }, tip: '"¿Cuánto cuesta?" is one of the handiest market phrases in Spanish.' },
    { id: 's63', pack: 'questions', en: 'On Monday I go to school.', es: ['El', 'lunes', 'voy', 'a', 'la', 'escuela'], alt: [['Voy', 'a', 'la', 'escuela', 'el', 'lunes']], extra: ['domingo', 'parque'], gloss: { voy: 'I go' }, tip: 'Days of the week stay lowercase unless they start a sentence.' },
    { id: 's64', pack: 'questions', en: 'This week is very fun.', es: ['Esta', 'semana', 'es', 'muy', 'divertida'], extra: ['este', 'difícil'], gloss: { esta: 'this (fem.)', este: 'this (masc.)', muy: 'very' }, tip: '"La semana" is feminine, so both "esta" and "divertida" take "-a".' },

    // 9. School, Friends & Hobbies (8)
    { id: 's65', pack: 'school', en: 'My friend has a red bicycle.', es: ['Mi', 'amigo', 'tiene', 'una', 'bicicleta', 'roja'], extra: ['rojo', 'libro'], gloss: { tiene: 'has', una: 'a (fem.)' }, tip: '"Tener" becomes "tiene" for he or she.' },
    { id: 's66', pack: 'school', en: 'Science is very interesting.', es: ['La', 'ciencia', 'es', 'muy', 'interesante'], extra: ['el', 'aburrida'], gloss: { aburrida: 'boring', muy: 'very' }, tip: 'When talking about a school subject in general, Spanish usually includes "el" or "la" ("La ciencia").' },
    { id: 's67', pack: 'school', en: 'Our team plays a fun game.', es: ['Nuestro', 'equipo', 'juega', 'un', 'juego', 'divertido'], extra: ['toca', 'triste'], gloss: { nuestro: 'our', juega: 'plays (game/sport)', toca: 'plays (instrument)' }, tip: '"Jugar" is a rare "u -> ue" stem-changer: "juega" (plays).' },
    { id: 's68', pack: 'school', en: 'Where is my blue backpack?', es: ['¿Dónde', 'está', 'mi', 'mochila', 'azul?'], extra: ['es', 'cuaderno'], gloss: { mi: 'my' }, tip: '"Azul" stays the same even though "mochila" is feminine.' },
    { id: 's69', pack: 'school', en: 'I read a new book every week.', es: ['Leo', 'un', 'libro', 'nuevo', 'cada', 'semana'], alt: [['Cada', 'semana', 'leo', 'un', 'libro', 'nuevo'], ['Leo', 'un', 'nuevo', 'libro', 'cada', 'semana']], extra: ['escribo', 'viejo'], gloss: { leo: 'I read', escribo: 'I write', cada: 'every / each', viejo: 'old' }, tip: '"Leer" becomes "leo" for "I read".' },
    { id: 's70', pack: 'school', en: 'We listen to music on the computer.', es: ['Escuchamos', 'música', 'en', 'la', 'computadora'], extra: ['guitarra', 'el'], gloss: { escuchamos: 'we listen to' }, tip: '"La computadora" is feminine, so it uses "la".' },
    { id: 's71', pack: 'school', en: 'She plays the guitar very well.', es: ['Ella', 'toca', 'la', 'guitarra', 'muy', 'bien'], extra: ['juega', 'mal'], gloss: { toca: 'plays (instrument)', juega: 'plays (sport)', bien: 'well', mal: 'badly' }, tip: 'Remember: "jugar" is for sports and games; "tocar" is for musical instruments.' },
    { id: 's72', pack: 'school', en: 'What sport do you like?', es: ['¿Qué', 'deporte', 'te', 'gusta?'], extra: ['me', 'quién'], gloss: { te: 'to you', me: 'to me' }, tip: 'Ask "¿Te gusta...?" ("Do you like...?") and reply "Me gusta..." ("I like...").' },

    // 10. Descriptions & Feelings (8)
    { id: 's73', pack: 'feelings', en: 'I am happy today.', es: ['Estoy', 'feliz', 'hoy'], alt: [['Hoy', 'estoy', 'feliz']], extra: ['soy', 'triste'], gloss: { estoy: 'I am (feeling)', soy: 'I am (identity)' }, tip: 'Feelings and moods use "estar" ("estoy feliz").' },
    { id: 's74', pack: 'feelings', en: 'This game is easy and fun.', es: ['Este', 'juego', 'es', 'fácil', 'y', 'divertido'], extra: ['difícil', 'esta'], gloss: { este: 'this (masc.)', esta: 'this (fem.)' }, tip: 'Use "es" to describe what a game is like overall.' },
    { id: 's75', pack: 'feelings', en: 'My dog is tired after running.', es: ['Mi', 'perro', 'está', 'cansado', 'después', 'de', 'correr'], extra: ['es', 'feliz'], gloss: { después: 'after', mi: 'my' }, tip: 'Use "está cansado" because being tired is a temporary state.' },
    { id: 's76', pack: 'feelings', en: 'The test is not difficult.', es: ['El', 'examen', 'no', 'es', 'difícil'], extra: ['fácil', 'está'], gloss: { examen: 'test / exam' }, tip: 'Place "no" right before the verb ("no es difícil").' },
    { id: 's77', pack: 'feelings', en: 'The house is big and new.', es: ['La', 'casa', 'es', 'grande', 'y', 'nueva'], extra: ['nuevo', 'pequeña'], gloss: {}, tip: '"Grande" stays the same, while "nuevo" shifts to "nueva" for feminine "casa".' },
    { id: 's78', pack: 'feelings', en: 'Why is the cat sad?', es: ['¿Por', 'qué', 'está', 'triste', 'el', 'gato?'], alt: [['¿Por', 'qué', 'el', 'gato', 'está', 'triste?']], extra: ['es', 'feliz'], gloss: {}, tip: 'In Spanish questions, the verb often comes right after the question word before the subject.' },
    { id: 's79', pack: 'feelings', en: 'The movie is very interesting.', es: ['La', 'película', 'es', 'muy', 'interesante'], extra: ['el', 'triste'], gloss: { película: 'movie', muy: 'very' }, tip: '"Interesante" ends in "-e", so it works unchanged for feminine "película".' },
    { id: 's80', pack: 'feelings', en: 'Today the water is very cold.', es: ['Hoy', 'el', 'agua', 'está', 'muy', 'fría'], alt: [['El', 'agua', 'está', 'muy', 'fría', 'hoy']], extra: ['frío', 'caliente'], gloss: { muy: 'very' }, tip: 'Tricky favorite: "el agua" uses "el", yet its adjective is still feminine ("fría")!' }
  ];

  // Verb Conjugation Sprint Drills (for Word Forge -> Grammar Sprint)
  const VERB_DRILLS = [
    { infinitive: 'ser (to be)', pronoun: 'yo (I)', answer: 'soy', opts: ['soy', 'eres', 'es', 'somos'], tip: '"Ser" is irregular: yo soy, tú eres, él/ella es, nosotros somos.' },
    { infinitive: 'estar (location)', pronoun: 'nosotros (we)', answer: 'estamos', opts: ['estamos', 'estoy', 'está', 'somos'], tip: 'Use "estamos" for where we are or how we feel.' },
    { infinitive: 'tener (to have)', pronoun: 'yo (I)', answer: 'tengo', opts: ['tengo', 'tienes', 'tiene', 'tenemos'], tip: '"Tener" gets a "-go" in the "yo" form: "tengo hambre".' },
    { infinitive: 'ir (to go)', pronoun: 'nosotros (we)', answer: 'vamos', opts: ['vamos', 'voy', 'vas', 'va'], tip: '"Vamos" means "we go" and also "let us go".' },
    { infinitive: 'querer (to want)', pronoun: 'yo (I)', answer: 'quiero', opts: ['quiero', 'quiere', 'queremos', 'quieres'], tip: '"Querer" changes "e -> ie" in "quiero", "quieres", and "quiere".' },
    { infinitive: 'correr (to run)', pronoun: 'el perro (it)', answer: 'corre', opts: ['corre', 'corro', 'corres', 'corremos'], tip: 'Regular "-er" verbs end in "-e" for he, she, or it.' },
    { infinitive: 'nadar (to swim)', pronoun: 'la tortuga (it)', answer: 'nada', opts: ['nada', 'nado', 'nadas', 'nadamos'], tip: 'Regular "-ar" verbs end in "-a" for he, she, or it.' },
    { infinitive: 'dormir (to sleep)', pronoun: 'mi gato (it)', answer: 'duerme', opts: ['duerme', 'dormo', 'dormimos', 'duermes'], tip: '"Dormir" changes "o -> ue": "el gato duerme".' },
    { infinitive: 'comer (to eat)', pronoun: 'yo (I)', answer: 'como', opts: ['como', 'come', 'comes', 'comemos'], tip: 'Drop "-er" and add "-o" for "I eat" ("como").' },
    { infinitive: 'hablar (to speak)', pronoun: 'tú (you)', answer: 'hablas', opts: ['hablas', 'hablo', 'habla', 'hablamos'], tip: '"Tú" forms almost always end in "-s": "hablas", "comes", "vives".' },
    { infinitive: 'jugar (to play)', pronoun: 'el equipo (it)', answer: 'juega', opts: ['juega', 'jugo', 'jugamos', 'juegas'], tip: '"Jugar" changes "u -> ue": "el equipo juega".' },
    { infinitive: 'poder (can)', pronoun: 'tú (you)', answer: 'puedes', opts: ['puedes', 'puedo', 'puede', 'podemos'], tip: '"Poder" changes "o -> ue": "¿Puedes hablar despacio?".' }
  ];

  // 5 Interactive Offline Mini-Stories (Two neural voices: F = es-MX-DaliaNeural, M = es-MX-JorgeNeural)
  const STORIES = [
    {
      id: 'st_park',
      title: 'El Perro en el Parque',
      subtitle: 'The Dog in the Park',
      pack: 'animals',
      img: 'img/perro.jpg',
      level: 'Story 1 · Animals & Food',
      steps: [
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_park_1', es: '¡Buenos días, Mateo! ¿Dónde está tu perro?', en: 'Good morning, Mateo! Where is your dog?' },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_park_2', es: '¡Oh no! Coco corre rápido en el parque.', en: 'Oh no! Coco is running fast in the park.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_park_3', es: 'Mira, Coco ve una mariposa amarilla cerca del río.', en: 'Look, Coco sees a yellow butterfly near the river.' },
        {
          type: 'check',
          q: 'What does Coco spot near the river?',
          opts: ['A yellow butterfly', 'A green turtle', 'A blue bird'],
          answer: 'A yellow butterfly',
          note: '"Una mariposa amarilla cerca del río" = a yellow butterfly near the river.'
        },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_park_4', es: '¡Coco, ven aquí! Tengo queso y pan en mi mochila.', en: 'Coco, come here! I have cheese and bread in my backpack.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_park_5', es: '¡Qué buena idea! Coco siempre tiene hambre.', en: 'What a good idea! Coco is always hungry.' },
        {
          type: 'check',
          q: 'How does Mateo try to get Coco to come back?',
          opts: ['Offering cheese and bread from his backpack', 'Singing a song by the bridge', 'Throwing a red apple into the river'],
          answer: 'Offering cheese and bread from his backpack',
          note: '"Tengo queso y pan en mi mochila" = I have cheese and bread in my backpack.'
        },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_park_6', es: 'Coco regresa rápido, come el queso, y ahora está muy feliz.', en: 'Coco runs back fast, eats the cheese, and now he is very happy.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_park_7', es: '¡Ja, ja! Ahora Coco está cansado y quiere dormir.', en: 'Ha, ha! Now Coco is tired and wants to sleep.' },
        {
          type: 'check',
          q: 'Tap the Spanish word from the story that means "tired".',
          opts: ['cansado', 'rápido', 'amarilla'],
          answer: 'cansado',
          note: '"Ahora Coco está cansado" = Now Coco is tired.'
        }
      ]
    },
    {
      id: 'st_mochila',
      title: '¿Dónde Está Mi Mochila?',
      subtitle: 'Where Is My Backpack?',
      pack: 'school',
      img: 'img/mochila.jpg',
      level: 'Story 2 · School & House',
      steps: [
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_mochila_1', es: '¡Papá! Es lunes y no sé dónde está mi mochila.', en: 'Dad! It is Monday and I do not know where my backpack is.' },
        { type: 'line', speaker: 'Papá', voice: 'M', clip: 'st_mochila_2', es: '¿Qué tienes en la mochila hoy?', en: 'What do you have in your backpack today?' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_mochila_3', es: 'Tengo mi libro de ciencia, mi cuaderno azul y una manzana.', en: 'I have my science book, my blue notebook, and an apple.' },
        {
          type: 'check',
          q: 'Which items are inside Sofía\'s backpack?',
          opts: ['Science book, blue notebook, and an apple', 'A guitar and cold soup', 'Soccer shoes and ice cream'],
          answer: 'Science book, blue notebook, and an apple',
          note: '"Libro de ciencia, cuaderno azul y una manzana".'
        },
        { type: 'line', speaker: 'Papá', voice: 'M', clip: 'st_mochila_4', es: 'Mira cerca de la mesa y en el sofá.', en: 'Look near the table and on the sofa.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_mochila_5', es: 'Mi gato duerme en el sofá, pero mi mochila no está aquí.', en: 'My cat is sleeping on the sofa, but my backpack is not here.' },
        {
          type: 'check',
          q: 'Who does Sofía find on the sofa instead?',
          opts: ['Her sleeping cat', 'Her friend Mateo', 'Her small dog'],
          answer: 'Her sleeping cat',
          note: '"Mi gato duerme en el sofá" = My cat sleeps on the sofa.'
        },
        { type: 'line', speaker: 'Papá', voice: 'M', clip: 'st_mochila_6', es: 'Sofía, mira tu espalda... ¡tu mochila morada está contigo!', en: 'Sofía, look at your back... your purple backpack is on you!' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_mochila_7', es: '¡Ay, lo siento! Muchas gracias, Papá. ¡Hasta luego!', en: 'Oh, I am sorry! Thank you very much, Dad. See you later!' },
        {
          type: 'check',
          q: 'Where was Sofía\'s purple backpack the whole time?',
          opts: ['Already on her back', 'At school in the library', 'Next to her bicycle'],
          answer: 'Already on her back',
          note: '"Tu mochila morada está contigo" = Your purple backpack is with/on you.'
        }
      ]
    },
    {
      id: 'st_mercado',
      title: 'En el Mercado',
      subtitle: 'At the Market',
      pack: 'food',
      img: 'img/mercado.jpg',
      level: 'Story 3 · Food & Questions',
      steps: [
        { type: 'line', speaker: 'Diego', voice: 'M', clip: 'st_mercado_1', es: '¡Hola! Tengo mucha hambre. ¿Qué comida tienes hoy?', en: 'Hello! I am very hungry. What food do you have today?' },
        { type: 'line', speaker: 'Elena', voice: 'F', clip: 'st_mercado_2', es: 'Hoy tenemos fresas rojas, naranjas, pollo con arroz y sopa caliente.', en: 'Today we have red strawberries, oranges, chicken with rice, and hot soup.' },
        { type: 'line', speaker: 'Diego', voice: 'M', clip: 'st_mercado_3', es: '¿Cuánto cuesta la sopa caliente, por favor?', en: 'How much does the hot soup cost, please?' },
        {
          type: 'check',
          q: 'What does "¿Cuánto cuesta?" mean?',
          opts: ['How much does it cost?', 'When does it open?', 'Where is the market?'],
          answer: 'How much does it cost?',
          note: '"¿Cuánto?" = how much? + "cuesta" = costs.'
        },
        { type: 'line', speaker: 'Elena', voice: 'F', clip: 'st_mercado_4', es: 'Cuesta cinco dólares. ¿Quieres agua fría también?', en: 'It costs five dollars. Do you want cold water too?' },
        { type: 'line', speaker: 'Diego', voice: 'M', clip: 'st_mercado_5', es: 'Sí, por favor, y un helado de chocolate.', en: 'Yes, please, and a chocolate ice cream.' },
        {
          type: 'check',
          q: 'What flavor of ice cream does Diego ask for?',
          opts: ['Chocolate', 'Strawberry', 'Orange'],
          answer: 'Chocolate',
          note: '"Un helado de chocolate" = a chocolate ice cream.'
        },
        { type: 'line', speaker: 'Elena', voice: 'F', clip: 'st_mercado_6', es: '¡Cuidado! La sopa está muy caliente, pero el helado está frío.', en: 'Careful! The soup is very hot, but the ice cream is cold.' },
        { type: 'line', speaker: 'Diego', voice: 'M', clip: 'st_mercado_7', es: '¡Mmm, está deliciosa! Muchas gracias, Elena.', en: 'Mmm, it is delicious! Thank you very much, Elena.' },
        { type: 'line', speaker: 'Elena', voice: 'F', clip: 'st_mercado_8', es: 'De nada, Diego. ¡Buena suerte!', en: 'You are welcome, Diego. Good luck!' },
        {
          type: 'check',
          q: 'How does Elena reply to "Muchas gracias"?',
          opts: ['De nada (You are welcome)', 'Lo siento (I am sorry)', 'No entiendo (I do not understand)'],
          answer: 'De nada (You are welcome)',
          note: '"De nada" literally means "of nothing".'
        }
      ]
    },
    {
      id: 'st_tren',
      title: 'El Tren Equivocado',
      subtitle: 'The Wrong Train',
      pack: 'places',
      img: 'img/tren.jpg',
      level: 'Story 4 · Travel & Places',
      steps: [
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_tren_1', es: 'Hoy es sábado. ¡Vamos al museo de la ciudad!', en: 'Today is Saturday. Let us go to the city museum!' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_tren_2', es: '¡Sí! El tren azul llega ahora. Vamos rápido.', en: 'Yes! The blue train is arriving now. Let us go fast.' },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_tren_3', es: 'Espera... ¿por qué veo un puente grande y el océano?', en: 'Wait... why do I see a big bridge and the ocean?' },
        {
          type: 'check',
          q: 'Where did Mateo and Sofía originally plan to go?',
          opts: ['The city museum', 'The airport', 'The library'],
          answer: 'The city museum',
          note: '"Vamos al museo de la ciudad" = Let us go to the city museum.'
        },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_tren_4', es: '¡Oh no! El tren azul no va al museo. ¡Va a la playa!', en: 'Oh no! The blue train does not go to the museum. It goes to the beach!' },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_tren_5', es: 'El cielo está muy azul hoy y me gusta mucho nadar.', en: 'The sky is very blue today and I like swimming a lot.' },
        {
          type: 'check',
          q: 'Where is the blue train actually taking them?',
          opts: ['To the beach', 'To the mountain forest', 'To the school'],
          answer: 'To the beach',
          note: '"Va a la playa" = It goes to the beach.'
        },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_tren_6', es: '¡Genial! Podemos nadar hoy y visitar el museo mañana domingo.', en: 'Awesome! We can swim today and visit the museum tomorrow, Sunday.' },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_tren_7', es: '¡A veces un tren equivocado es muy divertido!', en: 'Sometimes the wrong train is really fun!' },
        {
          type: 'check',
          q: 'When will they visit the museum instead?',
          opts: ['Tomorrow, on Sunday', 'On Monday after school', 'Yesterday'],
          answer: 'Tomorrow, on Sunday',
          note: '"Mañana, el domingo" = tomorrow, on Sunday.'
        }
      ]
    },
    {
      id: 'st_biblio',
      title: 'La Biblioteca Secreta',
      subtitle: 'The Secret Library',
      pack: 'questions',
      img: 'img/biblioteca.jpg',
      level: 'Story 5 · False Friends & Mystery',
      steps: [
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_biblio_1', es: 'Mateo, busco un libro nuevo sobre lobos y montañas.', en: 'Mateo, I am looking for a new book about wolves and mountains.' },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_biblio_2', es: '¿Quieres comprar el libro o leer gratis?', en: 'Do you want to buy the book or read for free?' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_biblio_3', es: 'Quiero leer gratis, porque no tengo mucho dinero hoy.', en: 'I want to read for free, because I do not have much money today.' },
        {
          type: 'check',
          q: 'Why does Sofía want to read for free?',
          opts: ['Because she does not have much money today', 'Because the bookstore is closed on Friday', 'Because she lost her computer'],
          answer: 'Because she does not have much money today',
          note: '"Porque no tengo mucho dinero hoy" = because I do not have much money today.'
        },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_biblio_4', es: 'Entonces vamos a la biblioteca, no a la librería.', en: 'Then let us go to the library, not to the bookstore.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_biblio_5', es: '¡Qué interesante! "Librería" suena como "library", pero vende libros.', en: 'How interesting! "Librería" sounds like "library", but it sells books.' },
        {
          type: 'check',
          q: 'Watch the false friend: what does "la librería" actually mean?',
          opts: ['The bookstore', 'The library', 'The science lab'],
          answer: 'The bookstore',
          note: '"La biblioteca" = library; "la librería" = bookstore.'
        },
        { type: 'line', speaker: 'Mateo', voice: 'M', clip: 'st_biblio_6', es: 'En la biblioteca también hay música, computadoras y un juego de ajedrez.', en: 'In the library there is also music, computers, and a chess game.' },
        { type: 'line', speaker: 'Sofía', voice: 'F', clip: 'st_biblio_7', es: '¡Vamos en bicicleta! Aprender español es fácil y divertido.', en: 'Let us go by bicycle! Learning Spanish is easy and fun.' },
        {
          type: 'check',
          q: 'How are Sofía and Mateo going to the library?',
          opts: ['By bicycle', 'By train', 'On horseback'],
          answer: 'By bicycle',
          note: '"¡Vamos en bicicleta!" = Let us go by bicycle!'
        }
      ]
    }
  ];

  return { CUSTOM_VISUALS, PACKS, WORDS, SENTENCES, VERB_DRILLS, STORIES };
})();
