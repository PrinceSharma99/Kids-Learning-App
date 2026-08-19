# LearnBuddy - Interactive Educational App for Kids 🎨🔤

**LearnBuddy** is a child-friendly educational React Native (Expo + TypeScript) mobile application designed for young children to learn basic concepts through colorful visuals, animations, voice/audio, and interactive quizzes.

---

## 🏗️ Architecture & Tech Stack

- **Frontend**: React Native, Expo SDK, TypeScript
- **Navigation**: React Navigation Native Stack (`@react-navigation/native-stack`) with strongly typed `RootStackParamList`
- **Design System**: Centralized design tokens (`colors`, `typography`, `spacing`, `borderRadius`, `shadows`)
- **Audio Architecture**: Decoupled `audioService` + `useAudio()` hook using `expo-av`
- **Components**: Reusable UI primitives (`CategoryCard`, `LearningCard`, `AudioButton`, `ProgressBar`, `StarRating`, `QuizOption`, `CustomButton`)

---

## 📁 Folder Structure

```text
learn-buddy/
├── assets/
│   ├── images/
│   └── audio/
├── src/
│   ├── theme/          # Design Tokens (colors, typography, spacing, shadows, borderRadius)
│   ├── types/          # Full TypeScript interfaces & RootStackParamList
│   ├── components/     # Reusable UI Primitives
│   ├── screens/        # Splash, Home, Categories, Learning, Quiz, Score
│   ├── navigation/     # AppNavigator stack configuration
│   ├── services/       # Audio & Data services
│   ├── data/           # Static datasets (alphabetData, quizData)
│   └── hooks/          # Custom hooks (useAudio)
├── App.tsx
├── app.json
├── package.json
└── tsconfig.json
```

---

## 🚀 How to Run the Application

1. **Install Dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Start the Expo Dev Server**:
   ```bash
   npm run start
   ```

3. **Launch on Emulator or Device**:
   - Press `a` for Android Emulator
   - Press `w` for Web Preview
   - Scan the QR code using the Expo Go app on your physical Android/iOS phone.

---

## 🧭 Navigation Flow (Phase 1 MVP Scaffold)

```text
               SplashScreen (2s Auto Transition)
                          │
                          ▼
                      HomeScreen
                       │     │
          ┌────────────┘     └────────────┐
          ▼                               ▼
    Quick Start Alphabet          CategoriesScreen
          │                               │
          └────────────┬──────────────────┘
                       ▼
                 LearningScreen (A to Z)
                       │
                       ▼
                  QuizScreen (5 Questions)
                       │
                       ▼
                 ScoreScreen (Stars & Rewards)
                       │
                       ▼
                   Home / Retry
```
