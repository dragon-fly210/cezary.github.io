# Cezary Powala - Senior Software Engineer Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## 🚀 Deployment to GitHub Pages

This project is configured to deploy automatically to GitHub Pages using GitHub Actions.

### Prerequisites

1. **Repository Setup**: This repository should be named `dragon-fly210.github.io` for user GitHub Pages
2. **GitHub Pages**: Enable GitHub Pages in your repository settings
3. **Actions Permissions**: Ensure GitHub Actions have the necessary permissions

### Automatic Deployment

1. **Push to Main Branch**: The site will automatically deploy when you push to the `main` or `master` branch
2. **GitHub Actions**: The deployment workflow will:
   - Install dependencies
   - Build the project
   - Deploy to GitHub Pages

### Manual Deployment

If you need to deploy manually:

```bash
# Install dependencies
npm install

# Build the project
npm run build:client

# The built files will be in the `dist/web` directory
# You can then upload these files to GitHub Pages manually
```

### Configuration

The project is configured to work with GitHub Pages automatically:

- **Base Path**: No base path needed for user GitHub Pages sites
- **SPA Routing**: Includes 404.html and routing configuration for single-page app support
- **Domain**: Will be available at `https://dragon-fly210.github.io`

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build:client
```

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **UI Components**: Shadcn/ui components
- **Build Tool**: Rsbuild
- **Deployment**: GitHub Pages with GitHub Actions

## 📁 Project Structure

```
dragon-fly210.github.io/
├── src/
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── styles/             # Global styles
│   └── ...
├── public/                 # Static assets
├── dist/                   # Build output
└── .github/workflows/      # GitHub Actions
```

## 🔧 Configuration Files

- `rsbuild.config.ts` - Build configuration
- `.github/workflows/deploy.yml` - GitHub Actions workflow
- `index.html` - Main HTML template with SPA routing support
- `public/404.html` - 404 page for GitHub Pages

## 🌐 GitHub Pages URL

Once deployed, your portfolio will be available at:
`https://dragon-fly210.github.io`

## 📝 Notes

- The site automatically handles routing for GitHub Pages
- All assets are properly configured for the root domain
- The build process optimizes for production deployment
- SPA routing is supported with proper fallbacks
- This is a user GitHub Pages site, so no repository name is needed in the URL 