import { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import ThemeToggle from './components/ThemeToggle';
import StarsBackground from './components/StarsBackground';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen transition-colors duration-500 relative overflow-hidden flex flex-col items-center py-16 px-4 font-sans">
      {/* Youthful Mesh Gradient Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-pink-50 dark:bg-gray-950 transition-colors duration-500">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-pink-300/50 dark:bg-pink-600/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-300/50 dark:bg-orange-600/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute top-[30%] left-[50%] w-[40%] h-[40%] rounded-full bg-yellow-200/50 dark:bg-yellow-600/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
      </div>

      <StarsBackground />
      
      <div className="w-full max-w-lg flex justify-between items-center mb-8 relative z-10 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-white/50 dark:border-gray-800/50">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent drop-shadow-sm">
          OnTrack
        </h1>
        <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      </div>

      <div className="w-full max-w-lg relative z-10">
        <TodoList />
      </div>
    </div>
  );
}

export default App;
