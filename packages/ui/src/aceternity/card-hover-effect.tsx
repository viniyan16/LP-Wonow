'use client';

import { useState } from 'react';

import { cn } from '#lib/utils';
import { AnimatePresence, motion } from 'motion/react';

interface HoverItem {
  title: React.ReactNode;
  description: React.ReactNode;
  eyebrow?: React.ReactNode;
}

export const HoverEffect = ({
  items,
  className,
}: {
  items: HoverItem[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        'grid grid-cols-1 py-6 md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          className="group relative block h-full w-full p-2"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="bg-brand-muted dark:bg-brand/15 absolute inset-0 block h-full w-full rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <div className="bg-card ring-foreground/10 group-hover:ring-brand/30 relative z-20 h-full overflow-hidden rounded-2xl p-6 ring-1 transition-colors">
            {item.eyebrow ? (
              <p className="text-brand text-xs font-semibold tracking-widest uppercase">
                {item.eyebrow}
              </p>
            ) : null}
            <h4 className="text-foreground mt-4 text-lg font-medium">
              {item.title}
            </h4>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
