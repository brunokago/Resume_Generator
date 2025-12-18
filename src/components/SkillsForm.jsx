import React, { useState } from 'react';
import FormSection from './FormSection';

/**
 * Skills Form Component
 * Allows users to add and remove multiple skills dynamically
 */
function SkillsForm({ skills, onChange }) {
  const [skillInput, setSkillInput] = useState('');

  /**
   * Add a new skill to the list
   */
  const handleAddSkill = () => {
    if (skillInput.trim()) {
      onChange([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  /**
   * Remove a skill from the list
   */
  const handleRemoveSkill = (index) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  /**
   * Handle Enter key press to add skill
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <FormSection title="Skills" icon="⚡">
      <div className="form-group">
        <label htmlFor="skillInput">Add your skills</label>
        <div className="input-with-button">
          <input
            type="text"
            id="skillInput"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., JavaScript, React, Node.js"
          />
          <button 
            type="button"
            className="btn btn-small"
            onClick={handleAddSkill}
          >
            Add Skill
          </button>
        </div>
        <small className="form-hint">
          Press Enter or click "Add Skill" to add each skill
        </small>
      </div>

      {/* Display added skills */}
      {skills.length > 0 && (
        <div className="skills-list">
          {skills.map((skill, index) => (
            <div key={index} className="skill-tag">
              <span>{skill}</span>
              <button
                type="button"
                className="remove-btn"
                onClick={() => handleRemoveSkill(index)}
                aria-label="Remove skill"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </FormSection>
  );
}

export default SkillsForm;
