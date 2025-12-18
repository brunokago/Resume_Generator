import React from 'react';

/**
 * Template Selector Component
 * Allows users to switch between different resume templates
 */
function TemplateSelector({ selectedTemplate, onChange }) {
  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean and contemporary' },
    { id: 'classic', name: 'Classic', description: 'Traditional and professional' }
  ];

  return (
    <div className="template-selector">
      <label>Choose Template:</label>
      <div className="template-options">
        {templates.map(template => (
          <button
            key={template.id}
            className={`template-option ${selectedTemplate === template.id ? 'active' : ''}`}
            onClick={() => onChange(template.id)}
          >
            <strong>{template.name}</strong>
            <small>{template.description}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
