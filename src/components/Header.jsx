import React from 'react';
import { Sparkles, Sun, Moon, Globe, Layers, Type, FolderOpen, Plus, Share2, Check, Download, Trash2, Eye } from 'lucide-react';
import { TEXTS } from '../utils/constants';

export const Header = ({ 
  theme, toggleTheme, language, toggleLanguage, 
  onOpenLayouts, onOpenFonts, onOpenProjects, 
  onCreateProject, onShare, shareCopied, 
  onExportPNG, onExportPDF, onOpenTrash,
  isReadOnly 
}) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon"><Sparkles size={22} /></div>
          <h1>{TEXTS.appName}<span>Pro</span></h1>
          <button className="language-switch" onClick={toggleLanguage}>
            <Globe size={14} />
            {language === 'ru' ? 'EN' : 'RU'}
          </button>
        </div>
        
        <div className="header-actions">
          <button onClick={toggleTheme} className="action-btn">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? TEXTS.lightTheme : TEXTS.darkTheme}</span>
          </button>
          <button onClick={onOpenLayouts} className="action-btn">
            <Layers size={16} /><span>{TEXTS.layout}</span>
          </button>
          <button onClick={onOpenFonts} className="action-btn">
            <Type size={16} /><span>{TEXTS.customFonts}</span>
          </button>
          {!isReadOnly && (
            <>
              <button onClick={onOpenProjects} className="action-btn">
                <FolderOpen size={16} /><span>{TEXTS.myProjects}</span>
              </button>
              <button onClick={onCreateProject} className="action-btn">
                <Plus size={16} /><span>{TEXTS.newProject}</span>
              </button>
            </>
          )}
          <button onClick={onShare} className="action-btn primary">
            {shareCopied ? <Check size={16} /> : <Share2 size={16} />}
            <span>{shareCopied ? TEXTS.copied : TEXTS.share}</span>
          </button>
          <button onClick={onExportPNG} className="action-btn">
            <Download size={16} /><span>{TEXTS.exportPng}</span>
          </button>
          <button onClick={onExportPDF} className="action-btn gradient">
            <Download size={16} /><span>{TEXTS.exportPdf}</span>
          </button>
          <button onClick={onOpenTrash} className="action-btn">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};