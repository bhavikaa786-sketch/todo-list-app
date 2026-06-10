import { Check, Trash2, Play, Square, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function TodoItem({ todo, toggleComplete, deleteTodo, startTimer }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const isRunning = !!todo.startedAt && !todo.completed;

  // Initialize elapsed time on mount if already running
  useEffect(() => {
    if (todo.startedAt && !todo.completed) {
      setElapsedSeconds(Math.floor((Date.now() - todo.startedAt) / 1000));
    }
  }, [todo.startedAt, todo.completed]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        const diff = Math.floor((Date.now() - todo.startedAt) / 1000);
        // Auto-stop after 24 hours
        if (diff >= 24 * 3600) {
          toggleComplete(todo.id, diff);
        } else {
          setElapsedSeconds(diff);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, todo.startedAt, todo.id, toggleComplete]);

  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    const finalElapsed = todo.startedAt 
      ? Math.floor((Date.now() - todo.startedAt) / 1000) 
      : 0;
    toggleComplete(todo.id, finalElapsed);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: -50 }}
      transition={{ duration: 0.2 }}
      className={`group flex flex-col p-4 mb-3 rounded-2xl border transition-all ${
        todo.completed
          ? 'bg-white/50 dark:bg-gray-800/30 border-transparent opacity-60'
          : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-white/50 dark:border-gray-700/50 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <button
            onClick={handleComplete}
            className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
              todo.completed
                ? 'bg-pink-500 border-pink-500'
                : 'border-pink-300 dark:border-pink-700 hover:border-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/30'
            }`}
          >
            {todo.completed && <Check size={16} className="text-white" />}
          </button>
          
          <div className="flex flex-col truncate">
            <span
              className={`truncate font-medium transition-all duration-300 ${
                todo.completed
                  ? 'line-through text-gray-400 dark:text-gray-500'
                  : 'text-gray-800 dark:text-gray-100'
              }`}
            >
              {todo.text}
            </span>
            {todo.estimatedTime && (
              <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                <Clock size={12} />
                Est: {todo.estimatedTime} min
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!todo.completed && (
            <div className="flex items-center gap-2 mr-2 bg-pink-50 dark:bg-pink-950/30 px-3 py-1.5 rounded-full border border-pink-100 dark:border-pink-900/50">
              <span className="font-mono text-sm font-semibold text-pink-600 dark:text-pink-400 min-w-[3rem] text-center">
                {formatTime(elapsedSeconds)}
              </span>
              {!isRunning ? (
                <button
                  onClick={() => startTimer(todo.id)}
                  className="text-pink-500 hover:text-pink-600 hover:scale-110 transition-transform focus:outline-none"
                  aria-label="Start Task"
                >
                  <Play size={16} fill="currentColor" />
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="text-orange-500 hover:text-orange-600 hover:scale-110 transition-transform focus:outline-none"
                  aria-label="Stop Task"
                >
                  <Square size={16} fill="currentColor" />
                </button>
              )}
            </div>
          )}

          <button
            onClick={() => deleteTodo(todo.id)}
            className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all focus:opacity-100"
            aria-label="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
