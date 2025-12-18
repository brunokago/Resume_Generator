import React from 'react';
import FormSection from './FormSection';

/**
 * Work Experience Form Component
 * Allows users to add multiple work experience entries
 */
function WorkExperienceForm({ experiences, onChange }) {
  /**
   * Add a new work experience entry
   */
  const handleAddExperience = () => {
    onChange([
      ...experiences,
      {
        id: Date.now(),
        jobTitle: '',
        company: '',
        startDate: '',
        endDate: '',
        current: false,
        responsibilities: ''
      }
    ]);
  };

  /**
   * Remove a work experience entry
   */
  const handleRemoveExperience = (id) => {
    if (experiences.length > 1) {
      onChange(experiences.filter(exp => exp.id !== id));
    }
  };

  /**
   * Update a specific work experience field
   */
  const handleChange = (id, field, value) => {
    onChange(
      experiences.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  return (
    <FormSection title="Work Experience" icon="💼">
      {experiences.map((exp, index) => (
        <div key={exp.id} className="dynamic-entry">
          <div className="entry-header">
            <h4>Experience #{index + 1}</h4>
            {experiences.length > 1 && (
              <button
                type="button"
                className="btn btn-danger btn-small"
                onClick={() => handleRemoveExperience(exp.id)}
              >
                Remove
              </button>
            )}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Job Title</label>
              <input
                type="text"
                value={exp.jobTitle}
                onChange={(e) => handleChange(exp.id, 'jobTitle', e.target.value)}
                placeholder="Software Engineer"
              />
            </div>

            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                placeholder="Tech Corp"
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                disabled={exp.current}
              />
            </div>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => {
                  handleChange(exp.id, 'current', e.target.checked);
                  if (e.target.checked) {
                    handleChange(exp.id, 'endDate', '');
                  }
                }}
              />
              Currently working here
            </label>
          </div>

          <div className="form-group">
            <label>Responsibilities & Achievements</label>
            <textarea
              value={exp.responsibilities}
              onChange={(e) => handleChange(exp.id, 'responsibilities', e.target.value)}
              placeholder="• Led a team of 5 developers&#10;• Improved application performance by 40%"
              rows="4"
            />
            <small className="form-hint">
              Use bullet points (•) for better formatting
            </small>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleAddExperience}
      >
        + Add Another Experience
      </button>
    </FormSection>
  );
}

export default WorkExperienceForm;
