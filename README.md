# AI Resume Studio

A modern, AI-powered resume builder that helps you create professional, ATS-friendly resumes with intelligent content enhancement and multiple template options.

## 🚀 Features

- **AI-Powered Content Generation**: Automatically generate professional summaries and enhance experience descriptions using advanced AI
- **Multiple Templates**: Choose from Classic, Modern, and Minimal resume templates
- **Real-time Preview**: See your resume changes instantly with live preview
- **PDF Export**: Download your resume as a high-quality PDF
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Form Validation**: Built-in validation with React Hook Form and Zod
- **Authentication**: Secure user authentication with Supabase
- **Skill Management**: Easy-to-use skill input with suggestions

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **ShadCN/UI** - Beautiful, accessible UI components
- **React Router** - Client-side routing
- **React Hook Form** - Performant forms with validation
- **Zod** - TypeScript-first schema validation

### Backend & Services
- **Supabase** - Backend-as-a-Service for authentication and edge functions
- **Edge Functions** - Serverless functions for AI processing
- **Google Gemini AI** - Advanced AI for content generation
- **html2pdf.js** - Client-side PDF generation

### Development Tools
- **ESLint** - Code linting
- **Vitest** - Unit testing
- **TypeScript** - Type checking
- **PostCSS** - CSS processing

## 📋 Prerequisites

- Node.js 18+
- npm or bun
- Supabase account (for backend services)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-resume-studio-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   ```

4. **Supabase Setup**
   - Create a new Supabase project
   - Deploy the edge functions from the `supabase/functions` directory
   - Set up authentication providers if needed
   - Configure the `LOVABLE_API_KEY` environment variable in Supabase

5. **Start development server**
   ```bash
   npm run dev
   # or
   bun run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📖 Usage

1. **Sign In/Sign Up** - Create an account or sign in
2. **Fill Resume Details** - Use the form to input your information
3. **Choose Template** - Select from Classic, Modern, or Minimal templates
4. **AI Enhancement** - Click "Generate Resume" or "Improve Resume" to use AI features
5. **Preview & Download** - Preview your resume and download as PDF

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/           # ShadCN UI components
│   ├── templates/    # Resume templates
│   ├── ResumeForm.tsx
│   ├── ResumePreview.tsx
│   └── ...
├── pages/
│   ├── Index.tsx
│   └── NotFound.tsx
├── hooks/
├── lib/
├── types/
├── integrations/
│   └── supabase/
└── ...
supabase/
└── functions/        # Edge functions for AI processing
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [ShadCN/UI](https://ui.shadcn.com/)
- AI powered by [Google Gemini](https://ai.google.dev/)
- Icons by [Lucide React](https://lucide.dev/)
