# Elite Scales Landing Page Clone

A pixel-perfect 1:1 clone of the Elite Scales AI-powered growth agency landing page. This project showcases modern web development practices using Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Live Demo

[View Live Demo](https://elite-scales-landing-clone.netlify.app) (if deployed)

## 📸 Screenshots

The landing page features a modern, responsive design with:
- Hero section with compelling messaging
- Services showcase
- Client testimonials
- Responsive design for all devices
- Smooth animations and interactions

## 🛠️ Technologies Used

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Package Manager**: [Bun](https://bun.sh/)
- **Linting**: [Biome](https://biomejs.dev/)

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/)
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/conain-hue/elite-scales-landing-clone.git
cd elite-scales-landing-clone
```

2. Install dependencies:
```bash
bun install
```

3. Start the development server:
```bash
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📦 Available Scripts

- `bun dev` - Start the development server with Turbopack
- `bun build` - Build the application for production and export static files
- `bun start` - Start the production server
- `bun lint` - Run TypeScript type checking and ESLint
- `bun format` - Format code using Biome

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI Components**: Built with shadcn/ui for consistent, accessible components
- **TypeScript**: Full type safety throughout the application
- **Performance Optimized**: Built with Next.js 15 for optimal performance
- **Clean Code**: Consistent formatting with Biome and ESLint
- **Static Export**: Configured for static export deployment

## 📁 Project Structure

```
elite-scales-clone/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── ClientBody.tsx
│   └── lib/
│       └── utils.ts
├── public/
├── components.json
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

## 🚀 Deployment

### Netlify

The project includes a `netlify.toml` configuration file for easy deployment to Netlify:

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Deploy automatically with the included configuration

### Vercel

Deploy easily to Vercel (recommended for Next.js):

1. Push your code to GitHub
2. Import your repository to Vercel
3. Deploy with zero configuration

### Static Export

The project is configured to generate static files:

```bash
bun build
```

This creates a static export in the `out/` directory that can be deployed to any static hosting service.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Original design inspiration from Elite Scales
- [Next.js](https://nextjs.org/) for the amazing React framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

Built with ❤️ using modern web technologies
