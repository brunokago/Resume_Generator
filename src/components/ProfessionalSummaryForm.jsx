import React from 'react';
import FormSection from './FormSection';

/**
 * Professional Summary Form Component
 * Allows users to write a brief professional summary
 */
function ProfessionalSummaryForm({ data, onChange }) {
  return (
    <FormSection title="Professional Summary" icon="📝">
      <div className="form-group">
        <label htmlFor="summary">
          Brief professional summary about yourself
        </label>
        <textarea
          id="summary"
          value={data}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., Experienced software developer with 5+ years in full-stack development..."
          rows="4"
        />
        <small className="form-hint">
          Write 2-3 sentences highlighting your key qualifications
        </small>
      </div>
    </FormSection>
  );
}

export default ProfessionalSummaryForm;
