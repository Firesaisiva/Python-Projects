# Professional Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features dark/light mode, smooth animations, and a professional design perfect for software developers and engineers.

## 🚀 Features

- **Modern Design**: Clean, professional, and recruiter-friendly interface
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Smooth Animations**: Framer Motion animations for a polished experience
- **SEO Optimized**: Complete meta tags, sitemap, and OpenGraph support
- **Performance**: Optimized for Core Web Vitals and fast loading
- **Accessible**: Built with accessibility best practices
- **Easy to Customize**: Dynamic data structure for easy content updates

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── globals.css      # Global styles and theme variables
│   │   ├── layout.tsx       # Root layout with providers
│   │   └── page.tsx         # Main page component
│   ├── components/          # React components
│   │   ├── ui/              # Reusable UI components
│   │   ├── sections/        # Page sections (Hero, About, etc.)
│   │   ├── navigation.tsx   # Navigation component
│   │   ├── footer.tsx       # Footer component
│   │   └── theme-provider.tsx
│   ├── data/
│   │   └── portfolio.ts     # Portfolio data (easy to update!)
│   └── lib/
│       └── utils.ts         # Utility functions
├── public/                  # Static assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Update your information**
   
   Edit `src/data/portfolio.ts` with your personal information:
   - Personal details (name, email, location, etc.)
   - Skills and technologies
   - Projects and experience
   - Social media links

4. **Add your resume**
   
   Place your resume PDF in the `public` folder as `resume.pdf`

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Personal Information

All personal data is centralized in `src/data/portfolio.ts`. Update the following:

- `personalInfo`: Name, title, bio, contact details
- `skills`: Technical skills organized by category
- `projects`: Your portfolio projects
- `experiences`: Work experience and internships
- `education`: Educational background

### Styling

- **Colors**: Modify theme colors in `src/app/globals.css`
- **Components**: Customize UI components in `src/components/ui/`
- **Animations**: Adjust Framer Motion animations in section components

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Import and add it to `src/app/page.tsx`
3. Update navigation links in `src/components/navigation.tsx`

## 📧 Contact Form Integration

The contact form is ready for integration with email services:

### Option 1: Formspree
```typescript
// In src/components/sections/contact.tsx
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

### Option 2: EmailJS
```typescript
// Install: npm install emailjs-com
import emailjs from 'emailjs-com';

emailjs.send('service_id', 'template_id', formData, 'user_id');
```

### Option 3: Netlify Forms
Add `netlify` attribute to the form tag and deploy on Netlify.

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy with default settings

3. **Custom Domain** (Optional)
   - Add your custom domain in Vercel dashboard
   - Update URLs in `src/data/portfolio.ts`

### Other Platforms

- **Netlify**: Connect GitHub repo and deploy
- **GitHub Pages**: Use `next export` for static deployment
- **Railway**: Connect GitHub and deploy

## 📱 PWA Support

The portfolio includes PWA manifest and service worker support:

- Add app icons to `public/` folder
- Update `public/site.webmanifest`
- Icons needed: 192x192, 512x512 PNG formats

## 🔧 Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Font optimization with next/font
- ✅ Code splitting and lazy loading
- ✅ SEO meta tags and structured data
- ✅ Proper semantic HTML

## 📊 SEO Features

- Meta tags for all social platforms
- OpenGraph and Twitter Card support
- Structured data markup
- Sitemap generation
- Robots.txt configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Support

If you have any questions or need help customizing the portfolio:

- Open an issue on GitHub
- Check the documentation
- Review the code comments

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for the icon library

---

⭐ If this portfolio template helped you, please give it a star!

Built with ❤️ by [Your Name]
