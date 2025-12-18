import React, { useState } from 'react';
import PersonalInfoForm from './components/PersonalInfoForm';
import ProfessionalSummaryForm from './components/ProfessionalSummaryForm';
import SkillsForm from './components/SkillsForm';
import WorkExperienceForm from './components/WorkExperienceForm';
import EducationForm from './components/EducationForm';
import ProjectsForm from './components/ProjectsForm';
import ResumePreview from './components/ResumePreview';
import TemplateSelector from './components/TemplateSelector';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  // State management for all resume sections
  const [personalInfo, setPersonalInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: ''
  });

  const [summary, setSummary] = useState('');

  const [skills, setSkills] = useState([]);

  const [workExperience, setWorkExperience] = useState([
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

  const [education, setEducation] = useState([
    {
      id: Date.now(),
      institution: '',
      qualification: '',
      startDate: '',
      endDate: '',
      current: false
    }
  ]);

  const [projects, setProjects] = useState([
    {
      id: Date.now(),
      name: '',
      description: '',
      technologies: '',
      link: ''
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState({});

  /**
   * Validate required fields before generating resume
   * @returns {boolean} - Returns true if form is valid
   */
  const validateForm = () => {
    const newErrors = {};

    // Validate personal information
    if (!personalInfo.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!personalInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(personalInfo.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!personalInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    // Validate at least one work experience or education entry has content
    const hasWorkExperience = workExperience.some(exp => 
      exp.jobTitle.trim() || exp.company.trim()
    );
    const hasEducation = education.some(edu => 
      edu.institution.trim() || edu.qualification.trim()
    );

    if (!hasWorkExperience && !hasEducation) {
      newErrors.general = 'Please add at least one work experience or education entry';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle preview resume button click
   */
  const handlePreviewResume = () => {
    if (validateForm()) {
      setShowPreview(true);
      // Scroll to preview section
      setTimeout(() => {
        document.getElementById('resume-preview')?.scrollIntoView({ 
          behavior: 'smooth' 
        });
      }, 100);
    }
  };

  /**
   * Handle PDF download
   */
  const handleDownloadPDF = async () => {
    if (validateForm()) {
      await generatePDF(selectedTemplate);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Professional Resume Generator</h1>
        <p>Create your professional resume in minutes</p>
      </header>

      <div className="app-container">
        {/* Form Section */}
        <div className="form-section">
          <div className="form-header">
            <h2>Resume Information</h2>
          </div>

          {/* Display general errors */}
          {errors.general && (
            <div className="error-message general-error">
              {errors.general}
            </div>
          )}

          {/* Personal Information */}
          <PersonalInfoForm
            data={personalInfo}
            onChange={setPersonalInfo}
            errors={errors}
          />

          {/* Professional Summary */}
          <ProfessionalSummaryForm
            data={summary}
            onChange={setSummary}
          />

          {/* Skills */}
          <SkillsForm
            skills={skills}
            onChange={setSkills}
          />

          {/* Work Experience */}
          <WorkExperienceForm
            experiences={workExperience}
            onChange={setWorkExperience}
          />

          {/* Education */}
          <EducationForm
            education={education}
            onChange={setEducation}
          />

          {/* Projects (Optional) */}
          <ProjectsForm
            projects={projects}
            onChange={setProjects}
          />

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              className="btn btn-primary"
              onClick={handlePreviewResume}
            >
              Preview Resume
            </button>
          </div>
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="preview-section" id="resume-preview">
            <div className="preview-header">
              <h2>Resume Preview</h2>
              <TemplateSelector
                selectedTemplate={selectedTemplate}
                onChange={setSelectedTemplate}
              />
            </div>

            <ResumePreview
              personalInfo={personalInfo}
              summary={summary}
              skills={skills}
              workExperience={workExperience}
              education={education}
              projects={projects}
              template={selectedTemplate}
            />

            <div className="preview-actions">
              <button 
                className="btn btn-success"
                onClick={handleDownloadPDF}
              >
                Download as PDF
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => window.print()}
              >
                Print Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
