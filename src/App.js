import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { 
  Sparkles, Share2, Copy, Check, Download, Trash2, 
  FolderOpen, Star, Plus, Sun, Moon, Globe, Type,
  Lock, Maximize2, Minimize2, Grid, List, Eye, X,
  Palette, Info, Image, Move, AlertCircle, CheckCircle,
  TrendingUp, Shield, Layout, Heart, Upload, Undo2,
  Copy as CopyIcon, Zap, Compass, Crown,
  BarChart, Users, Target, Award, Gem, Rocket,
  Layers  // ← ТОЛЬКО ОДИН РАЗ!
} from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useProjects } from './hooks/useProjects';
import { useLocalStorage } from './hooks/useLocalStorage';
import { 
  TEXTS, LAYOUTS, POPULAR_FONTS, DEFAULT_FONTS, MAX_PROJECTS
} from './utils/constants';
import { checkContrast, generateRandomColor, generateVibrantPalette, loadFont } from './utils/helpers';
import { exportToPNG, exportToPDF, encodeProjectToURL, decodeProjectFromURL } from './utils/exportUtils';
import { Toast } from './components/Toast';
import { ColorPickerModal } from './components/ColorPicker';
import { Header } from './components/Header';
import {
  CoverSection, AboutSection, MissionVisionSection, ValuesSection,
  ColorsSection, TypographySection, LogoSection, AchievementsSection,
  StatsSection, TeamSection, FooterSection
} from './components/BrandbookSections';

import './styles/App.css';

const SECTION_COMPONENTS = {
  cover: CoverSection,
  about: AboutSection,
  mission: MissionVisionSection,
  vision: MissionVisionSection,
  values: ValuesSection,
  colors: ColorsSection,
  typography: TypographySection,
  logo: LogoSection,
  achievements: AchievementsSection,
  stats: StatsSection,
  team: TeamSection,
  footer: FooterSection
};

