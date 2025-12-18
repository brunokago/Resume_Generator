import React from 'react';
import FormSection from './FormSection';

/**
 * Projects Form Component (Optional Section)
 * Allows users to showcase their projects
 */
function ProjectsForm({ projects, onChange }) {
  /**
   * Add a new project entry
   */
  const handleAddProject = () => {
    onChange([
      ...projects,
      {
        id: Date.now(),
        name: '',
        description: '',
        technologies: '',
        link: ''
      }
    ]);
  };

  /**
   * Remove a project entry
   */
  const handleRemoveProject = (id) => {
    onChange(projects.filter(proj => proj.id !== id));
  };

  /**
   * Update a specific project field
   */
  const handleChange = (id, field, value) => {
    onChange(
      projects.map(proj =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  return (
    <FormSection title="Projects (Optional)" icon="🚀">
      {projects.map((proj, index) => (
        <div key={proj.id} className="dynamic-entry">
          <div className="entry-header">
            <h4>Project #{index + 1}</h4>
            <button
              type="button"
              className="btn btn-danger btn-small"
              onClick={() => handleRemoveProject(proj.id)}
            >
              Remove
            </button>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                value={proj.name}
                onChange={(e) => handleChange(proj.id, 'name', e.target.value)}
                placeholder="E-commerce Platform"
              />
            </div>

            <div className="form-group">
              <label>Technologies Used</label>
              <input
                type="text"
                value={proj.technologies}
                onChange={(e) => handleChange(proj.id, 'technologies', e.target.value)}
                placeholder="React, Node.js, MongoDB"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={proj.description}
              onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
              placeholder="Brief description of the project and your role..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Project Link (Optional)</label>
            <input
              type="url"
              value={proj.link}
              onChange={(e) => handleChange(proj.id, 'link', e.target.value)}
              placeholder="https://github.com/username/project"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleAddProject}
      >
        + Add Project
      </button>
    </FormSection>
  );
}

export default ProjectsForm;
