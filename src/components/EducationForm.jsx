import React from 'react';
import FormSection from './FormSection';

/**
 * Education Form Component
 * Allows users to add multiple education entries
 */
function EducationForm({ education, onChange }) {
  /**
   * Add a new education entry
   */
  const handleAddEducation = () => {
    onChange([
      ...education,
      {
        id: Date.now(),
        institution: '',
        qualification: '',
        startDate: '',
        endDate: '',
        current: false
      }
    ]);
  };

  /**
   * Remove an education entry
   */
  const handleRemoveEducation = (id) => {
    if (education.length > 1) {
      onChange(education.filter(edu => edu.id !== id));
    }
  };

  /**
   * Update a specific education field
   */
  const handleChange = (id, field, value) => {
    onChange(
      education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  return (
    <FormSection title="Education" icon="🎓">
      {education.map((edu, index) => (
        <div key={edu.id} className="dynamic-entry">
          <div className="entry-header">
            <h4>Education #{index + 1}</h4>
            {education.length > 1 && (
              <button
                type="button"
                className="btn btn-danger btn-small"
                onClick={() => handleRemoveEducation(edu.id)}
              >
                Remove
              </button>
            )}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Institution</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => handleChange(edu.id, 'institution', e.target.value)}
                placeholder="University of Example"
              />
            </div>

            <div className="form-group">
              <label>Degree/Qualification</label>
              <input
                type="text"
                value={edu.qualification}
                onChange={(e) => handleChange(edu.id, 'qualification', e.target.value)}
                placeholder="Bachelor of Science in Computer Science"
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) => handleChange(edu.id, 'startDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="month"
                value={edu.endDate}
                onChange={(e) => handleChange(edu.id, 'endDate', e.target.value)}
                disabled={edu.current}
              />
            </div>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={edu.current}
                onChange={(e) => {
                  handleChange(edu.id, 'current', e.target.checked);
                  if (e.target.checked) {
                    handleChange(edu.id, 'endDate', '');
                  }
                }}
              />
              Currently studying here
            </label>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleAddEducation}
      >
        + Add Another Education
      </button>
    </FormSection>
  );
}

export default EducationForm;
