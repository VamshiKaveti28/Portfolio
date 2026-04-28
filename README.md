Vamshi Kaveti — Professional Portfolio
A modern, developer-focused portfolio website for Vamshi Kaveti, Senior Backend Engineer. Built with React, Vite, and Tailwind CSS, this portfolio features a terminal-inspired design aesthetic that reflects professional software engineering practices.
Show Image Show Image Show Image
Overview
This portfolio showcases professional experience, technical skills, and project work through a clean, performance-optimized single-page application. The design emphasizes readability and user experience while maintaining a technical aesthetic appropriate for software engineering professionals.
Technology Stack

React 18 — Modern functional components with hooks
Vite 5 — Fast development environment and optimized production builds
Tailwind CSS 3 — Utility-first styling with custom theme configuration
Typography — Bricolage Grotesque, Geist, and JetBrains Mono via Google Fonts

This project maintains minimal dependencies, utilizing inline SVG icons and avoiding unnecessary external libraries to ensure optimal performance and maintainability.
Getting Started
Prerequisites

Node.js 18 or higher
npm, pnpm, or yarn package manager

Installation
bash# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build (http://localhost:4173)
npm run preview
The production build generates static assets in the dist/ directory, ready for deployment to any static hosting service.
Project Structure
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Nav.jsx           # Navigation component with status indicator
│   │   ├── Hero.jsx          # Hero section with system status panel
│   │   ├── About.jsx         # Professional summary and key facts
│   │   ├── Experience.jsx    # Professional experience timeline
│   │   ├── Projects.jsx      # Project showcase with metrics
│   │   ├── Skills.jsx        # Technical skills organized by category
│   │   ├── Contact.jsx       # Contact information with copy functionality
│   │   ├── Footer.jsx        # Footer component
│   │   └── SectionHeader.jsx # Reusable section header
│   ├── data/
│   │   └── resumeData.js     # Centralized content configuration
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles and Tailwind configuration
├── index.html                # HTML template with meta tags
├── tailwind.config.js        # Tailwind theme customization
├── postcss.config.js         # PostCSS configuration
├── vite.config.js            # Vite build configuration
└── package.json              # Project dependencies and scripts
Content Management
All portfolio content is centralized in src/data/resumeData.js for easy maintenance and updates. This file contains:

profile — Personal information, contact details, and professional summary
stats — Key metrics displayed in the hero section
skills — Technical skills grouped by category
experience — Professional work history with detailed descriptions
projects — Portfolio projects with metrics and technology stacks

Updating Content
To modify portfolio content, edit the corresponding section in resumeData.js. Changes are automatically reflected throughout the application.
Adding Professional Experience
Add a new entry to the experience array in resumeData.js:
javascript{
  company: "Company Name",
  role: "Job Title",
  period: "Start Date - End Date",
  current: false, // Set to true for current position
  bullets: [
    "Achievement or responsibility description",
    // Additional bullet points
  ],
  stack: ["Technology", "Framework", "Tool"]
}
Setting current: true displays a visual indicator for your current position.
Adding Projects
Add a new project to the projects array:
javascript{
  name: "Project Name",
  blurb: "Brief description",
  description: "Detailed project description",
  stack: ["Technology", "Framework"],
  metrics: [
    { label: "Metric Name", value: "Value" },
    // Up to 3 metrics recommended
  ],
  link: "https://project-url.com"
}
Customizing Theme
The color palette and typography can be customized in tailwind.config.js. The primary accent color uses the amber palette throughout the application.
Deployment
This application generates static files suitable for deployment to any modern hosting platform.
Recommended Platforms
Vercel

Connect your GitHub repository to Vercel
Vercel automatically detects the Vite configuration
Deploy with default settings

Command line deployment:
bashnpm install -g vercel
vercel
Netlify

Connect your GitHub repository to Netlify
Configure build settings:

Build command: npm run build
Publish directory: dist



Command line deployment:
bashnpm install -g netlify-cli
netlify deploy --prod --dir=dist
GitHub Pages
For deployment to a subdirectory path, configure the base URL in vite.config.js:
javascriptexport default defineConfig({
  plugins: [react()],
  base: '/repository-name/',
})
Then build and deploy the dist/ directory to your gh-pages branch.
Other Platforms
Compatible with Cloudflare Pages, Render, AWS S3 + CloudFront, and any service supporting static site hosting.
Pre-Deployment Checklist

 Update contact information and social links in resumeData.js
 Add resume PDF to public/resume.pdf and update link reference
 Verify all external links are functional
 Update Open Graph meta tags in index.html for social media previews
 Add custom og-image.png for link previews (1200x630px recommended)
 Test responsive design across different devices
 Run production build and verify output
 Optional: Configure custom domain with your hosting provider

Design Principles
This portfolio implements several intentional design choices:

Minimalist Color Palette — Monochromatic base with strategic use of amber (#e8b86b) accent color for emphasis
Typography Hierarchy — Bricolage Grotesque for headings, Geist for body text, and JetBrains Mono for technical content
Structured Sections — Numbered section indicators (01, 02, etc.) provide clear navigation and professional organization
System Status Panel — Custom component displaying technical information in a CLI-inspired format
Visual Indicators — Pulse animation on current employment position for immediate recognition
Enhanced UX — Copy-to-clipboard functionality for contact information

Performance Considerations

Optimized font loading with preconnect and display swap
Minimal JavaScript bundle size
Lazy loading for below-fold content
Optimized image assets
Production build includes automatic code splitting and minification

Browser Support
This application supports all modern browsers with ES6+ compatibility:

Chrome/Edge (latest)
Firefox (latest)
Safari (latest)
Mobile browsers (iOS Safari, Chrome Android)

License
This project is available for personal and commercial use. Please update all personal information before deployment.
Contact
Vamshi Kaveti
Email: Vamshikaveti1999@gmail.com
Phone: +1 (216) 527-3054
