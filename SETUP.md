# React Conversion Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```
   This creates an optimized build in the `dist` folder.

## What Was Converted

✅ **All Components Created:**
- Header with navigation
- Intro/Hero section
- About section
- Skills carousel
- Portfolio with modals
- Resume timeline
- Contact section
- Footer
- Preloader
- Back to Top button

✅ **jQuery Functionality Replaced:**
- Smooth scrolling → Custom React utility
- Active section highlighting → useActiveSection hook
- Modal popups → React state-based modals
- Carousel → React state-based carousel
- Menu toggle → React state
- Scroll to top → React state

✅ **Assets Preserved:**
- The styles the React page still uses (`base.css`, `main.css`, `fonts.css`)
- All images copied to public/images/
- Resume PDF copied to public/
- Favicon copied to public/

## File Structure

```
src/
├── components/     # All React components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── data/           # Data files (portfolio items)
├── App.jsx         # Main app component
└── main.jsx        # Entry point

public/
├── images/         # All images
├── favicon.png
└── Mahelet_Kassa_Resume.pdf
```

## Important Notes

1. **Images**: All images are now in `public/images/` and should be referenced with `/images/...` path
2. **CSS**: Original CSS files are preserved and imported in `main.jsx`
3. **No jQuery**: All jQuery dependencies removed
4. **Modern Icons**: Font Awesome updated to version 6

## Next Steps

1. Test the application: `npm run dev`
2. Check all sections work correctly
3. Verify images load properly
4. Test modals and navigation
5. Build and deploy: `npm run build`

## Deployment

Production is https://mahelet-kassa-github-io.vercel.app/. See the README. GitHub Pages on this repository serves the source tree and is not the production site. `npm run build` writes the deployable files to `dist/`.

## Troubleshooting

- **Images not loading**: Make sure images are in `public/images/`
- **CSS not working**: Check that CSS files are in the `css/` folder
- **Modal not opening**: Check browser console for errors
- **Navigation not working**: Ensure all section IDs match in components

