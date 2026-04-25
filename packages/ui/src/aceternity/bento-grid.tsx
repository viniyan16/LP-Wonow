import React from 'react';

import { cn } from '#lib/utils';

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[20rem] md:grid-cols-3',
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'group/bento bg-card ring-foreground/10 row-span-1 flex flex-col justify-between space-y-4 rounded-xl p-6 ring-1 transition duration-200 hover:shadow-xl',
        className,
      )}
    >
      {header}
      <div className="transition duration-200 group-hover/bento:translate-x-1">
        {icon}
        <div className="text-foreground mt-2 mb-2 font-sans text-lg font-medium">
          {title}
        </div>
        <div className="text-muted-foreground font-sans text-sm font-normal">
          {description}
        </div>
      </div>
    </div>
  );
};
