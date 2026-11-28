import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  showBadge?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  showBadge = true,
  className = '',
  onClick,
}) => {
  // Size presets
  const sizeMap = {
    sm: {
      box: 'w-9 h-9',
      img: 'w-full h-full',
      title: 'text-sm',
      sub: 'text-[8px]',
      dot: 'w-2 h-2',
    },
    md: {
      box: 'w-12 h-12',
      img: 'w-full h-full',
      title: 'text-lg sm:text-xl',
      sub: 'text-[9px]',
      dot: 'w-2.5 h-2.5',
    },
    lg: {
      box: 'w-16 h-16',
      img: 'w-full h-full',
      title: 'text-xl sm:text-2xl',
      sub: 'text-xs',
      dot: 'w-3 h-3',
    },
    xl: {
      box: 'w-20 h-20 rounded-3xl',
      img: 'w-full h-full',
      title: 'text-2xl sm:text-3xl',
      sub: 'text-sm',
      dot: 'w-3.5 h-3.5',
    },
  };

  const currentSize = sizeMap[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center space-x-3 select-none group transition-all ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Insignia Icon Container */}
      <div className="relative shrink-0">
        <div
          className={`${currentSize.box} overflow-hidden flex items-center justify-center transition-all duration-300 group-hover:scale-105`}
        >
          <img
            src="/logo.png"
            alt=""
            className={`${currentSize.img} object-contain`}
            loading="eager"
          />
        </div>
      </div>

      {/* Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center space-x-1 font-extrabold tracking-tight leading-tight">
            <span className={`${currentSize.title} text-cyan-400`}>DEEP</span>
            <span
              className={`${currentSize.title} text-white`}
            >
              DETECT
            </span>
          </div>

          {showSubtitle && (
            <p
              className={`${currentSize.sub} text-slate-400 font-mono tracking-wider uppercase font-medium mt-0.5 flex items-center space-x-1`}
            >
              <span>DEEPFAKE DETECTION</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
