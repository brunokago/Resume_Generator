# Professional Resume Generator
Link:https://brunokago.github.io/Resume_Generator/
A modern, fully-featured Resume Generator web application built with React. Create professional resumes with live preview, multiple templates, and PDF export functionality.

## 🌟 Features

### Core Functionality
- **Multi-Section Form**: Comprehensive form sections for all resume components
  - Personal Information (name, email, phone, location)
  - Professional Summary
  - Skills (add/remove dynamically)
  - Work Experience (multiple entries)
  - Education (multiple entries)
  - Projects (optional section)

### Dynamic Features
- **Live Preview**: Real-time resume preview as you type
- **Multiple Templates**: Choose between Modern and Classic designs
- **PDF Export**: Download your resume as a high-quality PDF
- **Print Support**: Print-optimized layout
- **Form Validation**: Smart validation with user-friendly error messages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Technical Highlights
- React functional components with hooks (useState, useEffect)
- Modular, reusable component architecture
- Clean, maintainable code with detailed comments
- Professional styling with CSS custom properties
- Accessibility-friendly design

## 📁 Project Structure

```
resume-generator/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                          # Application entry point
│   ├── App.jsx                           # Main application component
│   ├── components/
│   │   ├── FormSection.jsx               # Reusable form section wrapper
│   │   ├── PersonalInfoForm.jsx          # Personal info form
│   │   ├── ProfessionalSummaryForm.jsx   # Summary form
│   │   ├── SkillsForm.jsx                # Skills management
│   │   ├── WorkExperienceForm.jsx        # Work history form
│   │   ├── EducationForm.jsx             # Education form
│   │   ├── ProjectsForm.jsx              # Projects form
│   │   ├── TemplateSelector.jsx          # Template switcher
│   │   ├── ResumePreview.jsx             # Preview container
│   │   └── templates/
│   │       ├── ModernTemplate.jsx        # Modern resume layout
│   │       └── ClassicTemplate.jsx       # Classic resume layout
│   ├── utils/
│   │   ├── formatters.js                 # Date and text formatting
│   │   └── pdfGenerator.js               # PDF generation logic
│   └── styles/
│       └── main.css                      # Complete application styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The application will automatically open at `http://localhost:3000`
   - If not, navigate to this URL manually

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📝 Usage Guide

### Creating Your Resume

1. **Personal Information** (Required)
   - Enter your full name, email, and phone number
   - Optionally add your location

2. **Professional Summary**
   - Write 2-3 sentences highlighting your key qualifications
   - This section helps recruiters quickly understand your profile

3. **Skills**
   - Type a skill and press Enter or click "Add Skill"
   - Add as many skills as relevant to your field
   - Remove skills by clicking the × button

4. **Work Experience**
   - Fill in job title, company, dates, and responsibilities
   - Check "Currently working here" if it's your current job
   - Click "+ Add Another Experience" for multiple positions
   - Use bullet points (•) in responsibilities for better formatting

5. **Education**
   - Enter institution name, degree/qualification, and dates
   - Add multiple education entries if needed
   - Mark as current if still studying

6. **Projects** (Optional)
   - Showcase personal or professional projects
   - Include project name, description, technologies, and links
   - Great for developers and creative professionals

### Generating Your Resume

1. **Preview Resume**
   - Click "Preview Resume" to see your formatted resume
   - The preview updates when you make changes to the form

2. **Choose Template**
   - Select between **Modern** (contemporary with color accents) or **Classic** (traditional serif design)
   - Switch templates anytime to see different styles

3. **Download as PDF**
   - Click "Download as PDF" to generate a high-quality PDF file
   - PDF is automatically named with timestamp
   - Perfect for email submissions and online applications

4. **Print Resume**
   - Click "Print Resume" for a print-optimized version
   - Use your browser's print dialog to save as PDF or print directly

## 🎨 Customization

### Adding New Templates

1. Create a new template component in `src/components/templates/`
2. Import and add it to `ResumePreview.jsx`
3. Update the template selector in `TemplateSelector.jsx`

### Styling Modifications

- Global styles and CSS variables: `src/styles/main.css` (lines 1-20)
- Modify colors by changing CSS custom properties in `:root`
- Template-specific styles are clearly marked with comments

### Adding New Form Sections

1. Create a new form component in `src/components/`
2. Add state management in `App.jsx`
3. Include the component in the form section
4. Update both template components to display the new section

## 🔧 Technical Details

### Key Technologies
- **React 18**: Modern React with hooks
- **Vite**: Fast development server and build tool
- **html2canvas**: Canvas-based screenshot for PDF generation
- **jsPDF**: Client-side PDF generation

### Component Architecture
- **Functional Components**: All components use modern React patterns
- **Props Drilling**: Simple state management suitable for app size
- **Reusable Components**: FormSection provides consistent UI
- **Template Pattern**: Easy to add new resume templates

### State Management
- Centralized state in App.jsx
- Form data organized by section
- Validation state separate from form data
- No external state management needed

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ features
- CSS Grid and Flexbox
- Print media queries

## 📱 Responsive Behavior

- **Desktop (1024px+)**: Side-by-side form and preview
- **Tablet (768px-1023px)**: Stacked layout with full-width sections
- **Mobile (<768px)**: Optimized forms with single-column layout
- **Print**: Clean, professional layout without UI elements

## 🐛 Troubleshooting

### PDF Not Generating
- Ensure you've filled required fields (name, email, phone)
- Check browser console for errors
- Try a different browser

### Preview Not Showing
- Click "Preview Resume" button after filling the form
- Ensure at least one work experience or education entry has content

### Styles Not Loading
- Clear browser cache
- Restart development server
- Check console for CSS loading errors

## 🔒 Privacy & Data

- All data is stored locally in your browser session
- No data is sent to external servers
- Refresh the page to start with a clean slate
- Consider implementing localStorage for data persistence

## 🚀 Future Enhancements

Potential features to add:
- Additional resume templates (Minimalist, Creative, etc.)
- LocalStorage for saving draft resumes
- Import/Export resume data as JSON
- Additional sections (Certifications, Languages, References)
- Rich text editor for descriptions
- Color customization options
- Multiple resume management
- Real-time collaboration features

## 🌐 Deployment (GitHub Pages)

1. The workflow at [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds the Vite app and deploys the `dist` folder to GitHub Pages on every push to the `main` branch.
2. The Vite base path is set to `/Resume_Generator/` in [vite.config.js](vite.config.js) to match the repository name so assets load correctly under `https://<username>.github.io/Resume_Generator/`.
3. In your repository, open **Settings → Pages** and ensure the source is set to **GitHub Actions**.
4. If your default branch is not `main`, update the `branches` list in [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
5. After a successful run, your site will be available at `https://brunokago.github.io/Resume_Generator/` (or your custom domain if configured).

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Development

### Code Style
- Use functional components
- Include JSDoc comments for functions
- Follow existing naming conventions
- Keep components focused and small

### Testing Locally
```bash
# Run development server
npm run dev

# Open in browser
http://localhost:3000
```

## 📞 Support

For issues, questions, or contributions:
- Review the code comments for implementation details
- Check the component structure in the project tree
- Refer to React documentation for hooks usage

---

**Built with ❤️ using React** | **Ready to create professional resumes!**
# Resume_Generator
