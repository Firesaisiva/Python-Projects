# Quick Setup Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## ✏️ Customize Your Portfolio

### 1. Personal Information
Edit `src/data/portfolio.ts`:

```typescript
export const personalInfo: PersonalInfo = {
  name: "Your Full Name",
  title: "Software Developer | Software Engineer",
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  location: "Your City, Country",
  bio: "Your professional bio...",
  resumeUrl: "/resume.pdf",
  socialLinks: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    portfolio: "https://yourportfolio.com"
  }
};
```

### 2. Add Your Projects
Update the `projects` array in `src/data/portfolio.ts`:

```typescript
export const projects: Project[] = [
  {
    id: "unique-project-id",
    title: "Project Name",
    description: "Short description",
    longDescription: "Detailed description",
    image: "/projects/project-image.jpg",
    technologies: ["React", "Next.js", "TypeScript"],
    githubUrl: "https://github.com/yourusername/project",
    liveUrl: "https://project-demo.vercel.app",
    featured: true
  },
  // Add more projects...
];
```

### 3. Update Your Experience
Modify the `experiences` array in `src/data/portfolio.ts`:

```typescript
export const experiences: Experience[] = [
  {
    id: "experience-id",
    title: "Job Title",
    company: "Company Name",
    location: "Location",
    duration: "Start Date - End Date",
    description: [
      "Achievement or responsibility 1",
      "Achievement or responsibility 2",
    ],
    technologies: ["Tech1", "Tech2"]
  },
  // Add more experiences...
];
```

### 4. Add Your Resume
- Save your resume as `resume.pdf`
- Place it in the `public/` folder
- The download link will automatically work

### 5. Customize Skills
Update the `skills` array with your technical skills:

```typescript
export const skills: Skill[] = [
  { name: "React", level: 4, category: "frontend" },
  { name: "Node.js", level: 3, category: "backend" },
  // Add your skills...
];
```

## 🎨 Styling Customization

### Colors
Edit `src/app/globals.css` to change theme colors:

```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Blue */
  --secondary: 210 40% 96%; /* Light gray */
  /* Modify other color variables... */
}
```

### Fonts
Update `src/app/layout.tsx` to use different fonts:

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({ subsets: ["latin"] });
```

## 📧 Contact Form Integration

### Option 1: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your form ID
3. Update `src/components/sections/contact.tsx`:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

### Option 2: EmailJS
1. Install EmailJS: `npm install emailjs-com`
2. Set up EmailJS service
3. Replace the form submission code

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with default settings

### Other Platforms
- **Netlify**: Connect GitHub and deploy
- **Railway**: Connect GitHub and deploy

## 📱 Adding App Icons
1. Generate icons at [favicon.io](https://favicon.io)
2. Replace files in `public/`:
   - `favicon.ico`
   - `apple-touch-icon.png`
   - `android-chrome-192x192.png`
   - `android-chrome-512x512.png`

## 🔧 Additional Customization

### Add New Sections
1. Create component in `src/components/sections/`
2. Add to `src/app/page.tsx`
3. Update navigation in `src/components/navigation.tsx`

### Modify Animations
Edit motion variants in section components to customize animations.

## 🆘 Troubleshooting

### Build Errors
- Run `npm run build` to check for errors
- Fix TypeScript/ESLint issues
- Ensure all images exist or use placeholder URLs

### Styling Issues
- Check Tailwind classes are correct
- Verify CSS variables are defined
- Use browser dev tools for debugging

## 📞 Need Help?
- Check the main README.md for detailed documentation
- Review component code for examples
- Use GitHub issues for questions

---

Your professional portfolio is ready! 🎉