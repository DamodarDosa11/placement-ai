# AI-Powered Interview Assistant

Complete React application for conducting AI-powered technical interviews.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment**
   ```bash
   cp .env.example .env
   # Add your OpenAI API key to .env file
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

## 📋 Features

✅ Resume upload (PDF/DOCX) with automatic parsing
✅ AI-generated interview questions  
✅ Timed progressive interviews (Easy→Medium→Hard)
✅ Real-time scoring and feedback
✅ Dual interface (Candidate/Interviewer tabs)
✅ Candidate dashboard with analytics
✅ Session persistence and resumption
✅ Responsive design

## 🛠️ Tech Stack

- React 18 + Vite
- Redux Toolkit + Redux Persist
- Ant Design UI components
- PDF.js + Mammoth.js for file parsing
- OpenAI/Gemini API integration

## 📁 Project Structure

```
src/
├── components/     # React components
├── store/         # Redux store & slices  
├── utils/         # Helper functions
├── App.jsx        # Main app component
└── main.jsx       # App entry point
```

## 🚀 Deployment

Ready to deploy to Vercel, Netlify, or any static hosting platform.

---
Built for Swipe Internship Assignment