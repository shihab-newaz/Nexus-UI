# Nexus UI Co. - Cyberpunk Component Library

![Cyberpunk UI](https://img.shields.io/badge/Style-Cyberpunk%20%7C%20Glassmorphism-06b6d4)
![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

A high-fidelity, futuristic React component showcase featuring a commercial-grade 3D "Cyberpunk Button" and a glassmorphism dashboard environment. Designed to demonstrate advanced CSS architecture, compound component patterns, and immersive UI/UX.

## 🌟 Features

- **Cyberpunk Button**: A complex, multi-layered 3D button with:
  - **Holographic Shimmer**: Canvas-free CSS animations.
  - **Tactile Feedback**: 3D depth transitions on active states.
  - **Compound Architecture**: Uses `Button.Label`, `Button.Icon`, etc., for flexible composition.
  - **Themeable**: Built-in variants (Primary, Ghost) and color palettes (Cyan, Pink, Emerald).
  
- **Glassmorphism Showcase**:
  - **Frosted Glass Cards**: Backdrop-blur effects with dynamic borders.
  - **Neon Accents**: High-contrast, glowing visuals suitable for dark modes.
  - **Responsive Grid**: Adapts from mobile to ultra-wide displays.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: 
  - [Tailwind CSS](https://tailwindcss.com/) (Layouts & Utility)
  - [CSS Modules](https://github.com/css-modules/css-modules) (Complex Component Styling)
  - [Lucide React](https://lucide.dev/) (Icons)
- **Utilities**: `clsx`, `tailwind-merge`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cyberpunk-button.git
   cd cyberpunk-button
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   > **Note**: This project uses Tailwind CSS v3.4 explicitly to ensure compatibility with certain PostCSS plugins.

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```
src/
├── components/
│   └── Button/          # The flagship cyberpunk button
│       ├── components/  # Sub-components (Root, Label, Icon)
│       ├── css/         # Modular CSS for 3D effects
│       ├── hooks/       # Custom hooks (useDebounce, useThrottle)
│       └── index.ts     # Public API (Compound export)
├── layouts/             # Page layouts (Sidebar, etc.)
├── lib/                 # Utilities (cn, tailwind merge)
├── pages/
│   └── ButtonPage.tsx   # Main showcase gallery
├── App.tsx              # Main entry with Sidebar navigation
└── index.css            # Global styles & Glassmorphism variables
```

## 🧩 Usage

The `Button` component uses a compound component pattern for maximum flexibility:

```tsx
import { Button } from '@/components/Button';
import { Rocket } from 'lucide-react';

function LaunchControl() {
  return (
    <Button 
      variant="primary" 
      color="pink" 
      onClick={() => console.log("Launching...")}
    >
      <Button.Icon>
        <Rocket />
      </Button.Icon>
      <Button.Label>INITIATE LAUNCH</Button.Label>
    </Button>
  );
}
```

## 🎨 Design System

The project uses a custom Tailwind configuration extending the default theme:

- **Fonts**: `Chakra Petch` (Display), `Inter` (Body).
- **Colors**: Custom `background` (#0d1117) and `surface` (#161b22) tokens.
- **Effects**: Custom glass borders and glows defined in CSS variables.

## 📄 License

MIT License - feel free to use this in your own cyberpunk projects!
