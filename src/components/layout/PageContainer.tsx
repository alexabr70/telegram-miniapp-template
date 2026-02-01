import type { ReactNode } from 'react';
import clsx from 'clsx';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
  centered?: boolean;
}

export function PageContainer({
  children,
  className,
  padding = true,
  centered = false,
}: PageContainerProps) {
  return (
    <div
      className={clsx(
        'page-container',
        padding && 'page-container--padded',
        centered && 'page-container--centered',
        className
      )}
    >
      {children}

      <style>{`
        .page-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .page-container--padded {
          padding: var(--spacing-md);
        }

        .page-container--centered {
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}
