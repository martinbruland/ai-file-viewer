import React, { useState } from 'react';

interface TooltipInterface {
  label: string;
  position?: 'top' | 'right' | 'bottom' | 'left';
  children: React.ReactNode;
}

const Tooltip = ({ label, position = 'top', children }: TooltipInterface) => {

  const [isVisible, setIsVisible] = useState(false);

  const showTooltip = () => setIsVisible(true);
  const hideTooltip = () => setIsVisible(false);

  return (
    <div className="relative inline-block w-full h-full" onMouseEnter={showTooltip} onMouseLeave={hideTooltip}>
      {children}
      {isVisible && (
        <div
          className={`absolute whitespace-nowrap bg-black text-white text-xs py-1 px-2 rounded shadow-lg ${getTooltipPositionClass(
            position
          )}`}
          style={{ zIndex: 100 }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

const getTooltipPositionClass = (position: 'top' | 'right' | 'bottom' | 'left') => {
  switch (position) {
    case 'top':
      return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2';
    case 'right':
      return 'left-full top-1/2 transform -translate-y-1/2 ml-2';
    case 'bottom':
      return 'top-full left-1/2 transform -translate-x-1/2 mt-2';
    case 'left':
      return 'right-full top-1/2 transform -translate-y-1/2 mr-2';
    default:
      return '';
  }
};

export default Tooltip;