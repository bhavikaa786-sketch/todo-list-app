import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Clock } from 'lucide-react';
import TodoItem from './TodoItem';
import ProgressTracker from './ProgressTracker';

export default function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [inputValue, setInputValue] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');
  const [popup, setPopup] = useState(null); // { type: 'party' | 'star' }
  const [completedCount, setCompletedCount] = useState(() => {
    const saved = localStorage.getItem('completedCount');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [totalCount, setTotalCount] = useState(() => {
    const saved = localStorage.getItem('totalCount');
    // If we have a saved totalCount, use it. Otherwise, fallback to the current active tasks.
    return saved !== null ? parseInt(saved, 10) : todos.length;
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('completedCount', completedCount.toString());
    localStorage.setItem('totalCount', totalCount.toString());
  }, [completedCount, totalCount]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      estimatedTime: estimatedTime ? parseInt(estimatedTime, 10) : null,
      startedAt: null,
    };
    setTodos([newTodo, ...todos]);
    setTotalCount(t => t + 1);
    setInputValue('');
    setEstimatedTime('');
  };

  const startTimer = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, startedAt: Date.now() } : todo
      )
    );
  };

  const toggleComplete = (id, finalElapsedSeconds) => {
    let shouldDelete = false;

    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          if (!todo.completed) {
            shouldDelete = true;
            // Determine popup type
            if (todo.estimatedTime && (finalElapsedSeconds / 60) <= todo.estimatedTime) {
              setPopup({ type: 'star' });
            } else {
              setPopup({ type: 'party' });
            }
            setTimeout(() => setPopup(null), 3000);
            setCompletedCount(c => c + 1);
          }
          return { ...todo, completed: true };
        }
        return todo;
      });
    });

    if (shouldDelete) {
      setTimeout(() => {
        setTodos(currentTodos => currentTodos.filter(t => t.id !== id));
      }, 1000); // Wait 1 second before visually removing it from the list
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    setTotalCount(t => Math.max(completedCount, t - 1));
  };

  return (
    <div className="w-full">
      <ProgressTracker 
        completedCount={completedCount} 
        totalCount={totalCount} 
        onReset={() => {
          setCompletedCount(0);
          setTotalCount(todos.length);
        }} 
      />
      <form onSubmit={addTodo} className="relative mb-8 flex flex-col gap-3">
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full pl-6 pr-14 py-4 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-white/50 dark:border-gray-800/50 focus:outline-none focus:ring-4 focus:ring-pink-500/30 shadow-lg text-gray-800 dark:text-gray-100 placeholder-gray-400 transition-all text-lg font-medium"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-orange-400 text-white hover:from-pink-400 hover:to-orange-300 disabled:opacity-50 disabled:hover:from-pink-500 disabled:hover:to-orange-400 transition-all shadow-md hover:scale-105 active:scale-95"
          >
            <Plus size={24} strokeWidth={3} />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative w-1/2 max-w-[200px]">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Clock size={16} />
            </div>
            <input
              type="number"
              min="1"
              value={estimatedTime}
              onChange={(e) => setEstimatedTime(e.target.value)}
              placeholder="Est. time (min)"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 focus:outline-none focus:ring-2 focus:ring-pink-500/30 shadow-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 transition-all text-sm"
            />
          </div>
        </div>
      </form>

      <div className="space-y-1">
        <AnimatePresence mode="popLayout">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleComplete={toggleComplete}
              deleteTodo={deleteTodo}
              startTimer={startTimer}
            />
          ))}
        </AnimatePresence>
        
        {todos.length === 0 && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center text-gray-500 dark:text-gray-400 mt-12 font-medium bg-white/30 dark:bg-black/20 backdrop-blur-sm py-4 rounded-2xl border border-white/20 dark:border-white/5"
          >
            You're all caught up! ✨
          </motion.p>
        )}
      </div>

      {/* Popups */}
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5, rotate: -5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20, transition: { duration: 0.2 } }}
            className={`fixed bottom-10 left-1/2 -translate-x-1/2 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-50 font-bold tracking-wide text-lg border border-white/20 backdrop-blur-md ${
              popup.type === 'star' 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                : 'bg-gradient-to-r from-pink-500 to-rose-500'
            }`}
          >
            <span className="text-3xl drop-shadow-md">
              {popup.type === 'star' ? '⭐' : '🎉'}
            </span>
            {popup.type === 'star' 
              ? 'Amazing! Beat the clock!' 
              : 'Good job! Task completed!'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
