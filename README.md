# 🚀 Ryze.AI Website Redesign

A modern, professional, and responsive website redesign for Ryze.AI - an AI-powered productivity platform.

## 📋 Project Overview

This project is a complete redesign of the Ryze.AI website, built as part of the NavGurukul internship assignment. The website showcases AI-powered features, pricing plans, and includes modern design elements with smooth animations and responsive layout.

## ✨ Features

### 🎨 Design Elements
- **Modern & Clean Design**: Professional gradient-based color scheme
- **Responsive Layout**: Fully responsive on desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-based animations and hover effects
- **Accessibility**: Semantic HTML and proper contrast ratios

### 📄 Pages Included
1. **Home Page** (`index.html`)
   - Hero section with call-to-action buttons
   - Features highlight section (6 main features)
   - Testimonials from users
   - Statistics showcase
   - CTA section

2. **Features Page** (`features.html`)
   - Detailed feature descriptions
   - Visual representations
   - Additional features grid
   - Use case highlights

3. **Pricing Page** (`pricing.html`)
   - 3 pricing tiers (Starter, Professional, Enterprise)
   - Monthly/Yearly toggle
   - Feature comparison table
   - FAQ section
   - Trust badges

### 🛠️ Technical Stack
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript**: Interactive elements and dynamic functionality
- **Font Awesome**: Icon library

## 🎯 Key Sections (Modular Structure)

Each page includes these reusable sections:
- ✅ Header / Navigation
- ✅ Hero Section
- ✅ Features / Services Section
- ✅ Testimonials / Reviews
- ✅ Pricing / Plans Section
- ✅ Footer (Company info, social links, copyright)

## 📁 Project Structure

```
ryze-redesign/
│
├── index.html          # Home Page
├── features.html       # Features Page
├── pricing.html        # Pricing Page
├── README.md          # This file
│
├── css/
│   └── style.css      # All styles (1000+ lines)
│
├── images/
│   └── (place images here)
│
└── js/
    └── main.js        # Interactive functionality
```

## 🎨 Design Decisions

### Color Scheme
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#ec4899` (Pink)
- **Gradient**: Linear gradient combining primary and secondary
- **Background**: Light shades for better readability

### Typography
- **Font Family**: Segoe UI, system fonts
- **Headings**: Bold, large sizes (responsive with clamp)
- **Body**: 1.125rem with good line-height for readability

### Layout Philosophy
- **Mobile-First**: Designed for mobile, enhanced for desktop
- **Grid & Flexbox**: Modern CSS layout techniques
- **White Space**: Generous spacing for clean look
- **Consistency**: Reusable components across pages

## 🚀 Features Implemented

### Interactive Elements
- ✅ Mobile hamburger menu
- ✅ Pricing toggle (Monthly/Yearly)
- ✅ Scroll animations
- ✅ Hover effects on cards
- ✅ Smooth scrolling
- ✅ Scroll-to-top button
- ✅ Animated statistics counter

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 📱 How to Use

1. **Local Development**:
   ```bash
   # Simply open index.html in your browser
   # Or use a local server
   python -m http.server 8000
   # Or
   npx serve
   ```

2. **Deployment**:
   - **Netlify**: Drag and drop the entire folder
   - **Vercel**: Connect GitHub repo and deploy
   - **GitHub Pages**: Push to repo, enable Pages in settings

## 🌐 Deployment Instructions

### Deploy on Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login
3. Click "Add new site" → "Deploy manually"
4. Drag the `ryze-redesign` folder
5. Done! Your site is live

### Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Import your repository
4. Deploy with default settings

### Deploy on GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch (main/master)
4. Save and wait for deployment

## 📊 Assignment Checklist

- ✅ 3 Pages (Home, Features, Pricing)
- ✅ Header/Navigation with menu links and CTA button
- ✅ Hero Section with heading, tagline, and buttons
- ✅ Features/Services Section
- ✅ Testimonials/Reviews Section
- ✅ Pricing/Plans Section
- ✅ Footer with company info and social links
- ✅ Modern, clean design
- ✅ Responsive/Mobile-friendly
- ✅ Clear navigation and CTAs
- ✅ Professional typography and colors
- ✅ Smooth animations and interactions

## 🎓 Why This Design?

### User-Centric Approach
- Clear value proposition on homepage
- Easy navigation with sticky header
- Call-to-action buttons at strategic positions
- Trust signals (testimonials, stats, badges)

### Modern Best Practices
- Semantic HTML for SEO
- CSS variables for maintainability
- Mobile-first responsive design
- Accessibility considerations
- Performance optimizations

### Visual Hierarchy
- Large headings grab attention
- Gradient accents draw the eye
- White space prevents overwhelm
- Icons aid quick scanning
- Consistent spacing creates rhythm

## 🔧 Customization

To customize colors, edit CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
    /* Change these to your brand colors */
}
```

## 📈 Future Enhancements

- [ ] Add real images and screenshots
- [ ] Implement contact form with validation
- [ ] Add blog section
- [ ] Integrate with CMS
- [ ] Add dark mode toggle
- [ ] Implement loading animations
- [ ] Add case studies page

## 👨‍💻 Author

**NavGurukul Intern**
- Built for: Ryze.AI Redesign Assignment
- Date: January 2026

## 📄 License

This is a portfolio/assignment project. Feel free to use as reference.

---

**⭐ If you like this design, please star the repository!**