function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const { projects, trash, currentProject, setCurrentProject, saveProject, createProject, deleteProject, restoreProject, duplicateProject } = useProjects();
  const [customFonts, setCustomFonts] = useLocalStorage('custom_fonts', []);
  
  const [activeTab, setActiveTab] = useState('info');
  const [showPreview, setShowPreview] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [showProjectsPanel, setShowProjectsPanel] = useState(false);
  const [showTemplatesPanel, setShowTemplatesPanel] = useState(false);
  const [showTrashPanel, setShowTrashPanel] = useState(false);
  const [showFontManager, setShowFontManager] = useState(false);
  const [showLayoutSelector, setShowLayoutSelector] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [isGeneratingPalette, setIsGeneratingPalette] = useState(false);
  const [newFontName, setNewFontName] = useState('');
  const [newFontUrl, setNewFontUrl] = useState('');
  const [isLoadingFont, setIsLoadingFont] = useState(false);
  const [fontSearch, setFontSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [newBrandValue, setNewBrandValue] = useState('');
  
  const brandbookRef = useRef(null);
  
  const isReadOnly = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('viewonly') === 'true';
  }, []);
  
  // Автосохранение
  useEffect(() => {
    if (!isReadOnly && currentProject) {
      const timer = setTimeout(() => saveProject(currentProject), 1500);
      return () => clearTimeout(timer);
    }
  }, [currentProject, isReadOnly, saveProject]);
  
  // Загрузка шрифтов
  useEffect(() => {
    customFonts.forEach(font => loadFont(font.name, font.url).catch(console.error));
    POPULAR_FONTS.forEach(font => loadFont(font.name, font.url).catch(console.error));
  }, [customFonts]);
  
  // Загрузка из URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = params.get('share');
    if (shared) {
      const decoded = decodeProjectFromURL(shared);
      if (decoded) {
        setCurrentProject(decoded);
        if (params.get('viewonly') === 'true') {
          showToast(TEXTS.readOnly, 'info');
        }
      }
    }
  }, [setCurrentProject]);
  
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  const allFonts = useMemo(() => [...DEFAULT_FONTS, ...customFonts.map(f => f.name)], [customFonts]);
  
  const getShareUrl = useCallback(() => {
    if (!currentProject) return '';
    const encoded = encodeProjectToURL(currentProject);
    return `${window.location.origin}${window.location.pathname}?share=${encoded}&viewonly=true`;
  }, [currentProject]);
  
  const copyShareLink = async () => {
    const url = getShareUrl();
    await navigator.clipboard.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
    showToast(TEXTS.copied);
  };
  
  const handleCreateProject = () => {
    const newProject = createProject();
    if (newProject) {
      showToast(TEXTS.saved);
    } else {
      showToast(TEXTS.maxProjects, 'error');
    }
  };
  
  const handleDeleteProject = (id) => {
    deleteProject(id);
    showToast(TEXTS.projectDeleted);
  };
  
  const handleRestoreProject = (project) => {
    restoreProject(project);
    showToast(TEXTS.projectRestored);
  };
  
  const handleDuplicateProject = (project) => {
    const duplicated = duplicateProject(project);
    if (duplicated) {
      showToast(TEXTS.projectDuplicated);
    } else {
      showToast(TEXTS.maxProjects, 'error');
    }
  };
  
  const generateAIPalette = () => {
    setIsGeneratingPalette(true);
    setTimeout(() => {
      const palette = generateVibrantPalette();
      const newColors = palette.map((hex, i) => ({
        id: Date.now() + i,
        name: i === 0 ? 'Primary' : i === 1 ? 'Secondary' : 'Accent',
        hex
      }));
      setCurrentProject({ ...currentProject, colors: newColors });
      setIsGeneratingPalette(false);
    }, 800);
  };
  
  const addColor = () => {
    if (isReadOnly || !currentProject) return;
    setCurrentProject({
      ...currentProject,
      colors: [...(currentProject.colors || []), { id: Date.now(), name: `Color ${(currentProject.colors?.length || 0) + 1}`, hex: generateRandomColor() }]
    });
  };
  
  const removeColor = (id) => {
    if (isReadOnly || !currentProject || (currentProject.colors?.length || 0) <= 2) return;
    setCurrentProject({
      ...currentProject,
      colors: currentProject.colors.filter(c => c.id !== id)
    });
  };
  
  const updateColor = (id, hex, name) => {
    if (isReadOnly || !currentProject) return;
    setCurrentProject({
      ...currentProject,
      colors: currentProject.colors.map(c => c.id === id ? { ...c, hex, name } : c)
    });
  };
  
  const handleLogoUpload = (e) => {
    if (isReadOnly) return;
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => setCurrentProject({ ...currentProject, logoUrl: event.target.result });
      reader.readAsDataURL(file);
    }
  };
  
  const addCustomFont = async () => {
    if (!newFontName.trim() || !newFontUrl.trim()) return;
    setIsLoadingFont(true);
    try {
      await loadFont(newFontName, newFontUrl);
      setCustomFonts([...customFonts, { id: Date.now(), name: newFontName, url: newFontUrl }]);
      setNewFontName('');
      setNewFontUrl('');
      showToast(TEXTS.fontAdded);
    } catch {
      showToast(TEXTS.fontError, 'error');
    } finally {
      setIsLoadingFont(false);
    }
  };
  
  const removeCustomFont = (id) => setCustomFonts(customFonts.filter(f => f.id !== id));
  
  const handleExportPNG = () => exportToPNG(brandbookRef.current, currentProject?.name || 'brandbook', theme);
  const handleExportPDF = () => exportToPDF(brandbookRef.current, currentProject?.name || 'brandbook', theme);
  
  const addBrandValue = () => {
    if (newBrandValue.trim() && !currentProject?.brandValues?.includes(newBrandValue.trim())) {
      setCurrentProject({
        ...currentProject,
        brandValues: [...(currentProject?.brandValues || []), newBrandValue.trim()]
      });
      setNewBrandValue('');
    }
  };
  
  const removeBrandValue = (value) => {
    setCurrentProject({
      ...currentProject,
      brandValues: currentProject?.brandValues?.filter(v => v !== value) || []
    });
  };
  
  const updateBrandValue = (index, newValue) => {
    const updated = [...(currentProject?.brandValues || [])];
    updated[index] = newValue;
    setCurrentProject({ ...currentProject, brandValues: updated });
  };
  
  const changeLayout = (layoutId) => {
    setCurrentProject({ ...currentProject, layout: layoutId });
    setShowLayoutSelector(false);
    showToast(`Макет: ${LAYOUTS[layoutId]?.name}`);
  };
  
  const filteredPopularFonts = POPULAR_FONTS.filter(f => f.name.toLowerCase().includes(fontSearch.toLowerCase()));
  const currentLayout = LAYOUTS[currentProject?.layout] || LAYOUTS.minimal;
  
  const renderBrandbook = () => {
    if (!currentProject) return null;
    
    const sections = [];
    for (const sectionName of currentLayout.order) {
      const SectionComponent = SECTION_COMPONENTS[sectionName];
      if (SectionComponent) {
        sections.push(
          <SectionComponent 
            key={sectionName}
            brand={currentProject}
            logoUrl={currentProject.logoUrl}
            t={TEXTS}
          />
        );
      }
    }
    return sections;
  };
  
  return (
    <div className={`app theme-${theme} ${focusMode ? 'focus-mode' : ''}`}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {isReadOnly && <div className="readonly-banner"><Lock size={16} /><span>{TEXTS.readOnly}</span></div>}
      
      <div className="dynamic-bg"><div className="noise"></div><div className="gradient-grid"></div></div>
      
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        language="ru"
        toggleLanguage={() => {}}
        onOpenLayouts={() => setShowLayoutSelector(true)}
        onOpenFonts={() => setShowFontManager(true)}
        onOpenProjects={() => setShowProjectsPanel(true)}
        onCreateProject={handleCreateProject}
        onShare={copyShareLink}
        shareCopied={shareCopied}
        onExportPNG={handleExportPNG}
        onExportPDF={handleExportPDF}
        onOpenTrash={() => setShowTrashPanel(true)}
        isReadOnly={isReadOnly}
      />
      
      <div className="main-container">
        {!showPreview && !isReadOnly && currentProject && (
          <aside className="sidebar">
            <div className="sidebar-header">
              <div className="tabs">
                {[
                  { id: 'info', icon: Info, label: TEXTS.brand },
                  { id: 'colors', icon: Palette, label: TEXTS.colors },
                  { id: 'typography', icon: Type, label: TEXTS.typography },
                  { id: 'logo', icon: Image, label: TEXTS.logo }
                ].map(tab => (
                  <button key={tab.id} className={`tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                    <tab.icon size={16} /><span>{tab.label}</span>
                  </button>
                ))}
              </div>
              <button onClick={() => setShowPreview(true)} className="preview-toggle">
                <Eye size={16} /><span>{TEXTS.preview}</span>
              </button>
            </div>
            
            <div className="editor">
              {activeTab === 'info' && (
                <div className="editor-section">
                  <div className="section-title"><Info size={16} /><h3>{TEXTS.brand}</h3></div>
                  <div className="input-field"><label>{TEXTS.brandName}</label><input value={currentProject.name} onChange={(e) => setCurrentProject({ ...currentProject, name: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.taglineLabel}</label><input value={currentProject.slogan} onChange={(e) => setCurrentProject({ ...currentProject, slogan: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.description}</label><textarea rows={4} value={currentProject.description} onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.targetAudience}</label><input value={currentProject.targetAudience} onChange={(e) => setCurrentProject({ ...currentProject, targetAudience: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.mission}</label><input value={currentProject.mission || ''} onChange={(e) => setCurrentProject({ ...currentProject, mission: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.vision}</label><input value={currentProject.vision || ''} onChange={(e) => setCurrentProject({ ...currentProject, vision: e.target.value })} /></div>
                  <div className="input-field"><label>{TEXTS.brandValues}</label>
                    <div className="values-editor">
                      <div className="values-list-editor">{(currentProject.brandValues || []).map((v, i) => (
                        <div key={i} className="value-chip">
                          <input value={v} onChange={(e) => updateBrandValue(i, e.target.value)} className="value-input" />
                          <button onClick={() => removeBrandValue(v)} className="remove-value"><X size={12} /></button>
                        </div>
                      ))}</div>
                      <div className="add-value">
                        <input type="text" value={newBrandValue} onChange={(e) => setNewBrandValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && addBrandValue()} placeholder="Добавить ценность..." className="value-add-input" />
                        <button onClick={addBrandValue} className="add-value-btn"><Plus size={14} />Добавить</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'colors' && (
                <div className="editor-section">
                  <div className="section-title"><Palette size={16} /><h3>{TEXTS.colors}</h3><button onClick={generateAIPalette} className="ai-generate" disabled={isGeneratingPalette}><Sparkles size={12} />{isGeneratingPalette ? TEXTS.generating : TEXTS.aiGenerate}</button></div>
                  <div className={`colors-grid ${viewMode}`}>{(currentProject.colors || []).map((c, idx) => {
                    const contrast = checkContrast(c.hex, currentProject.colors[0]?.hex || '#000000');
                    return (
                      <div key={c.id} className="color-card" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', idx)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const from = parseInt(e.dataTransfer.getData('text/plain')); if (!isNaN(from)) { const newColors = [...(currentProject.colors || [])]; [newColors[from], newColors[idx]] = [newColors[idx], newColors[from]]; setCurrentProject({ ...currentProject, colors: newColors }); } }}>
                        <div className="drag-handle"><Move size={12} /></div>
                        <div className="color-swatch" style={{ backgroundColor: c.hex }} onClick={() => { setSelectedColorId(c.id); setShowColorPicker(true); }} />
                        <div className="color-info">
                          <input value={c.name} onChange={(e) => updateColor(c.id, c.hex, e.target.value)} className="color-name" />
                          <input value={c.hex.toUpperCase()} onChange={(e) => updateColor(c.id, e.target.value, c.name)} className="color-hex" />
                          <div className={`contrast-badge ${contrast.passesAA ? 'pass' : 'fail'}`}>
                            {contrast.passesAA ? <CheckCircle size={10} /> : <AlertCircle size={10} />}
                            <span>{contrast.passesAAA ? TEXTS.wcagAAA : contrast.passesAA ? TEXTS.wcagAA : TEXTS.contrastFail}</span>
                          </div>
                        </div>
                        <button onClick={() => removeColor(c.id)} className="remove-btn"><Trash2 size={14} /></button>
                      </div>
                    );
                  })}</div>
                  <button onClick={addColor} className="add-btn"><Plus size={16} />{TEXTS.addColor}</button>
                </div>
              )}
              
              {activeTab === 'typography' && (
                <div className="editor-section">
                  <div className="section-title"><Type size={16} /><h3>{TEXTS.typography}</h3></div>
                  <div className="typography-group"><label>{TEXTS.headingFont}</label><select value={currentProject.typography.heading} onChange={(e) => setCurrentProject({ ...currentProject, typography: { ...currentProject.typography, heading: e.target.value } })}>{allFonts.map(f => <option key={f} style={{ fontFamily: f }}>{f}</option>)}</select><div className="font-preview" style={{ fontFamily: currentProject.typography.heading }}><h3>Heading Example</h3><p className="font-meta">{currentProject.typography.heading}</p></div></div>
                  <div className="typography-group"><label>{TEXTS.bodyFont}</label><select value={currentProject.typography.body} onChange={(e) => setCurrentProject({ ...currentProject, typography: { ...currentProject.typography, body: e.target.value } })}>{allFonts.map(f => <option key={f} style={{ fontFamily: f }}>{f}</option>)}</select><div className="font-preview" style={{ fontFamily: currentProject.typography.body }}><p>The quick brown fox jumps over the lazy dog.</p><p className="font-meta">{currentProject.typography.body}</p></div></div>
                </div>
              )}
              
              {activeTab === 'logo' && (
                <div className="editor-section">
                  <div className="section-title"><Image size={16} /><h3>{TEXTS.logo}</h3></div>
                  <div className="logo-upload"><input type="file" accept="image/*" onChange={handleLogoUpload} id="logo-upload" style={{ display: 'none' }} />{!currentProject.logoUrl ? (<button onClick={() => document.getElementById('logo-upload').click()} className="upload-btn"><Upload size={24} /><span>{TEXTS.uploadLogo}</span><small>PNG, SVG, JPG до 5MB</small></button>) : (<div className="logo-preview"><img src={currentProject.logoUrl} alt="Logo" /><button onClick={() => setCurrentProject({ ...currentProject, logoUrl: null })} className="remove-btn"><Trash2 size={14} />{TEXTS.removeLogo}</button></div>)}</div>
                  <div className="tips"><Heart size={14} /><div><strong>Советы по логотипу</strong><p>Используйте SVG для масштабируемости, обеспечьте контрастность на разных фонах</p></div></div>
                </div>
              )}
            </div>
          </aside>
        )}
        
        <div className={`preview-area ${showPreview ? 'full' : ''}`}>
          {!isReadOnly && !showPreview && (
            <div className="preview-header">
              <button onClick={() => setFocusMode(!focusMode)} className={`action-btn small ${focusMode ? 'active' : ''}`}>
                {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}<span>{TEXTS.focusMode}</span>
              </button>
              <button onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')} className="action-btn small">
                {viewMode === 'grid' ? <List size={14} /> : <Grid size={14} />}<span>{viewMode === 'grid' ? TEXTS.listView : TEXTS.gridView}</span>
              </button>
              <button onClick={() => setShowPreview(true)} className="action-btn small"><Eye size={14} /><span>{TEXTS.preview}</span></button>
            </div>
          )}
          {showPreview && !isReadOnly && (
            <div className="preview-header">
              <button onClick={() => setShowPreview(false)} className="action-btn small"><X size={14} /><span>{TEXTS.edit}</span></button>
            </div>
          )}
          <div ref={brandbookRef} className={`brandbook ${currentLayout.class}`}>
            {renderBrandbook()}
          </div>
        </div>
      </div>
      
      {/* Панель выбора макета */}
      {showLayoutSelector && (
        <div className="panel-overlay" onClick={() => setShowLayoutSelector(false)}>
          <div className="panel layout-panel" onClick={e => e.stopPropagation()}>
            <div className="panel-header"><h3><Layers size={16} /> {TEXTS.layout}</h3><button onClick={() => setShowLayoutSelector(false)}><X size={16} /></button></div>
            <div className="layouts-grid">
              {Object.entries(LAYOUTS).map(([id, layout]) => (
                <div key={id} className={`layout-card ${currentProject?.layout === id ? 'active' : ''}`} onClick={() => changeLayout(id)}>
                  <div className="layout-preview"><div className={`layout-icon ${id}`}>{layout.icon === 'Layout' ? <Layout size={24} /> : layout.icon === 'Zap' ? <Zap size={24} /> : layout.icon === 'Shield' ? <Shield size={24} /> : layout.icon === 'Crown' ? <Crown size={24} /> : <BarChart size={24} />}</div></div>
                  <h4>{layout.name}</h4><p>{layout.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Панель проектов */}
      {showProjectsPanel && (
        <div className="panel-overlay" onClick={() => setShowProjectsPanel(false)}>
          <div className="panel" onClick={e => e.stopPropagation()}>
            <div className="panel-header"><h3>{TEXTS.myProjects}</h3><button onClick={() => setShowProjectsPanel(false)}><X size={16} /></button></div>
            <div className="panel-list">
              {projects.map(p => (
                <div key={p.id} className="panel-item" onClick={() => setCurrentProject(p)}>
                  <div><strong>{p.name}</strong><small>{new Date(p.updatedAt).toLocaleDateString()}</small></div>
                  <div className="panel-actions">
                    <button onClick={(e) => { e.stopPropagation(); handleDuplicateProject(p); }}><CopyIcon size={14} /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleDeleteProject(p.id); }}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <p className="empty">Нет проектов</p>}
            </div>
          </div>
        </div>
      )}
      
      {/* Панель корзины */}
      {showTrashPanel && (
        <div className="panel-overlay" onClick={() => setShowTrashPanel(false)}>
          <div className="panel" onClick={e => e.stopPropagation()}>
            <div className="panel-header"><h3>{TEXTS.trash}</h3><button onClick={() => setShowTrashPanel(false)}><X size={16} /></button></div>
            <div className="panel-list">
              {trash.map(p => (
                <div key={p.id} className="panel-item">
                  <div><strong>{p.name}</strong><small>Удален: {new Date(p.deletedAt).toLocaleDateString()}</small></div>
                  <div className="panel-actions">
                    <button onClick={() => handleRestoreProject(p)}><Undo2 size={14} /></button>
                    <button onClick={() => handleDeleteProject(p.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
              {trash.length === 0 && <p className="empty">Корзина пуста</p>}
            </div>
          </div>
        </div>
      )}
      
      {/* Менеджер шрифтов */}
      {showFontManager && (
        <div className="panel-overlay" onClick={() => setShowFontManager(false)}>
          <div className="panel font-panel" onClick={e => e.stopPropagation()}>
            <div className="panel-header"><h3><Type size={16} /> {TEXTS.customFonts}</h3><button onClick={() => setShowFontManager(false)}><X size={16} /></button></div>
            <div className="font-manager">
              <div className="add-font">
                <input type="text" placeholder={TEXTS.fontName} value={newFontName} onChange={(e) => setNewFontName(e.target.value)} />
                <input type="text" placeholder={TEXTS.fontUrl} value={newFontUrl} onChange={(e) => setNewFontUrl(e.target.value)} />
                <button onClick={addCustomFont} disabled={isLoadingFont}>{isLoadingFont ? TEXTS.loadingFont : TEXTS.addFont}</button>
              </div>
              <div className="popular-fonts">
                <h4>{TEXTS.popularFonts}</h4>
                <input type="text" placeholder={TEXTS.searchFonts} value={fontSearch} onChange={(e) => setFontSearch(e.target.value)} className="search-input" />
                <div className="popular-list">
                  {filteredPopularFonts.map(f => (
                    <div key={f.name} className="popular-item" onClick={() => { setNewFontName(f.name); setNewFontUrl(f.url); }}>
                      <span>{f.name}</span><Plus size={12} />
                    </div>
                  ))}
                </div>
              </div>
              {customFonts.length > 0 && (
                <div className="custom-fonts">
                  <h4>{TEXTS.customFonts}</h4>
                  {customFonts.map(f => (
                    <div key={f.id} className="custom-item">
                      <span style={{ fontFamily: f.name }}>{f.name}</span>
                      <button onClick={() => removeCustomFont(f.id)}><Trash2 size={12} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Цветовой пикер */}
      {showColorPicker && selectedColorId && currentProject && (
        <ColorPickerModal
          color={currentProject.colors?.find(c => c.id === selectedColorId)?.hex}
          onChange={(hex) => updateColor(selectedColorId, hex, currentProject.colors?.find(c => c.id === selectedColorId)?.name)}
          onClose={() => setShowColorPicker(false)}
        />
      )}
    </div>
  );
}

export default App;