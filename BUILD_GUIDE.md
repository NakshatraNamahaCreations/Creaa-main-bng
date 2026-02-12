# CREAA Academy Website - Build Guide

## Project Overview
This is a React-based website for CREAA Academy built with Vite, React Router, and modern web technologies. The website features scroll animations, responsive design, and multiple pages showcasing the academy's information.

## Technology Stack
- **React** 19.2.0
- **React Router DOM** 7.9.6
- **Vite** 7.2.4 (Build Tool)
- **ESLint** (Code Linting)

## Prerequisites
Before building the project, ensure you have the following installed:
- **Node.js** (version 16 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

## Installation Steps

### 1. Install Dependencies
Open a terminal in the project root directory and run:
```bash
npm install
```
This will install all required dependencies listed in `package.json`.

### 2. Development Server
To run the development server with hot-reload:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (or the port shown in terminal)

### 3. Build for Production
To create a production build:
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### 4. Preview Production Build
To preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
creaa/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── AboutSection.jsx
│   │   ├── Banner.jsx
│   │   ├── FamilyInvolvementSection.jsx
│   │   ├── Footer.jsx
│   │   ├── GallerySection.jsx
│   │   ├── MissionSection.jsx
│   │   ├── Navbar.jsx
│   │   └── ... (other components)
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── MandatoryDisclosure.jsx
│   │   ├── Gallery.jsx
│   │   └── ... (other pages)
│   ├── assets/              # Images and static assets
│   │   ├── homebanner/
│   │   ├── homepicture/
│   │   ├── mandatory/
│   │   └── ... (other asset folders)
│   ├── hooks/               # Custom React hooks
│   │   └── useScrollReveal.js
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Public static files
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── index.html               # HTML template
```

## Key Features

### 1. Scroll Animations
- Uses Intersection Observer API for scroll-triggered animations
- Sections fade in from different directions (left, right, up, down)
- Custom hook: `useScrollReveal.js` for reusable scroll animations
- Animation styles defined in `src/pages/Home.css`

### 2. Pages
- **Home** (`/`) - Main landing page with multiple sections
- **Philosophy** (`/philosophy`)
- **Mission and Vision** (`/mission-and-vision`)
- **Management Speaks** (`/management-speaks`)
- **Why Creaa** (`/why-creaa`)
- **Pre-Primary Montessori** (`/pre-primary-montessori`)
- **Elementary Montessori** (`/elementary-montessori`)
- **CBSCurriculum** (`/cbse-curriculum`)
- **Friyay** (`/friyay`)
- **Admission Process** (`/admission-process`)
- **Rules and Regulations** (`/rules-and-regulations`)
- **Facilities** (`/facilities`)
- **Activities** (`/activities`)
- **Gallery** (`/gallery`)
- **Mandatory Disclosure** (`/mandatory-disclosure`)
- **Contact** (`/contact-us`)

### 3. Main Components
- **Banner** - Hero banner section
- **MissionSection** - Mission statement
- **AboutSection** - About the academy with images
- **SecondRowSection** - Montessori and Friyay approach
- **ThirdRowSection** - Individualized consideration
- **FamilyInvolvementSection** - Family involvement section
- **GallerySection** - Image gallery
- **TestimonialsSection** - Student/parent testimonials
- **Navbar** - Navigation bar
- **Footer** - Footer component

## Important Files

### Configuration Files
- `package.json` - Project dependencies and scripts
- `vite.config.js` - Vite build configuration
- `eslint.config.js` - ESLint configuration

### Styling
- Global styles: `src/index.css`
- Component styles: Each component has its own `.css` file
- Home page animations: `src/pages/Home.css`
- Mandatory Disclosure styles: `src/pages/MandatoryDisclosure.css`

## Build Commands Summary

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Deployment

After building with `npm run build`, the `dist` folder contains the production-ready files. These can be deployed to:
- Static hosting services (Netlify, Vercel, GitHub Pages)
- Web servers (Apache, Nginx)
- CDN services

## Notes for Developers

1. **Scroll Animations**: The scroll reveal animations are implemented using Intersection Observer API. Check `src/pages/Home.jsx` for implementation.

2. **Image Assets**: All images are stored in `src/assets/` directory. Make sure to import them properly in components.

3. **Routing**: All routes are defined in `src/App.jsx` using React Router.

4. **Responsive Design**: Most components have responsive CSS using media queries.

5. **Fonts**: The project uses custom fonts (Montserrat, Poppins, Alata) - ensure they are loaded in `index.css` or via Google Fonts.

## Troubleshooting

### Common Issues:

1. **Port already in use**: Change the port in `vite.config.js` or use `npm run dev -- --port 3000`

2. **Module not found**: Run `npm install` again

3. **Build errors**: Check Node.js version (should be 16+), clear `node_modules` and reinstall

4. **Styles not loading**: Ensure CSS files are imported in components

## Contact
For questions or issues, refer to the project documentation or contact the development team.

