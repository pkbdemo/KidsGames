/**
 * KidsArt - Handcrafted picture-book SVG illustrations for 2-year-olds
 * Warm pastel colors, expressive glossy eyes, chubby friendly silhouettes
 */
(function () {
  const Art = {
    sun: () => `
      <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#FFB74D" stroke-width="10" stroke-linecap="round">
          <line x1="70" y1="8" x2="70" y2="24"/>
          <line x1="70" y1="116" x2="70" y2="132"/>
          <line x1="8" y1="70" x2="24" y2="70"/>
          <line x1="116" y1="70" x2="132" y2="70"/>
          <line x1="26" y1="26" x2="37" y2="37"/>
          <line x1="103" y1="103" x2="114" y2="114"/>
          <line x1="114" y1="26" x2="103" y2="37"/>
          <line x1="37" y1="103" x2="26" y2="114"/>
        </g>
        <circle cx="70" cy="70" r="40" fill="#FFE066" stroke="#FFB74D" stroke-width="5"/>
        <circle cx="54" cy="64" r="5" fill="#5D4037"/>
        <circle cx="86" cy="64" r="5" fill="#5D4037"/>
        <circle cx="52" cy="62" r="2" fill="#FFF"/>
        <circle cx="84" cy="62" r="2" fill="#FFF"/>
        <ellipse cx="46" cy="74" rx="7" ry="4.5" fill="#FF8A80" opacity="0.65"/>
        <ellipse cx="94" cy="74" rx="7" ry="4.5" fill="#FF8A80" opacity="0.65"/>
        <path d="M58 76 Q70 89 82 76" fill="none" stroke="#5D4037" stroke-width="4.5" stroke-linecap="round"/>
      </svg>`,

    cardBubbles: () => `
      <svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <circle cx="62" cy="76" r="44" fill="rgba(255,255,255,0.45)" stroke="#FFFFFF" stroke-width="5"/>
        <circle cx="62" cy="76" r="38" fill="#FF9EBB" opacity="0.45"/>
        <ellipse cx="47" cy="58" rx="13" ry="8" transform="rotate(-32 47 58)" fill="#FFFFFF" opacity="0.88"/>
        <circle cx="122" cy="54" r="34" fill="rgba(255,255,255,0.45)" stroke="#FFFFFF" stroke-width="5"/>
        <circle cx="122" cy="54" r="29" fill="#FFE066" opacity="0.48"/>
        <ellipse cx="110" cy="40" rx="10" ry="6" transform="rotate(-32 110 40)" fill="#FFFFFF" opacity="0.9"/>
        <circle cx="124" cy="112" r="25" fill="rgba(255,255,255,0.45)" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="124" cy="112" r="21" fill="#A6F7B4" opacity="0.5"/>
        <circle cx="116" cy="103" r="5" fill="#FFFFFF" opacity="0.9"/>
        <path d="M54 78 Q62 86 70 78" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <circle cx="53" cy="69" r="3.5" fill="#FFFFFF"/>
        <circle cx="71" cy="69" r="3.5" fill="#FFFFFF"/>
      </svg>`,

    cardPeekaboo: () => `
      <svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <!-- Peeking cute bunny -->
        <ellipse cx="72" cy="40" rx="13" ry="30" transform="rotate(-12 72 40)" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="4"/>
        <ellipse cx="72" cy="42" rx="6" ry="18" transform="rotate(-12 72 42)" fill="#FFB3C6"/>
        <ellipse cx="108" cy="40" rx="13" ry="30" transform="rotate(12 108 40)" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="4"/>
        <ellipse cx="108" cy="42" rx="6" ry="18" transform="rotate(12 108 42)" fill="#FFB3C6"/>
        <circle cx="90" cy="76" r="34" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="4"/>
        <circle cx="77" cy="72" r="5" fill="#5D4037"/>
        <circle cx="103" cy="72" r="5" fill="#5D4037"/>
        <circle cx="75.5" cy="70" r="2" fill="#FFF"/>
        <circle cx="101.5" cy="70" r="2" fill="#FFF"/>
        <ellipse cx="67" cy="80" rx="6" ry="4" fill="#FF9EBB" opacity="0.7"/>
        <ellipse cx="113" cy="80" rx="6" ry="4" fill="#FF9EBB" opacity="0.7"/>
        <polygon points="86,78 94,78 90,83" fill="#FF85A6"/>
        <!-- Bush in front -->
        <circle cx="52" cy="116" r="28" fill="#52C46B"/>
        <circle cx="90" cy="108" r="34" fill="#66D97C"/>
        <circle cx="128" cy="116" r="28" fill="#52C46B"/>
        <circle cx="48" cy="110" r="6" fill="#FFE066"/>
        <circle cx="130" cy="110" r="6" fill="#FF85A6"/>
      </svg>`,

    cardFireworks: () => `
      <svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 118 Q65 40 152 62" fill="none" stroke="#FF85A6" stroke-width="14" stroke-linecap="round" opacity="0.88"/>
        <path d="M26 124 Q70 54 152 74" fill="none" stroke="#FFE066" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
        <path d="M32 130 Q76 68 150 86" fill="none" stroke="#7AE8FF" stroke-width="11" stroke-linecap="round" opacity="0.9"/>
        <g transform="translate(116,44)">
          <path d="M0-26 L7-8 L26-8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26-8 L-7-8 Z" fill="#FFE066" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="-5" cy="-2" r="2.5" fill="#5D4037"/>
          <circle cx="5" cy="-2" r="2.5" fill="#5D4037"/>
          <path d="M-4 4 Q0 8 4 4" fill="none" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <circle cx="52" cy="48" r="7" fill="#FFFFFF"/>
        <circle cx="152" cy="36" r="5" fill="#FFE066"/>
        <circle cx="72" cy="30" r="5" fill="#FF9EBB"/>
      </svg>`,

    cardXylophone: () => `
      <svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="72" width="140" height="14" rx="7" fill="#C98A4B"/>
        <rect x="26" y="30" width="22" height="92" rx="11" fill="#FF7A8A" stroke="#FFF" stroke-width="3.5"/>
        <rect x="54" y="38" width="22" height="80" rx="11" fill="#FFB347" stroke="#FFF" stroke-width="3.5"/>
        <rect x="82" y="45" width="22" height="70" rx="11" fill="#FFE066" stroke="#FFF" stroke-width="3.5"/>
        <rect x="110" y="52" width="22" height="60" rx="11" fill="#7CE89B" stroke="#FFF" stroke-width="3.5"/>
        <rect x="138" y="58" width="22" height="50" rx="11" fill="#7AC8FF" stroke="#FFF" stroke-width="3.5"/>
        <circle cx="37" cy="44" r="3.5" fill="#FFF"/>
        <circle cx="65" cy="51" r="3.5" fill="#FFF"/>
        <circle cx="93" cy="58" r="3.5" fill="#FFF"/>
        <circle cx="121" cy="64" r="3.5" fill="#FFF"/>
        <circle cx="149" cy="70" r="3.5" fill="#FFF"/>
        <text x="122" y="36" font-size="28" fill="#FFFFFF">♪</text>
        <text x="64" y="28" font-size="22" fill="#FFFFFF">♫</text>
      </svg>`,

    cardFeedbear: () => `
      <svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <circle cx="52" cy="42" r="20" fill="#C68B59" stroke="#FFF" stroke-width="4"/>
        <circle cx="52" cy="42" r="10" fill="#F2C6A0"/>
        <circle cx="128" cy="42" r="20" fill="#C68B59" stroke="#FFF" stroke-width="4"/>
        <circle cx="128" cy="42" r="10" fill="#F2C6A0"/>
        <circle cx="90" cy="76" r="46" fill="#C68B59" stroke="#FFF" stroke-width="4"/>
        <ellipse cx="90" cy="90" rx="22" ry="17" fill="#FCE5CD"/>
        <ellipse cx="90" cy="82" rx="8" ry="6" fill="#5D4037"/>
        <circle cx="71" cy="67" r="6" fill="#4E342E"/>
        <circle cx="109" cy="67" r="6" fill="#4E342E"/>
        <circle cx="69" cy="65" r="2.2" fill="#FFF"/>
        <circle cx="107" cy="65" r="2.2" fill="#FFF"/>
        <ellipse cx="59" cy="80" rx="8" ry="5" fill="#FF85A6" opacity="0.65"/>
        <ellipse cx="121" cy="80" rx="8" ry="5" fill="#FF85A6" opacity="0.65"/>
        <path d="M80 94 Q90 105 100 94" fill="#FF7A90" stroke="#5D4037" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Mini strawberry -->
        <g transform="translate(132,102) rotate(12)">
          <path d="M0-14 C14-14 16 4 0 18 C-16 4 -14-14 0-14 Z" fill="#FF5C77" stroke="#FFF" stroke-width="3"/>
          <path d="M-8-14 L0-9 L8-14 L3-19 L-3-19 Z" fill="#66BB6A"/>
        </g>
      </svg>`,

    /* ========== PEEK-A-BOO HIDING SPOTS ========== */
    hidingSpots: {
      barn: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 68 L80 20 L138 68 V136 H22 Z" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
          <path d="M12 72 L80 14 L148 72" fill="none" stroke="#D94848" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="52" y="76" width="56" height="60" rx="8" fill="#FFE8CC" stroke="#D94848" stroke-width="4"/>
          <line x1="52" y1="76" x2="108" y2="136" stroke="#D94848" stroke-width="4"/>
          <line x1="108" y1="76" x2="52" y2="136" stroke="#D94848" stroke-width="4"/>
          <circle cx="80" cy="48" r="11" fill="#FFF3BF" stroke="#D94848" stroke-width="3.5"/>
        </svg>`,
      bush: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <circle cx="44" cy="96" r="34" fill="#52C46B" stroke="#FFFFFF" stroke-width="4"/>
          <circle cx="116" cy="96" r="34" fill="#52C46B" stroke="#FFFFFF" stroke-width="4"/>
          <circle cx="80" cy="76" r="44" fill="#6EE084" stroke="#FFFFFF" stroke-width="4"/>
          <rect x="34" y="102" width="92" height="28" rx="14" fill="#6EE084"/>
          <circle cx="52" cy="84" r="7" fill="#FFE066"/>
          <circle cx="108" cy="88" r="7" fill="#FF85A6"/>
          <circle cx="80" cy="56" r="6" fill="#FFFFFF"/>
        </svg>`,
      cloud: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <circle cx="48" cy="88" r="30" fill="#FFFFFF"/>
          <circle cx="84" cy="70" r="38" fill="#FFFFFF"/>
          <circle cx="118" cy="88" r="28" fill="#FFFFFF"/>
          <rect x="44" y="88" width="76" height="30" rx="15" fill="#FFFFFF"/>
          <circle cx="68" cy="86" r="4" fill="#7A9BB5"/>
          <circle cx="94" cy="86" r="4" fill="#7A9BB5"/>
          <path d="M75 94 Q81 100 87 94" fill="none" stroke="#7A9BB5" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
      gift: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="58" width="104" height="78" rx="16" fill="#FFB347" stroke="#FFFFFF" stroke-width="5"/>
          <rect x="22" y="44" width="116" height="24" rx="10" fill="#FFCC66" stroke="#FFFFFF" stroke-width="5"/>
          <rect x="70" y="44" width="20" height="92" fill="#FF6B8B"/>
          <ellipse cx="64" cy="34" rx="18" ry="12" transform="rotate(-18 64 34)" fill="#FF6B8B" stroke="#FFFFFF" stroke-width="3.5"/>
          <ellipse cx="96" cy="34" rx="18" ry="12" transform="rotate(18 96 34)" fill="#FF6B8B" stroke="#FFFFFF" stroke-width="3.5"/>
          <circle cx="80" cy="40" r="9" fill="#FF85A6"/>
        </svg>`,
      tree: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="88" width="32" height="50" rx="10" fill="#A97142" stroke="#FFFFFF" stroke-width="4"/>
          <circle cx="80" cy="56" r="42" fill="#7CE89B" stroke="#FFFFFF" stroke-width="4"/>
          <circle cx="52" cy="74" r="28" fill="#63D686"/>
          <circle cx="108" cy="74" r="28" fill="#63D686"/>
          <circle cx="62" cy="52" r="8" fill="#FF6B6B"/>
          <circle cx="98" cy="60" r="8" fill="#FF6B6B"/>
          <circle cx="80" cy="36" r="7" fill="#FF6B6B"/>
        </svg>`,
      mushroom: () => `
        <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
          <rect x="56" y="76" width="48" height="58" rx="20" fill="#FFF3E0" stroke="#FFFFFF" stroke-width="4"/>
          <path d="M18 82 C18 32 142 32 142 82 Z" fill="#FF7A90" stroke="#FFFFFF" stroke-width="5"/>
          <circle cx="54" cy="58" r="11" fill="#FFFFFF"/>
          <circle cx="96" cy="50" r="13" fill="#FFFFFF"/>
          <circle cx="118" cy="70" r="8" fill="#FFFFFF"/>
          <circle cx="42" cy="72" r="7" fill="#FFFFFF"/>
        </svg>`
    },

    /* ========== PEEK-A-BOO ANIMALS ========== */
    animals: {
      cat: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="34,64 42,20 74,44" fill="#FFB76B" stroke="#FFF" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="126,64 118,20 86,44" fill="#FFB76B" stroke="#FFF" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="44,54 48,32 64,45" fill="#FF9EBB"/>
          <polygon points="116,54 112,32 96,45" fill="#FF9EBB"/>
          <circle cx="80" cy="86" r="48" fill="#FFB76B" stroke="#FFF" stroke-width="5"/>
          <path d="M70 42 V54 M80 40 V55 M90 42 V54" stroke="#E08B3C" stroke-width="5" stroke-linecap="round"/>
          <circle cx="62" cy="80" r="6.5" fill="#4E342E"/>
          <circle cx="98" cy="80" r="6.5" fill="#4E342E"/>
          <circle cx="60" cy="78" r="2.4" fill="#FFF"/>
          <circle cx="96" cy="78" r="2.4" fill="#FFF"/>
          <ellipse cx="48" cy="92" rx="8" ry="5" fill="#FF85A6" opacity="0.65"/>
          <ellipse cx="112" cy="92" rx="8" ry="5" fill="#FF85A6" opacity="0.65"/>
          <polygon points="75,90 85,90 80,96" fill="#FF6B8B"/>
          <path d="M68 100 Q74 108 80 100 Q86 108 92 100" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M24 88 H46 M24 98 H46 M114 88 H136 M114 98 H136" stroke="#8D5524" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      dog: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="86" rx="18" ry="34" transform="rotate(14 32 86)" fill="#A97142" stroke="#FFF" stroke-width="4"/>
          <ellipse cx="128" cy="86" rx="18" ry="34" transform="rotate(-14 128 86)" fill="#A97142" stroke="#FFF" stroke-width="4"/>
          <circle cx="80" cy="84" r="46" fill="#E6B88A" stroke="#FFF" stroke-width="5"/>
          <ellipse cx="62" cy="74" rx="16" ry="18" fill="#A97142" opacity="0.45"/>
          <ellipse cx="80" cy="98" rx="22" ry="16" fill="#FFF5E6"/>
          <circle cx="63" cy="76" r="6.5" fill="#4E342E"/>
          <circle cx="97" cy="76" r="6.5" fill="#4E342E"/>
          <circle cx="61" cy="74" r="2.4" fill="#FFF"/>
          <circle cx="95" cy="74" r="2.4" fill="#FFF"/>
          <ellipse cx="80" cy="91" rx="9" ry="7" fill="#4E342E"/>
          <path d="M72 103 Q80 112 88 103" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="80" cy="112" rx="7" ry="9" fill="#FF7A90"/>
        </svg>`,
      duck: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <path d="M76 32 Q80 14 90 28 Q98 16 94 34" fill="#FFE066" stroke="#FFB74D" stroke-width="4" stroke-linecap="round"/>
          <circle cx="80" cy="86" r="48" fill="#FFE066" stroke="#FFF" stroke-width="5"/>
          <circle cx="61" cy="76" r="6.5" fill="#4E342E"/>
          <circle cx="99" cy="76" r="6.5" fill="#4E342E"/>
          <circle cx="59" cy="74" r="2.4" fill="#FFF"/>
          <circle cx="97" cy="74" r="2.4" fill="#FFF"/>
          <ellipse cx="48" cy="88" rx="8" ry="5" fill="#FF8A80" opacity="0.65"/>
          <ellipse cx="112" cy="88" rx="8" ry="5" fill="#FF8A80" opacity="0.65"/>
          <ellipse cx="80" cy="96" rx="20" ry="12" fill="#FF9248" stroke="#E66C20" stroke-width="3"/>
          <path d="M64 96 Q80 104 96 96" fill="none" stroke="#C95212" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      cow: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <path d="M46 42 Q34 22 52 28" fill="#FFE082" stroke="#FFF" stroke-width="4"/>
          <path d="M114 42 Q126 22 108 28" fill="#FFE082" stroke="#FFF" stroke-width="4"/>
          <ellipse cx="32" cy="64" rx="16" ry="10" transform="rotate(-18 32 64)" fill="#FFFFFF" stroke="#DDD" stroke-width="3"/>
          <ellipse cx="128" cy="64" rx="16" ry="10" transform="rotate(18 128 64)" fill="#FFFFFF" stroke="#DDD" stroke-width="3"/>
          <circle cx="80" cy="82" r="46" fill="#FFFFFF" stroke="#E6E6E6" stroke-width="5"/>
          <path d="M42 62 Q64 42 74 64 Q56 80 42 62 Z" fill="#5D4037"/>
          <circle cx="106" cy="58" r="13" fill="#5D4037"/>
          <circle cx="62" cy="76" r="6" fill="#3E2723"/>
          <circle cx="98" cy="76" r="6" fill="#3E2723"/>
          <circle cx="60" cy="74" r="2.2" fill="#FFF"/>
          <circle cx="96" cy="74" r="2.2" fill="#FFF"/>
          <ellipse cx="80" cy="104" rx="34" ry="22" fill="#FFBBCB" stroke="#FFF" stroke-width="3"/>
          <circle cx="68" cy="100" r="4" fill="#AD5D70"/>
          <circle cx="92" cy="100" r="4" fill="#AD5D70"/>
          <path d="M70 112 Q80 120 90 112" fill="none" stroke="#AD5D70" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
      frog: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <circle cx="52" cy="52" r="22" fill="#7ED957" stroke="#FFF" stroke-width="4"/>
          <circle cx="108" cy="52" r="22" fill="#7ED957" stroke="#FFF" stroke-width="4"/>
          <circle cx="52" cy="52" r="13" fill="#FFFFFF"/>
          <circle cx="108" cy="52" r="13" fill="#FFFFFF"/>
          <circle cx="53" cy="53" r="6.5" fill="#2E3B28"/>
          <circle cx="107" cy="53" r="6.5" fill="#2E3B28"/>
          <circle cx="51" cy="50" r="2.4" fill="#FFF"/>
          <circle cx="105" cy="50" r="2.4" fill="#FFF"/>
          <ellipse cx="80" cy="94" rx="52" ry="40" fill="#7ED957" stroke="#FFF" stroke-width="5"/>
          <ellipse cx="44" cy="96" rx="9" ry="5.5" fill="#FF85A6" opacity="0.65"/>
          <ellipse cx="116" cy="96" rx="9" ry="5.5" fill="#FF85A6" opacity="0.65"/>
          <path d="M54 96 Q80 118 106 96" fill="none" stroke="#2E5924" stroke-width="4.5" stroke-linecap="round"/>
        </svg>`,
      sheep: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="44" r="24" fill="#FFFFFF"/>
          <circle cx="48" cy="58" r="24" fill="#FFFFFF"/>
          <circle cx="112" cy="58" r="24" fill="#FFFFFF"/>
          <circle cx="42" cy="94" r="24" fill="#FFFFFF"/>
          <circle cx="118" cy="94" r="24" fill="#FFFFFF"/>
          <circle cx="62" cy="118" r="22" fill="#FFFFFF"/>
          <circle cx="98" cy="118" r="22" fill="#FFFFFF"/>
          <ellipse cx="80" cy="88" rx="34" ry="32" fill="#FFE0C8"/>
          <circle cx="66" cy="52" r="14" fill="#FFFFFF"/>
          <circle cx="84" cy="48" r="15" fill="#FFFFFF"/>
          <circle cx="98" cy="54" r="12" fill="#FFFFFF"/>
          <circle cx="66" cy="84" r="5.5" fill="#4E342E"/>
          <circle cx="94" cy="84" r="5.5" fill="#4E342E"/>
          <circle cx="64" cy="82" r="2" fill="#FFF"/>
          <circle cx="92" cy="82" r="2" fill="#FFF"/>
          <ellipse cx="56" cy="94" rx="7" ry="4.5" fill="#FF9EBB" opacity="0.7"/>
          <ellipse cx="104" cy="94" rx="7" ry="4.5" fill="#FF9EBB" opacity="0.7"/>
          <path d="M72 98 Q80 106 88 98" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
      bunny: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="58" cy="42" rx="14" ry="34" transform="rotate(-10 58 42)" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="4"/>
          <ellipse cx="58" cy="44" rx="7" ry="22" transform="rotate(-10 58 44)" fill="#FFB3C6"/>
          <ellipse cx="102" cy="42" rx="14" ry="34" transform="rotate(10 102 42)" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="4"/>
          <ellipse cx="102" cy="44" rx="7" ry="22" transform="rotate(10 102 44)" fill="#FFB3C6"/>
          <circle cx="80" cy="94" r="44" fill="#FFFDF9" stroke="#F0D9C8" stroke-width="5"/>
          <circle cx="64" cy="88" r="6" fill="#4E342E"/>
          <circle cx="96" cy="88" r="6" fill="#4E342E"/>
          <circle cx="62" cy="86" r="2.2" fill="#FFF"/>
          <circle cx="94" cy="86" r="2.2" fill="#FFF"/>
          <ellipse cx="50" cy="98" rx="8" ry="5" fill="#FF9EBB" opacity="0.7"/>
          <ellipse cx="110" cy="98" rx="8" ry="5" fill="#FF9EBB" opacity="0.7"/>
          <polygon points="75,96 85,96 80,102" fill="#FF7A90"/>
          <path d="M71 106 Q80 114 89 106" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
      elephant: () => `
        <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="82" rx="26" ry="36" fill="#9BC8FF" stroke="#FFF" stroke-width="4"/>
          <ellipse cx="34" cy="84" rx="14" ry="22" fill="#FFCAD4"/>
          <ellipse cx="128" cy="82" rx="26" ry="36" fill="#9BC8FF" stroke="#FFF" stroke-width="4"/>
          <ellipse cx="126" cy="84" rx="14" ry="22" fill="#FFCAD4"/>
          <circle cx="80" cy="82" r="44" fill="#A9D2FF" stroke="#FFF" stroke-width="5"/>
          <circle cx="62" cy="74" r="6" fill="#37474F"/>
          <circle cx="98" cy="74" r="6" fill="#37474F"/>
          <circle cx="60" cy="72" r="2.2" fill="#FFF"/>
          <circle cx="96" cy="72" r="2.2" fill="#FFF"/>
          <ellipse cx="52" cy="86" rx="7" ry="4.5" fill="#FF9EBB" opacity="0.65"/>
          <ellipse cx="108" cy="86" rx="7" ry="4.5" fill="#FF9EBB" opacity="0.65"/>
          <path d="M72 86 C72 114 86 124 98 114 C104 109 98 100 90 105" fill="none" stroke="#85B8F5" stroke-width="16" stroke-linecap="round"/>
          <path d="M72 86 C72 114 86 124 98 114 C104 109 98 100 90 105" fill="none" stroke="#A9D2FF" stroke-width="11" stroke-linecap="round"/>
        </svg>`
    },

    /* ========== FEED THE BEAR CHARACTER ========== */
    bear: (mood = 'idle') => {
      const eyes =
        mood === 'happy'
          ? `<path d="M88 124 Q98 112 108 124" fill="none" stroke="#4E342E" stroke-width="6" stroke-linecap="round"/>
             <path d="M152 124 Q162 112 172 124" fill="none" stroke="#4E342E" stroke-width="6" stroke-linecap="round"/>`
          : `<circle cx="98" cy="122" r="10" fill="#4E342E"/>
             <circle cx="162" cy="122" r="10" fill="#4E342E"/>
             <circle class="bear-pupil-l" cx="95" cy="118" r="3.6" fill="#FFFFFF"/>
             <circle class="bear-pupil-r" cx="159" cy="118" r="3.6" fill="#FFFFFF"/>`;

      const mouth =
        mood === 'open'
          ? `<ellipse cx="130" cy="166" rx="28" ry="24" fill="#D94862" stroke="#4E342E" stroke-width="5"/>
             <ellipse cx="130" cy="178" rx="16" ry="9" fill="#FF85A6"/>`
          : mood === 'happy'
          ? `<path d="M108 160 Q130 182 152 160" fill="#FF7A90" stroke="#4E342E" stroke-width="5" stroke-linecap="round"/>`
          : `<path d="M114 162 Q130 175 146 162" fill="none" stroke="#4E342E" stroke-width="5" stroke-linecap="round"/>`;

      return `
        <svg viewBox="0 0 260 280" xmlns="http://www.w3.org/2000/svg">
          <!-- Body -->
          <ellipse cx="130" cy="220" rx="74" ry="50" fill="#C68B59" stroke="#FFFFFF" stroke-width="6"/>
          <ellipse cx="130" cy="226" rx="46" ry="33" fill="#FCE5CD"/>
          <!-- Paws -->
          <ellipse cx="64" cy="204" rx="24" ry="18" transform="rotate(-24 64 204)" fill="#B87A48" stroke="#FFFFFF" stroke-width="4"/>
          <ellipse cx="196" cy="204" rx="24" ry="18" transform="rotate(24 196 204)" fill="#B87A48" stroke="#FFFFFF" stroke-width="4"/>
          <!-- Ears -->
          <circle cx="64" cy="70" r="32" fill="#C68B59" stroke="#FFFFFF" stroke-width="6"/>
          <circle cx="64" cy="70" r="16" fill="#F2C6A0"/>
          <circle cx="196" cy="70" r="32" fill="#C68B59" stroke="#FFFFFF" stroke-width="6"/>
          <circle cx="196" cy="70" r="16" fill="#F2C6A0"/>
          <!-- Head -->
          <circle cx="130" cy="132" r="78" fill="#C68B59" stroke="#FFFFFF" stroke-width="6"/>
          <!-- Snout -->
          <ellipse cx="130" cy="154" rx="38" ry="30" fill="#FCE5CD"/>
          <!-- Nose -->
          <ellipse cx="130" cy="142" rx="13" ry="9" fill="#4E342E"/>
          <ellipse cx="126" cy="139" rx="4" ry="2.2" fill="#FFFFFF" opacity="0.6"/>
          <!-- Cheeks -->
          <ellipse cx="78" cy="144" rx="14" ry="9" fill="#FF85A6" opacity="0.62"/>
          <ellipse cx="182" cy="144" rx="14" ry="9" fill="#FF85A6" opacity="0.62"/>
          ${eyes}
          ${mouth}
        </svg>`;
    },

    /* ========== YUMMY FOODS ========== */
    foods: {
      strawberry: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M60 28 C94 28 100 66 60 104 C20 66 26 28 60 28 Z" fill="#FF5C77" stroke="#FFF" stroke-width="5"/>
          <path d="M36 32 L50 42 L60 28 L70 42 L84 32 L72 20 L60 24 L48 20 Z" fill="#66BB6A" stroke="#FFF" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="48" cy="54" r="3.5" fill="#FFE082"/>
          <circle cx="72" cy="54" r="3.5" fill="#FFE082"/>
          <circle cx="60" cy="68" r="3.5" fill="#FFE082"/>
          <circle cx="48" cy="76" r="3.5" fill="#FFE082"/>
          <circle cx="72" cy="76" r="3.5" fill="#FFE082"/>
          <circle cx="60" cy="88" r="3.5" fill="#FFE082"/>
        </svg>`,
      apple: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M60 32 C60 18 70 12 78 14" fill="none" stroke="#8D5524" stroke-width="6" stroke-linecap="round"/>
          <ellipse cx="76" cy="24" rx="14" ry="8" transform="rotate(-24 76 24)" fill="#7CE89B" stroke="#FFF" stroke-width="3"/>
          <path d="M60 36 C86 24 104 48 98 76 C92 98 74 104 60 98 C46 104 28 98 22 76 C16 48 34 24 60 36 Z" fill="#FF595E" stroke="#FFF" stroke-width="5"/>
          <ellipse cx="42" cy="56" rx="8" ry="14" transform="rotate(-18 42 56)" fill="#FFFFFF" opacity="0.45"/>
        </svg>`,
      banana: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M26 84 C44 100 84 92 96 42 C99 30 92 22 86 26 C80 56 54 74 28 74 C20 74 20 80 26 84 Z" fill="#FFE066" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
          <path d="M88 22 L95 18" stroke="#8D5524" stroke-width="7" stroke-linecap="round"/>
          <path d="M40 82 Q66 78 84 52" fill="none" stroke="#FFF4B8" stroke-width="5" stroke-linecap="round"/>
        </svg>`,
      watermelon: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 48 A48 48 0 0 0 104 48 Z" fill="#52C46B" stroke="#FFFFFF" stroke-width="5"/>
          <path d="M24 48 A40 40 0 0 0 96 48 Z" fill="#FFFDF5"/>
          <path d="M28 48 A36 36 0 0 0 92 48 Z" fill="#FF6B81"/>
          <circle cx="48" cy="60" r="3.5" fill="#4E342E"/>
          <circle cx="60" cy="68" r="3.5" fill="#4E342E"/>
          <circle cx="72" cy="60" r="3.5" fill="#4E342E"/>
        </svg>`,
      cupcake: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 64 L40 102 H80 L88 64 Z" fill="#FFCC80" stroke="#FFF" stroke-width="4" stroke-linejoin="round"/>
          <path d="M44 64 L48 100 M60 64 V100 M76 64 L72 100" stroke="#F5A65B" stroke-width="3"/>
          <path d="M26 64 C24 44 42 36 60 36 C78 36 96 44 94 64 C84 72 36 72 26 64 Z" fill="#FF9EBB" stroke="#FFF" stroke-width="4"/>
          <circle cx="60" cy="28" r="11" fill="#FF5252" stroke="#FFF" stroke-width="3"/>
          <circle cx="44" cy="52" r="3" fill="#FFE066"/>
          <circle cx="60" cy="48" r="3" fill="#7AE8FF"/>
          <circle cx="76" cy="54" r="3" fill="#FFFFFF"/>
        </svg>`,
      cookie: () => `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="40" fill="#E6A96B" stroke="#FFFFFF" stroke-width="5"/>
          <circle cx="44" cy="46" r="6" fill="#6D4C41"/>
          <circle cx="74" cy="44" r="5" fill="#6D4C41"/>
          <circle cx="60" cy="62" r="6.5" fill="#6D4C41"/>
          <circle cx="42" cy="72" r="5" fill="#6D4C41"/>
          <circle cx="78" cy="72" r="6" fill="#6D4C41"/>
        </svg>`
    },

    /* ========== BEDTIME MODE ART ========== */
    moon: () => `
      <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        <path d="M98 20 C52 24 22 66 32 108 C42 146 88 158 124 134 C94 134 72 108 74 78 C76 52 86 34 98 20 Z" fill="#FFE88A" stroke="#FFF6C9" stroke-width="5" stroke-linejoin="round"/>
        <path d="M52 86 Q60 94 68 86" fill="none" stroke="#8C6D2E" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="48" cy="96" rx="7" ry="4" fill="#FF9EBB" opacity="0.55"/>
        <path d="M58 104 Q66 110 74 104" fill="none" stroke="#8C6D2E" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="116" cy="54" r="6" fill="#FFF6C9"/>
        <circle cx="132" cy="82" r="4" fill="#FFF6C9"/>
      </svg>`,

    sleepingFriends: () => `
      <svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
        <!-- Cozy pillow & blanket -->
        <rect x="26" y="72" width="268" height="62" rx="30" fill="#7D8CE0" stroke="#A7B5FF" stroke-width="5"/>
        <!-- Sleeping bear -->
        <circle cx="84" cy="54" r="14" fill="#C68B59"/>
        <circle cx="134" cy="54" r="14" fill="#C68B59"/>
        <circle cx="109" cy="72" r="32" fill="#C68B59"/>
        <ellipse cx="109" cy="82" rx="14" ry="10" fill="#FCE5CD"/>
        <path d="M92 68 Q98 74 104 68" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M114 68 Q120 74 126 68" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Sleeping cat -->
        <polygon points="184,56 188,34 206,48" fill="#FFB76B"/>
        <polygon points="240,56 236,34 218,48" fill="#FFB76B"/>
        <circle cx="212" cy="74" r="28" fill="#FFB76B"/>
        <path d="M196 72 Q202 78 208 72" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M216 72 Q222 78 228 72" fill="none" stroke="#4E342E" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Blanket rim with stars -->
        <path d="M26 92 Q160 76 294 92 V116 C294 128 282 134 270 134 H50 C38 134 26 128 26 116 Z" fill="#95A4F5" stroke="#C5CEFF" stroke-width="4"/>
        <text x="148" y="34" font-size="22" font-weight="900" fill="#FFE88A">Z</text>
        <text x="166" y="22" font-size="16" font-weight="900" fill="#FFE88A" opacity="0.8">z</text>
        <text x="248" y="38" font-size="20" font-weight="900" fill="#FFE88A">Z</text>
      </svg>`
  };

  window.KidsArt = Art;
})();
