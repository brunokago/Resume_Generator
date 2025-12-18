import React from 'react';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';

/**
 * Resume Preview Component
 * Renders the selected template with user data
 */
function ResumePreview({
  personalInfo,
  summary,
  skills,
  workExperience,
  education,
  projects,
  template
}) {
  const resumeData = {
    personalInfo,
    summary,
    skills,
    workExperience,
    education,
    projects
  };

  return (
    <div className="resume-container" id="resume-content">
      {template === 'modern' ? (
        <ModernTemplate data={resumeData} />
      ) : (
        <ClassicTemplate data={resumeData} />
      )}
    </div>
  );
}

export default ResumePreview;
