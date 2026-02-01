interface SafeAreaProps {
  position: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export function SafeArea({ position, className = '' }: SafeAreaProps) {
  const style: React.CSSProperties = {
    ...(position === 'top' && { height: 'var(--safe-area-top)' }),
    ...(position === 'bottom' && { height: 'var(--safe-area-bottom)' }),
    ...(position === 'left' && { width: 'var(--safe-area-left)' }),
    ...(position === 'right' && { width: 'var(--safe-area-right)' }),
  };

  return <div className={`safe-area safe-area--${position} ${className}`} style={style} />;
}
