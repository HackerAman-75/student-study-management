# AcademiaFlow - Premium Student Study Management System

AcademiaFlow is a modern, responsive study management web application designed for students who want to optimize their productivity. It features a clean, professional dashboard with glassmorphism UI elements, smooth animations, and AI-powered study insights.

## 🚀 Key Features

### 1. Unified Dashboard
- **Welcome Section**: Personalized greeting and daily summary.
- **Study Summary**: Real-time tracking of focus hours and task completion.
- **Motivational Quotes**: Daily inspiration to keep you focused.
- **Smart Streak System**: Tracks continuous study days with fire animations.

### 2. Task Management
- **Today’s Tasks**: Add, edit, and delete daily tasks with categorical tagging.
- **Priority Sorting**: Tasks are automatically sorted by priority (High, Medium, Low).
- **Persistence**: Powered by LocalStorage to keep your data safe.

### 3. Pomodoro Study Timer
- **Multi-mode Timer**: Focus (25m), Short Break (5m), and Long Break (15m).
- **Session Logging**: Automatically records focused study time to your analytics.
- **Sound Notifications**: Built-in alerts for session completions.

### 4. Smart Study AI (Powered by Gemini)
- **Actionable Tips**: Generates productivity suggestions based on your workload.
- **Subject Analysis**: Recommends which subjects to focus on based on your goals.

### 5. Advanced Analytics
- **Visual Charts**: Powered by Recharts for weekly focus intensity and subject distribution.
- **Milestone Tracker**: Goal tracking for individual subjects.
- **Achievement System**: Unlock badges as you hit focus milestones.

### 6. Academic Calendar & Deadlines
- **Interactive Calendar**: View upcoming deadlines on a clean calendar view.
- **Priority Labels**: High-priority exams and assignments are highlighted.

## 🛠️ Tech Stack
- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 4.0
- **Animations**: Motion (Framer Motion)
- **Charts**: Recharts
- **Icons**: Lucide React
- **AI Integration**: Google Gemini (@google/genai)
- **State Management**: React Context + Hooks

## 📂 Project Structure
```text
/src
  /components     # UI Components (Sidebar, Dashboard, Timer, etc.)
    /ui           # shadcn reusable components
  /hooks          # Custom hooks (useLocalStorage)
  /context        # DataContext for global state
  /services       # Gemini AI service integration
  /types.ts       # TypeScript interfaces
  /App.tsx        # Main application layout
```

## 📈 Presentation Points (PPT)
- **UX/UI Design**: Discuss the use of "Glassmorphism" for a modern, non-distracting study environment.
- **Data Persistence**: Explain how LocalStorage ensures the app works offline without a backend.
- **AI Integration**: Show how the Gemini API creates an "AI Study Coach" experience.
- **Gamification**: Highlight the streak system and achievements as psychological boosters for student consistency.
- **Responsive Architecture**: Demo how the system scales from desktop to tablet devices seamlessly.

## 📝 How to Use
1. **Set Goals**: Navigation to Analytics to see your subject goals.
2. **Start a Timer**: Choose a subject in the Study Timer and start a focus session.
3. **Manage Tasks**: Add your daily goals in the Tasks section.
4. **View Progress**: Check the Dashboard for your overall productivity score and AI tips.
