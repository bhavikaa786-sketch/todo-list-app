import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function StarsBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() > 0.8 ? 'big' : 'small', // 20% big stars, 80% small
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      rotation: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <motion.svg
          key={star.id}
          viewBox="0 0 24 24"
          className="absolute text-white dark:text-yellow-200"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size === 'big' ? '14px' : '8px',
            height: star.size === 'big' ? '14px' : '8px',
            filter: star.size === 'big' 
              ? 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.9))' 
              : 'drop-shadow(0 0 3px rgba(255, 255, 255, 0.5))',
            rotate: star.rotation,
          }}
          animate={{
            opacity: [0.2, 0.9, 0.2],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        >
          <path
            fill="currentColor"
            d="M12 2l2.351 6.84h7.45l-6.026 4.619 2.302 7.07L12 16.14l-6.077 4.389 2.302-7.07-6.026-4.62h7.45L12 2z"
          />
        </motion.svg>
      ))}
    </div>
  );
}
