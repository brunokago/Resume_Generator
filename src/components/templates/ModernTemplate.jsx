import React from 'react';
import { formatDate } from '../../utils/formatters';

/**
 * Modern Resume Template
 * Clean, contemporary design with color accents
 */
function ModernTemplate({ data }) {
  const { personalInfo, summary, skills, workExperience, education, projects } = data;

  return (
    <div className="resume-template modern-template">
      {/* Header Section */}
      <header className="resume-header">
        <h1 className="resume-name">{personalInfo.fullName}</h1>
        <div className="resume-contact">
          {personalInfo.email && (
            <span className="contact-item">
              📧 {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="contact-item">
              📱 {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="contact-item">
              📍 {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="resume-section">
          <h2 className="section-title">Professional Summary</h2>
          <p className="summary-text">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="resume-section">
          <h2 className="section-title">Skills</h2>
          <div className="skills-container">
            {skills.map((skill, index) => (
              <span key={index} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Work Experience */}
      {workExperience.some(exp => exp.jobTitle || exp.company) && (
        <section className="resume-section">
          <h2 className="section-title">Work Experience</h2>
          {workExperience.map((exp, index) => {
            if (!exp.jobTitle && !exp.company) return null;
            
            return (
              <div key={exp.id} className="experience-item">
                <div className="experience-header">
                  <div>
                    <h3 className="job-title">{exp.jobTitle}</h3>
                    <p className="company-name">{exp.company}</p>
                  </div>
                  <div className="date-range">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.responsibilities && (
                  <div className="responsibilities">
                    {exp.responsibilities.split('\n').map((line, i) => (
                      line.trim() && <p key={i}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Education */}
      {education.some(edu => edu.institution || edu.qualification) && (
        <section className="resume-section">
          <h2 className="section-title">Education</h2>
          {education.map((edu, index) => {
            if (!edu.institution && !edu.qualification) return null;
            
            return (
              <div key={edu.id} className="education-item">
                <div className="education-header">
                  <div>
                    <h3 className="degree-title">{edu.qualification}</h3>
                    <p className="institution-name">{edu.institution}</p>
                  </div>
                  <div className="date-range">
                    {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Projects */}
      {projects.some(proj => proj.name) && (
        <section className="resume-section">
          <h2 className="section-title">Projects</h2>
          {projects.map((proj, index) => {
            if (!proj.name) return null;
            
            return (
              <div key={proj.id} className="project-item">
                <h3 className="project-name">
                  {proj.name}
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="project-link">
                      🔗
                    </a>
                  )}
                </h3>
                {proj.technologies && (
                  <p className="project-tech">
                    <strong>Technologies:</strong> {proj.technologies}
                  </p>
                )}
                {proj.description && (
                  <p className="project-description">{proj.description}</p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

export default ModernTemplate;
