# 💖 Valentine Web App – Shivangi Edition

A playful, romantic, and humorous Valentine's Day web app created with Next.js, featuring interactive animations, an editable love letter, and a multi-stage proposal experience.

## ✨ Features

### 🎯 Interactive Proposal Screen
- Playful "Yes/No" buttons where the "No" button runs away from your cursor/touch
- Smooth spring animations that make it impossible to say no
- Mobile-first design with touch-optimized interactions

### 🎉 Multi-Stage Experience

1. **Stage 1: Celebration** 🎊
   - Confetti and hearts animation
   - Romantic gradient background
   - Celebratory message

2. **Stage 2: Love Letter Editor** ✍️
   - Pre-filled romantic message
   - Fully editable text area
   - Typewriter animation effect
   - Auto-saves to localStorage
   - Beautiful letter styling

3. **Stage 3: Proposal Finale** 💍
   - Dramatic spotlight effect
   - Ring animation with fireworks
   - Final "level up" message
   - No escape button this time! 😌

## 🛠️ Tech Stack

- **Next.js 14+** with App Router
- **React 18**
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Google Fonts** (Pacifico, Dancing Script, Poppins)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Your Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment to Vercel

This project is optimized for Vercel's free tier deployment.

### Quick Deploy

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Valentine app for Shivangi 💖"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Done!** 🎉
   Your app will be live at `https://your-project.vercel.app`

### Alternative: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 🎨 Customization

### Colors
Edit the Valentine color palette in [tailwind.config.ts](tailwind.config.ts):
```typescript
valentine: {
  pink: "#FFB6C1",
  rose: "#FF69B4",
  red: "#DC143C",
  lavender: "#E6E6FA",
  deepPink: "#FF1493",
}
```

### Love Letter
The default love letter can be customized in [components/Stage2LoveLetter.tsx](components/Stage2LoveLetter.tsx). Users can also edit it directly in the app!

### Animations
All animations are powered by Framer Motion. Check individual component files to adjust timing, spring physics, or effects.

## 📱 Mobile Support

The app is fully responsive and optimized for mobile devices:
- Touch-friendly interactions
- No hover-only features
- Smooth animations on all devices
- Viewport-safe button positioning

## 🎭 How It Works

1. **Initial Screen**: User is presented with a Valentine proposal
2. **"No" Button**: Moves away using `onMouseEnter` (desktop) or `onTouchStart` (mobile)
3. **"Yes" Button**: Triggers celebration stage with confetti
4. **Love Letter**: Displays with typewriter effect, editable and saves to localStorage
5. **Final Proposal**: Dramatic finale with only a "Yes" option

## 📄 Project Structure

```
valentine-shivangi/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main page with initial proposal
│   └── globals.css          # Global styles and fonts
├── components/
│   ├── Stage1Celebration.tsx  # Celebration screen
│   ├── Stage2LoveLetter.tsx   # Editable love letter
│   └── Stage3Proposal.tsx     # Final proposal scene
├── public/                  # Static assets
├── .github/
│   └── copilot-instructions.md
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## 🎯 SEO

- **Title**: "Shivangi ❤️ Will You Be My Valentine?"
- **Description**: "A playful Valentine surprise made just for Shivangi 💖"
- **Open Graph**: Optimized for social sharing

## 💡 Tips

- The app uses localStorage to persist custom love letters
- All animations are optimized for performance
- Works on all modern browsers
- Best experienced with sound for full effect (future enhancement)

## 🐛 Troubleshooting

**Issue**: No button doesn't move
- Ensure JavaScript is enabled
- Check browser console for errors
- Try clearing cache and reloading

**Issue**: Animations are choppy
- Close other browser tabs
- Reduce number of particle effects in code
- Use Chrome/Edge for best performance

## 📝 License

This is a personal project made with ❤️ for Shivangi.

## 💝 Made With Love

Created with passion, humor, and a lot of heart emojis.

**Made with ❤️ just for Shivangi**

---

*Happy Valentine's Day! 💖*
