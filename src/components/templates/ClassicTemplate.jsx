import React from 'react';
import { formatDate } from '../../utils/formatters';

/**
 * Classic Resume Template
 * Traditional, professional design with serif fonts
 */
function ClassicTemplate({ data }) {
  const { personalInfo, summary, skills, workExperience, education, projects } = data;

  return (
    <div className="resume-template classic-template">
      {/* Header Section */}
      <header className="resume-header">
        <h1 className="resume-name">{personalInfo.fullName}</h1>
        <div className="resume-contact">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span> | {personalInfo.phone}</span>}
          {personalInfo.location && <span> | {personalInfo.location}</span>}
        </div>
      </header>

      <hr className="divider" />

      {/* Professional Summary */}
      {summary && (
        <section className="resume-section">
          <h2 className="section-title">PROFESSIONAL SUMMARY</h2>
          <p className="summary-text">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="resume-section">
          <h2 className="section-title">SKILLS</h2>
          <p className="skills-text">{skills.join(' • ')}</p>
        </section>
      )}

      {/* Work Experience */}
      {workExperience.some(exp => exp.jobTitle || exp.company) && (
        <section className="resume-section">
          <h2 className="section-title">WORK EXPERIENCE</h2>
          {workExperience.map((exp, index) => {
            if (!exp.jobTitle && !exp.company) return null;
            
            return (
              <div key={exp.id} className="experience-item">
                <div className="item-header">
                  <strong className="job-title">{exp.jobTitle}</strong>
                  <span className="date-range">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="company-name"><em>{exp.company}</em></p>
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
          <h2 className="section-title">EDUCATION</h2>
          {education.map((edu, index) => {
            if (!edu.institution && !edu.qualification) return null;
            
            return (
              <div key={edu.id} className="education-item">
                <div className="item-header">
                  <strong className="degree-title">{edu.qualification}</strong>
                  <span className="date-range">
                    {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                  </span>
                </div>
                <p className="institution-name"><em>{edu.institution}</em></p>
              </div>
            );
          })}
        </section>
      )}

      {/* Projects */}
      {projects.some(proj => proj.name) && (
        <section className="resume-section">
          <h2 className="section-title">PROJECTS</h2>
          {projects.map((proj, index) => {
            if (!proj.name) return null;
            
            return (
              <div key={proj.id} className="project-item">
                <strong className="project-name">{proj.name}</strong>
                {proj.link && (
                  <span> - <a href={proj.link} target="_blank" rel="noopener noreferrer">{proj.link}</a></span>
                )}
                {proj.technologies && (
                  <p className="project-tech"><em>Technologies: {proj.technologies}</em></p>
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

export default ClassicTemplate;
