// ========== ШАБЛОНЫ МАКЕТОВ ==========
export const LAYOUTS = {
  minimal: {
    id: 'minimal',
    name: 'Минималистичный',
    icon: 'Layout',
    description: 'Чистый и лаконичный дизайн',
    class: 'layout-minimal',
    order: ['cover', 'about', 'colors', 'typography', 'logo', 'footer']
  },
  creative: {
    id: 'creative',
    name: 'Креативный',
    icon: 'Zap',
    description: 'Яркий и динамичный стиль',
    class: 'layout-creative',
    order: ['cover', 'mission', 'values', 'colors', 'typography', 'achievements', 'logo', 'footer']
  },
  corporate: {
    id: 'corporate',
    name: 'Корпоративный',
    icon: 'Shield',
    description: 'Строгий и профессиональный',
    class: 'layout-corporate',
    order: ['cover', 'about', 'mission', 'vision', 'colors', 'typography', 'team', 'logo', 'footer']
  },
  premium: {
    id: 'premium',
    name: 'Премиальный',
    icon: 'Crown',
    description: 'Роскошный и элегантный',
    class: 'layout-premium',
    order: ['cover', 'about', 'achievements', 'colors', 'typography', 'values', 'logo', 'footer']
  },
  infographics: {
    id: 'infographics',
    name: 'Инфографика',
    icon: 'BarChart',
    description: 'Визуальное представление данных',
    class: 'layout-infographics',
    order: ['cover', 'stats', 'colors', 'typography', 'achievements', 'values', 'logo', 'footer']
  }
};

// ========== ТЕКСТЫ ==========
export const TEXTS = {
  appName: 'BrandForge',
  brand: 'Бренд',
  colors: 'Цвета',
  typography: 'Шрифты',
  logo: 'Логотип',
  preview: 'Превью',
  share: 'Поделиться',
  copied: 'Скопировано!',
  saved: 'Сохранено!',
  newProject: 'Новый проект',
  duplicate: 'Дублировать',
  delete: 'Удалить',
  restore: 'Восстановить',
  templates: 'Шаблоны',
  myProjects: 'Мои проекты',
  trash: 'Корзина',
  readOnly: 'Только просмотр',
  brandName: 'Название бренда',
  taglineLabel: 'Слоган',
  description: 'Описание / Миссия',
  targetAudience: 'Целевая аудитория',
  brandValues: 'Ценности бренда',
  addColor: 'Добавить цвет',
  aiGenerate: 'AI палитра',
  headingFont: 'Шрифт заголовков',
  bodyFont: 'Шрифт текста',
  uploadLogo: 'Загрузить логотип',
  removeLogo: 'Удалить логотип',
  about: 'О бренде',
  colorSystem: 'Цветовая система',
  typographySystem: 'Типографика',
  logoSection: 'Логотип',
  footer: 'Создано с любовью',
  focusMode: 'Фокус режим',
  gridView: 'Сетка',
  listView: 'Список',
  darkTheme: 'Тёмная тема',
  lightTheme: 'Светлая тема',
  theme: 'Тема',
  customFonts: 'Шрифты',
  addFont: 'Добавить шрифт',
  fontName: 'Название',
  fontUrl: 'URL шрифта',
  loadingFont: 'Загрузка...',
  fontAdded: 'Шрифт добавлен',
  fontError: 'Ошибка загрузки',
  searchFonts: 'Поиск',
  popularFonts: 'Популярные',
  generating: 'Генерация...',
  edit: 'Редактировать',
  exportPng: 'PNG',
  exportPdf: 'PDF',
  wcagAA: 'AA',
  wcagAAA: 'AAA',
  contrastFail: 'Низкий контраст',
  layout: 'Макет',
  mission: 'Миссия',
  vision: 'Видение',
  achievements: 'Достижения',
  team: 'Команда',
  confirmDelete: 'Удалить навсегда?',
  projectDeleted: 'Проект удален',
  projectRestored: 'Проект восстановлен',
  projectDuplicated: 'Проект скопирован',
  maxProjects: 'Достигнут лимит проектов (10)'
};

// ========== ПОПУЛЯРНЫЕ ШРИФТЫ ==========
export const POPULAR_FONTS = [
  { name: 'Inter', url: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap' },
  { name: 'Poppins', url: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap' },
  { name: 'Space Grotesk', url: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap' },
  { name: 'Playfair Display', url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&display=swap' },
  { name: 'Montserrat', url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap' }
];

export const DEFAULT_FONTS = ['Inter', 'Poppins', 'Space Grotesk', 'Playfair Display', 'Montserrat'];

// ========== БАЗОВЫЙ ПРОЕКТ ==========
export const createEmptyProject = () => ({
  id: Date.now().toString(),
  name: 'NEBULA',
  slogan: 'Where Ideas Take Flight',
  description: 'Мы создаём цифровые продукты, которые вдохновляют и трансформируют бизнес.',
  mission: 'Создавать инновационные решения, которые меняют мир к лучшему',
  vision: 'Стать лидером в создании цифровых экосистем будущего',
  colors: [
    { id: 1, name: 'Primary', hex: '#6366F1' },
    { id: 2, name: 'Secondary', hex: '#A855F7' },
    { id: 3, name: 'Accent', hex: '#06B6D4' }
  ],
  typography: {
    heading: 'Space Grotesk',
    body: 'Inter',
    headingSize: '48px',
    bodySize: '16px'
  },
  logoUrl: null,
  brandValues: ['Инновации', 'Качество', 'Доверие'],
  targetAudience: 'Креативные профессионалы',
  achievements: [
    { value: '500+', label: 'Проектов' },
    { value: '50+', label: 'Клиентов' },
    { value: '10+', label: 'Лет опыта' }
  ],
  team: [
    { name: 'Анна Иванова', role: 'CEO & Founder' },
    { name: 'Дмитрий Петров', role: 'Creative Director' }
  ],
  stats: { satisfaction: 98, growth: 156, retention: 94 },
  layout: 'minimal',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export const MAX_PROJECTS = 10;