📋 React Native To-Do List App

A clean and minimal to-do list app built with React Native & Expo. It demonstrates task management with features like adding, completing, and deleting tasks, while following modern React Native development practices.



✨ Features

➕ Add new tasks

✅ Mark tasks as complete or incomplete

❌ Delete tasks

📱 Cross-platform (Android & iOS)

🎨 Clean, reusable UI components

🎨 Dark mode suppor

🛠️ Tech Stack

React Native
 – mobile framework

Expo
 – development & build platform

React Hooks
 – state management

AsyncStorage
 – local storage for tasks



🚀 Getting Started
# Clone repository
git clone https://github.com/Oloyejr17/React-Native-To-Do-List-App.git
cd todo-app

# Install dependencies
npm install

# Start Expo development server
npx expo start


Then:

Press i → iOS simulator (Mac only)

Press a → Android emulator

Or scan QR code with Expo Go app on your phone



📂 Project Structure
todo-list/
├── assets/                     # Static assets (images, icons, etc.)
├── src/
│   └── components/
│       ├── screens/            # App screens (UI + logic)
│       │   ├── AddTaskScreen.tsx
│       │   ├── EditTaskScreen.tsx
│       │   └── TaskListScreen.tsx
│       ├── state/              # React context for app-wide state
│       │   ├── TaskContext.tsx
│       │   └── ThemeContext.tsx
│       ├── storage/            # Local storage utilities
│       │   └── tasksStorage.ts
│       ├── theme/              # Theming and design tokens
│       │   └── colors.ts
│       ├── types/              # TypeScript type definitions
│       │   └── Task.ts
│       └── TaskItem.tsx        # Component to render individual tasks
├── .gitignore                  # Git ignored files and folders
├── App.tsx                     # Root component of the application
├── app.json                    # Expo or app configuration
├── index.ts                    # Entry point of the app
├── package.json                # Project metadata and dependencies
├── package-lock.json           # Dependency lockfile
└── tsconfig.json               # TypeScript configuration




🔮 Future Improvements

🔔 Push notifications for reminders

📅 Task scheduling & deadlines

☁️ Cloud sync (Firebase/SQLite)
