import React from 'react';
import { Star, TrendingUp, Shield, Layout, Type, Award, Rocket, Compass, Users, BarChart } from 'lucide-react';
import { TEXTS } from '../utils/constants';

export const CoverSection = ({ brand, logoUrl }) => (
  <div className="brandbook-cover" style={{ background: `linear-gradient(135deg, ${brand.colors[0]?.hex || '#6366F1'}, ${brand.colors[1]?.hex || '#A855F7'})` }}>
    <div className="cover-glow"></div>
    <div className="cover-content">
      {logoUrl && <img src={logoUrl} alt="Logo" className="cover-logo" />}
      <h1 style={{ fontFamily: brand.typography.heading }}>{brand.name}</h1>
      <p style={{ fontFamily: brand.typography.body }}>{brand.slogan}</p>
      <div className="cover-badge"><Star size={12} /><span>Brand Identity</span></div>
    </div>
  </div>
);

export const AboutSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2 style={{ fontFamily: brand.typography.heading }}>{t.about}</h2><div className="section-divider"></div></div>
    <p style={{ fontFamily: brand.typography.body }}>{brand.description}</p>
    <div className="info-grid">
      <div className="info-card"><TrendingUp size={18} /><strong>{t.targetAudience}</strong><p>{brand.targetAudience}</p></div>
      <div className="info-card"><Shield size={18} /><strong>{t.brandValues}</strong><div className="values-list">{brand.brandValues?.map((v, i) => <span key={i} className="value-tag">{v}</span>)}</div></div>
    </div>
  </div>
);

export const MissionVisionSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="mission-vision-grid">
      <div className="mission-card"><Rocket size={24} /><h3>{t.mission}</h3><p>{brand.mission || 'Наша миссия — создавать инновационные решения'}</p></div>
      <div className="vision-card"><Compass size={24} /><h3>{t.vision}</h3><p>{brand.vision || 'Стать лидером в создании цифровых экосистем'}</p></div>
    </div>
  </div>
);

export const ValuesSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.brandValues}</h2><div className="section-divider"></div></div>
    <div className="values-grid">{brand.brandValues?.map((v, i) => <div key={i} className="value-card"><div className="value-icon"><Award size={24} /></div><span>{v}</span></div>)}</div>
  </div>
);

export const ColorsSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.colorSystem}</h2><div className="section-divider"></div></div>
    <div className="colors-showcase">{brand.colors?.map(c => (<div key={c.id} className="color-card-showcase"><div className="color-swatch-large" style={{ backgroundColor: c.hex }} /><div><strong>{c.name}</strong><span>{c.hex.toUpperCase()}</span></div></div>))}</div>
  </div>
);

export const TypographySection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.typographySystem}</h2><div className="section-divider"></div></div>
    <div className="typography-showcase">
      <div className="typo-card"><Layout size={20} /><h3 style={{ fontFamily: brand.typography.heading }}>Заголовки</h3><p className="typo-meta">{brand.typography.heading}</p></div>
      <div className="typo-card"><Type size={20} /><p style={{ fontFamily: brand.typography.body }}>Пример текста для демонстрации шрифта</p><p className="typo-meta">{brand.typography.body}</p></div>
    </div>
  </div>
);

export const LogoSection = ({ logoUrl, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.logoSection}</h2><div className="section-divider"></div></div>
    <div className="logo-showcase"><img src={logoUrl} alt="Logo" /></div>
  </div>
);

export const AchievementsSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.achievements}</h2><div className="section-divider"></div></div>
    <div className="stats-grid">{brand.achievements?.map((a, i) => (<div key={i} className="stat-card"><div className="stat-value">{a.value}</div><div className="stat-label">{a.label}</div></div>))}</div>
  </div>
);

export const StatsSection = ({ brand }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>Статистика</h2><div className="section-divider"></div></div>
    <div className="stats-container">
      <div className="stat-circle"><span>{brand.stats?.satisfaction || 0}%</span><label>Удовлетворённость</label></div>
      <div className="stat-number"><span>+{brand.stats?.growth || 0}%</span><label>Рост</label></div>
      <div className="stat-number"><span>{brand.stats?.retention || 0}%</span><label>Удержание</label></div>
    </div>
  </div>
);

export const TeamSection = ({ brand, t }) => (
  <div className="brandbook-section">
    <div className="section-header"><h2>{t.team}</h2><div className="section-divider"></div></div>
    <div className="team-grid">{brand.team?.map((m, i) => (<div key={i} className="team-card"><div className="team-avatar"><Users size={32} /></div><h4>{m.name}</h4><p>{m.role}</p></div>))}</div>
  </div>
);

export const FooterSection = ({ t }) => (
  <div className="brandbook-footer"><p>{t.footer} BrandForge Pro</p><p className="footer-date">© 2024</p></div>
);