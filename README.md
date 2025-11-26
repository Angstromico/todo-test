# 📝 Modern Todo App

A beautiful, modern To-Do application built with **React 19**, **TypeScript**, and **Tailwind CSS 4**. This app features a sleek glassmorphism design, smooth animations, and persistent storage to keep your tasks organized.

## ✨ Features

- **🎨 Modern Glassmorphism UI**: A visually stunning interface with blur effects and gradients.
- **⚡ Fast & Responsive**: Built with Vite for lightning-fast performance.
- **💾 Local Storage Persistence**: Your tasks are automatically saved and restored.
- **🎬 Smooth Animations**: Tasks animate in and out seamlessly using `react-flip-move`.
- **💡 Daily Inspiration**: Fetches inspirational quotes to keep you motivated.
- **✅ Task Management**:
  - Add, Edit, and Delete tasks.
  - Mark tasks as completed.
  - Filter active and completed tasks count.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [react-flip-move](https://github.com/joshwcomeau/react-flip-move)
- **Linting**: ESLint + Prettier

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies**:

    ```bash
    npm install
    # or
    pnpm install
    # or
    yarn install
    ```

### Running the App

Start the development server:

```bash
npm run dev
# or
pnpm dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL shown in your terminal).

### Building for Production

To create a production build:

```bash
npm run build
# or
pnpm build
```

## 📂 Project Structure

```
src/
├── components/
│   └── ToDo/
│       ├── index.tsx           # Main entry point for the Todo feature
│       └── components/
│           ├── TodoApp.tsx     # Core application logic
│           ├── TodoItem.tsx    # Individual task component
│           └── QuoteDisplay.tsx # Inspirational quote component
├── App.tsx                     # Root component
└── main.tsx                    # Application entry point
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests. Any contributions are welcome!

---

*Built with ❤️ using React & Vite*