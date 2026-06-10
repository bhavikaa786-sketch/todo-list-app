import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function ProgressTracker({ completedCount, totalCount, onReset }) {
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center justify-between bg-white/40 dark:bg-gray-900/40 backdrop-blur-md p-4 rounded-3xl shadow-sm border border-white/50 dark:border-gray-800/50 mb-6 transition-all">
      <div className="flex items-center gap-4">
        <div className="relative flex items-center justify-center">
          {/* Background Circle */}
          <svg className="transform -rotate-90 w-20 h-20">
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-white dark:text-gray-800 opacity-50"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="40"
              cy="40"
              r={radius}
              stroke="url(#gradient)"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeInOut" }}
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-sm font-bold text-gray-800 dark:text-gray-100">{percentage}%</span>
          </div>
        </div>
        <div className="flex flex-col">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 tracking-tight">Daily Progress</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {completedCount} of {totalCount} tasks completed
          </p>
        </div>
      </div>

      <button
        onClick={onReset}
        className="p-3 mr-2 rounded-full bg-white/60 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-700 text-gray-500 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-all shadow-sm group"
        title="Reset Progress"
        aria-label="Reset Progress"
      >
        <RotateCcw size={18} className="group-hover:-rotate-180 transition-transform duration-500" />
      </button>
    </div>
  );
}
