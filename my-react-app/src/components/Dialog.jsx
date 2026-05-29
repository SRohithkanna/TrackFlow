import React from 'react';

function Dialog({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
        <button className="dialog-close" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}

export default Dialog;
