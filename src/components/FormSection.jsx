import React from 'react';

/**
 * Reusable Form Section Component
 * Provides consistent styling and structure for form sections
 */
function FormSection({ title, icon, children }) {
  return (
    <div className="form-section-container">
      <div className="section-title">
        <span className="section-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <div className="section-content">
        {children}
      </div>
    </div>
  );
}

export default FormSection;
