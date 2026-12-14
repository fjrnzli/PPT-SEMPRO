export function Panel({
  children,
  variant = 'white',
  className = '',
}) {
  const variantStyles =
    variant === 'slate'
      ? {
          backgroundColor: 'rgba(241, 245, 249, 0.78)',
          borderColor: 'rgba(255, 255, 255, 0.52)',
          backdropFilter: 'blur(16px) saturate(150%)',
          WebkitBackdropFilter: 'blur(16px) saturate(150%)',
          boxShadow:
            '0 10px 30px -6px rgba(6, 26, 70, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
        }
      : variant === 'dark'
        ? {
            backgroundColor: 'rgba(6, 26, 70, 0.68)',
            borderColor: 'rgba(130, 183, 234, 0.28)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }
        : {
            backgroundColor: 'rgba(255, 255, 255, 0.86)',
            borderColor: 'rgba(255, 255, 255, 0.62)',
            backdropFilter: 'blur(18px) saturate(160%)',
            WebkitBackdropFilter: 'blur(18px) saturate(160%)',
            boxShadow:
              '0 10px 32px -6px rgba(6, 26, 70, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.78)',
          };

  const textClass =
    variant === 'dark' ? 'text-text-primary' : 'text-navy-950';

  return (
    <div
      style={variantStyles}
      className={`rounded-[14px] border transition-all duration-200 ${textClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
