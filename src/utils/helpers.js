// ========== ЦВЕТА ==========
export const getLuminance = (hex) => {
  const rgb = parseInt(hex.slice(1), 16);
  const r = ((rgb >> 16) & 0xff) / 255;
  const g = ((rgb >> 8) & 0xff) / 255;
  const b = (rgb & 0xff) / 255;
  const rs = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  const gs = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
  const bs = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

export const checkContrast = (hex1, hex2) => {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return { ratio: ratio.toFixed(2), passesAA: ratio >= 4.5, passesAAA: ratio >= 7 };
};

export const generateRandomColor = () => `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;

export const generateVibrantPalette = () => {
  const palettes = [
    ['#6366F1', '#A855F7', '#06B6D4'],
    ['#10B981', '#3B82F6', '#F59E0B'],
    ['#EF4444', '#F97316', '#EAB308'],
    ['#EC4899', '#8B5CF6', '#14B8A6']
  ];
  return palettes[Math.floor(Math.random() * palettes.length)];
};

// ========== ШРИФТЫ ==========
export const loadFont = (fontName, fontUrl) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`link[href="${fontUrl}"]`)) {
      resolve();
      return;
    }
    const link = document.createElement('link');
    link.href = fontUrl;
    link.rel = 'stylesheet';
    link.onload = () => resolve();
    link.onerror = () => reject();
    document.head.appendChild(link);
  });
};