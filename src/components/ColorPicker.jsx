import React, { useState } from 'react';
import { X } from 'lucide-react';

export const ColorPickerModal = ({ color, onChange, onClose }) => {
  const [tempColor, setTempColor] = useState(color);

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h4>Выберите цвет</h4>
          <button onClick={onClose}><X size={16} /></button>
        </div>
        <div className="color-picker-simple">
          <input
            type="color"
            value={tempColor}
            onChange={(e) => setTempColor(e.target.value)}
            className="color-input-native"
          />
          <div className="color-preview-large" style={{ backgroundColor: tempColor }} />
          <button onClick={() => { onChange(tempColor); onClose(); }} className="apply-btn">
            Применить
          </button>
        </div>
      </div>
    </div>
  );
};