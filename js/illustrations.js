// Inline SVG illustrations for all product types
// Each function returns SVG markup with the colorway hex applied

const ILLUSTRATIONS = {
  tee: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="T-shirt illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 60 60 L 70 50 L 130 50 L 140 60 L 140 70 L 130 70 L 130 150 L 70 150 L 70 70 L 60 70 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <ellipse cx="100" cy="55" rx="15" ry="8" fill="none" stroke="#1C1B19" stroke-width="1.5"/>
    </svg>
  `,
  
  hoodie: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hoodie illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 60 70 L 65 60 L 75 55 L 85 55 L 90 60 L 95 65 L 105 65 L 110 60 L 115 55 L 125 55 L 135 60 L 140 70 L 140 80 L 135 80 L 135 150 L 65 150 L 65 80 L 60 80 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 85 55 Q 100 45 115 55" fill="none" stroke="#1C1B19" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="95" y="100" width="10" height="25" fill="none" stroke="#1C1B19" stroke-width="1.5" rx="2"/>
    </svg>
  `,
  
  chinos: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chinos illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 70 50 L 130 50 L 130 70 L 125 70 L 125 160 L 110 160 L 110 90 L 90 90 L 90 160 L 75 160 L 75 70 L 70 70 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="70" y="50" width="60" height="8" fill="none" stroke="#1C1B19" stroke-width="1.5"/>
      <line x1="85" y1="90" x2="85" y2="160" stroke="#1C1B19" stroke-width="1"/>
      <line x1="115" y1="90" x2="115" y2="160" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `,
  
  shirt: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shirt illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 65 65 L 70 55 L 80 50 L 90 50 L 95 55 L 105 55 L 110 50 L 120 50 L 130 55 L 135 65 L 135 75 L 130 75 L 130 155 L 70 155 L 70 75 L 65 75 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 90 50 L 95 65 L 100 50 L 105 65 L 110 50" fill="none" stroke="#1C1B19" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="100" cy="80" r="2" fill="#1C1B19"/>
      <circle cx="100" cy="95" r="2" fill="#1C1B19"/>
      <circle cx="100" cy="110" r="2" fill="#1C1B19"/>
    </svg>
  `,
  
  beanie: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beanie illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <ellipse cx="100" cy="130" rx="35" ry="20" fill="${hex}" stroke="#1C1B19" stroke-width="1.5"/>
      <path d="M 70 130 Q 70 80 100 75 Q 130 80 130 130" fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <ellipse cx="100" cy="75" rx="8" ry="4" fill="${hex}" stroke="#1C1B19" stroke-width="1.5"/>
    </svg>
  `,
  
  sneakers: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sneakers illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 50 130 L 55 120 L 70 115 L 85 115 L 95 120 L 100 125 L 110 130 L 140 130 L 145 135 L 145 145 L 140 150 L 55 150 L 50 145 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 70 115 L 75 105 L 80 100 L 85 105 L 85 115" fill="none" stroke="#1C1B19" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="100" y1="130" x2="100" y2="145" stroke="#1C1B19" stroke-width="1"/>
      <line x1="115" y1="130" x2="115" y2="145" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `,
  
  jacket: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jacket illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 60 70 L 65 60 L 75 55 L 85 55 L 90 60 L 95 65 L 105 65 L 110 60 L 115 55 L 125 55 L 135 60 L 140 70 L 140 155 L 60 155 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="100" y1="65" x2="100" y2="155" stroke="#1C1B19" stroke-width="2"/>
      <circle cx="100" cy="90" r="2.5" fill="#1C1B19"/>
      <circle cx="100" cy="110" r="2.5" fill="#1C1B19"/>
      <circle cx="100" cy="130" r="2.5" fill="#1C1B19"/>
      <rect x="75" y="100" width="15" height="20" fill="none" stroke="#1C1B19" stroke-width="1.5" rx="2"/>
      <rect x="110" y="100" width="15" height="20" fill="none" stroke="#1C1B19" stroke-width="1.5" rx="2"/>
    </svg>
  `,
  
  socks: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Socks illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 75 60 L 75 140 L 80 150 L 95 155 L 110 150 L 115 140 L 115 120 L 110 115 L 105 115 L 100 120 L 100 140 L 95 145 L 85 145 L 80 140 L 80 60 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="75" y1="75" x2="80" y2="75" stroke="#1C1B19" stroke-width="1"/>
      <line x1="75" y1="85" x2="80" y2="85" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `,
  
  coat: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coat illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 55 75 L 60 65 L 70 60 L 80 60 L 85 65 L 90 70 L 110 70 L 115 65 L 120 60 L 130 60 L 140 65 L 145 75 L 145 165 L 55 165 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="100" y1="70" x2="100" y2="165" stroke="#1C1B19" stroke-width="2"/>
      <circle cx="100" cy="95" r="3" fill="#1C1B19"/>
      <circle cx="100" cy="120" r="3" fill="#1C1B19"/>
      <circle cx="100" cy="145" r="3" fill="#1C1B19"/>
      <rect x="70" y="110" width="18" height="25" fill="none" stroke="#1C1B19" stroke-width="1.5" rx="2"/>
      <rect x="112" y="110" width="18" height="25" fill="none" stroke="#1C1B19" stroke-width="1.5" rx="2"/>
    </svg>
  `,
  
  cardigan: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cardigan illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 60 70 L 65 60 L 75 55 L 85 55 L 90 60 L 95 65 L 105 65 L 110 60 L 115 55 L 125 55 L 135 60 L 140 70 L 140 155 L 60 155 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="100" y1="65" x2="100" y2="155" stroke="#1C1B19" stroke-width="1.5"/>
      <circle cx="100" cy="85" r="2" fill="#1C1B19"/>
      <circle cx="100" cy="105" r="2" fill="#1C1B19"/>
      <circle cx="100" cy="125" r="2" fill="#1C1B19"/>
      <path d="M 85 55 Q 100 48 115 55" fill="none" stroke="#1C1B19" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,
  
  trousers: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trousers illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 70 50 L 130 50 L 130 75 L 125 75 L 125 165 L 110 165 L 110 95 L 90 95 L 90 165 L 75 165 L 75 75 L 70 75 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="70" y="50" width="60" height="10" fill="none" stroke="#1C1B19" stroke-width="1.5"/>
      <line x1="85" y1="95" x2="85" y2="165" stroke="#1C1B19" stroke-width="1"/>
      <line x1="115" y1="95" x2="115" y2="165" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `,
  
  skirt: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skirt illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 75 60 L 125 60 L 130 70 L 135 160 L 65 160 L 70 70 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="75" y="60" width="50" height="8" fill="none" stroke="#1C1B19" stroke-width="1.5"/>
      <line x1="85" y1="68" x2="82" y2="160" stroke="#1C1B19" stroke-width="1"/>
      <line x1="100" y1="68" x2="100" y2="160" stroke="#1C1B19" stroke-width="1"/>
      <line x1="115" y1="68" x2="118" y2="160" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `,
  
  tank: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tank top illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <path d="M 75 60 L 80 55 L 90 52 L 100 52 L 110 55 L 115 60 L 120 70 L 125 155 L 75 155 L 80 70 Z" 
            fill="${hex}" stroke="#1C1B19" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 90 52 Q 100 48 110 52" fill="none" stroke="#1C1B19" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,
  
  belt: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Belt illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <rect x="40" y="90" width="120" height="20" rx="3" fill="${hex}" stroke="#1C1B19" stroke-width="1.5"/>
      <rect x="150" y="85" width="25" height="30" rx="2" fill="none" stroke="#1C1B19" stroke-width="2"/>
      <circle cx="162" cy="100" r="3" fill="#1C1B19"/>
      <line x1="70" y1="100" x2="75" y2="100" stroke="#1C1B19" stroke-width="1.5"/>
      <line x1="85" y1="100" x2="90" y2="100" stroke="#1C1B19" stroke-width="1.5"/>
      <line x1="100" y1="100" x2="105" y2="100" stroke="#1C1B19" stroke-width="1.5"/>
    </svg>
  `,
  
  tote: (hex) => `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tote bag illustration">
      <rect width="200" height="200" fill="#F6F4EF"/>
      <rect x="60" y="80" width="80" height="90" rx="3" fill="${hex}" stroke="#1C1B19" stroke-width="1.5"/>
      <path d="M 75 80 Q 75 60 85 55 Q 100 50 115 55 Q 125 60 125 80" fill="none" stroke="#1C1B19" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="110" x2="120" y2="110" stroke="#1C1B19" stroke-width="1"/>
    </svg>
  `
};

// Get SVG markup for a product type and color
function garmentSVG(type, hex) {
  const illustration = ILLUSTRATIONS[type];
  if (!illustration) {
    // Fallback to a generic rectangle if type not found
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Product illustration">
        <rect width="200" height="200" fill="#F6F4EF"/>
        <rect x="50" y="50" width="100" height="100" fill="${hex}" stroke="#1C1B19" stroke-width="1.5"/>
      </svg>
    `;
  }
  return illustration(hex);
}