# Portfolio Website Specification

## 1. Project Overview

- **Project Name**: Personal Portfolio Website
- **Type**: Static frontend website
- **Core Functionality**: A high-conversion, recruiter-first portfolio showcasing professional background, projects, and GitHub activity with theme switching
- **Target Users**: Recruiters, hiring managers, potential clients, and collaborators

## 2. UI/UX Specification

### Layout Structure

**Page Sections:**
1. **Navigation** - Fixed top navbar with theme toggle and smooth scroll links
2. **Hero Section** - Full-viewport intro with name, title, tagline, and social links
3. **About Me** - Storytelling section with career journey and skills
4. **Portfolio Gallery** - Grid of project cards with hover overlay
5. **GitHub Stats** - Contribution graph and stats card
6. **Footer** - Contact info and copyright

**Responsive Breakpoints:**
- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (2 columns for gallery)
- Desktop: > 1024px (3 columns for gallery, full layout)

### Visual Design

**Light Mode Theme:**
- Background Primary: `#FFFEF7` (Soft Cream)
- Background Secondary: `#FEF9EF` (Warm White)
- Text Primary: `#1A1A2E` (Deep Navy)
- Text Secondary: `#4A4A68` (Muted Navy)
- Accent Primary: `#FF6B35` (Vibrant Coral)
- Accent Secondary: `#3ECCA3` (Mint Green)
- Accent Tertiary: `#6C5CE7` (Soft Purple)
- Card Background: `#FFFFFF`
- Border: `#E8E4DC`

**Dark Mode Theme:**
- Background Primary: `#0F0F1A` (Deep Navy Black)
- Background Secondary: `#1A1A2E` (Dark Slate)
- Text Primary: `#F5F5F7` (Off White)
- Text Secondary: `#A0A0B0` (Muted Gray)
- Accent Primary: `#FF6B35` (Vibrant Coral)
- Accent Secondary: `#3ECCA3` (Mint Green)
- Accent Tertiary: `#A29BFE` (Lavender)
- Card Background: `#252542`
- Border: `#3A3A5C`

**Typography:**
- Headings: "Clash Display", sans-serif (from CDN)
- Body: "Satoshi", sans-serif (from CDN)
- Font Sizes:
  - H1: 3.5rem (56px) desktop, 2.5rem mobile
  - H2: 2.5rem (40px) desktop, 1.75rem mobile
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

**Spacing System:**
- Section padding: 6rem vertical (desktop), 4rem (mobile)
- Container max-width: 1200px
- Grid gap: 2rem
- Card padding: 1.5rem

**Visual Effects:**
- Card shadow (light): `0 4px 24px rgba(26, 26, 46, 0.08)`
- Card shadow (dark): `0 4px 24px rgba(0, 0, 0, 0.3)`
- Border radius: 16px (cards), 8px (buttons), 50% (avatars)
- Gradient accent: `linear-gradient(135deg, #FF6B35 0%, #6C5CE7 100%)`

### Components

**Navigation:**
- Logo/Name on left
- Links: About, Portfolio, GitHub
- Theme toggle button (sun/moon icon)
- Hamburger menu on mobile

**Hero Section:**
- Animated typing effect for tagline
- Profile photo placeholder (circular)
- Social media icons with hover color change
- CTA button: "View My Work"

**Project Cards:**
- Image thumbnail (16:10 aspect ratio)
- Overlay on hover with:
  - Project title
  - Brief description
  - "Visit Live Site" / "View Project" button
- Category tag

**GitHub Stats:**
- Contribution calendar (GitHub-style heatmap)
- Stats card: Total commits, repositories, contributions
- Profile link to GitHub

**Theme Toggle:**
- Smooth transition (0.3s ease)
- Persists preference in localStorage
- Animated icon switch

### Animations

- **Entrance**: Fade-up animation for sections (staggered delay)
- **Hover**: Scale(1.02) on cards, color transition on buttons
- **Scroll**: Intersection Observer triggers animations
- **Theme**: Smooth color transition (0.3s)
- **Typing**: Character-by-character effect for hero tagline

## 3. Functionality Specification

### Core Features

1. **Theme Switching**
   - Toggle between light/dark mode
   - Save preference to localStorage
   - Respect system preference on first visit

2. **Smooth Scrolling**
   - Navigation links scroll to sections
   - Offset for fixed header

3. **Portfolio Interactivity**
   - Hover reveals overlay with project details
   - Click opens project link in new tab
   - Placeholder images with "Add your image" text

4. **GitHub Integration**
   - Fetch public data from GitHub API
   - Display contribution graph (simulated with CSS grid)
   - Show commit count, repo count, stars

5. **Mobile Navigation**
   - Hamburger menu toggle
   - Slide-in menu from right
   - Close on link click

6. **Entrance Animations**
   - Elements fade in when scrolling into view
   - Staggered delays for grid items

### User Interactions

- Click theme toggle → switches theme with animation
- Click nav link → smooth scroll to section
- Hover project card → overlay appears with buttons
- Click project button → opens URL in new tab
- Mobile: tap hamburger → menu slides in

### Data Handling

- Static JSON for portfolio projects
- GitHub API fetch for stats (with fallback)
- localStorage for theme preference

### Edge Cases

- GitHub API failure: Show placeholder stats
- Image load failure: Show placeholder gradient
- JavaScript disabled: Basic functionality works

## 4. Acceptance Criteria

### Visual Checkpoints

- [ ] Theme toggle switches between light/dark smoothly
- [ ] Navigation is fixed and visible on scroll
- [ ] Hero section fills viewport with name, title, social links
- [ ] Portfolio grid shows 3 columns on desktop, 2 on tablet, 1 on mobile
- [ ] Project cards show overlay on hover with button
- [ ] GitHub section displays contribution calendar and stats
- [ ] All sections have entrance animations
- [ ] Mobile menu works correctly
- [ ] Typography is consistent and readable

### Functional Checkpoints

- [ ] Theme preference persists on reload
- [ ] Smooth scroll works for all navigation links
- [ ] External links open in new tabs
- [ ] Page loads without JavaScript errors
- [ ] Responsive design works at all breakpoints

## 5. File Structure

```
d:\MY PORTO\
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom styles
├── js/
│   └── main.js         # JavaScript functionality
├── images/
│   └── (placeholder images for projects)
└── SPEC.md            # This specification
```

## 6. Placeholder Data

**Personal Info:**
- Name: "Your Name"
- Title: "Full Stack Developer" (or your role)
- Tagline: "Building digital experiences that matter."
- Social Links: GitHub, LinkedIn, Twitter, Email

**Projects (6 placeholder projects):**
1. E-commerce Platform
2. Task Management App
3. Portfolio Website
4. Real-time Chat App
5. Dashboard Analytics
6. Mobile Fitness App

**GitHub Username:** Placeholder (github.com/yourusername)