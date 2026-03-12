import React from 'react';

interface SvgTextLogoProps {
  text: string;
  fontSize?: number;
  fontWeight?: string | number;
  fontFamily?: string;
  fill?: string;
  className?: string;
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  fontSize = 48,
  fontWeight = 700,
  fontFamily = 'Arial, sans-serif',
  fill = 'currentColor',
  className = '',
}) => {
  const charWidth = fontSize * 0.6;
  const totalWidth = text.length * charWidth + 40;
  const viewBoxWidth = totalWidth;
  const viewBoxHeight = fontSize + 20;

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      width={viewBoxWidth}
      height={viewBoxHeight}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={text}
    >
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontSize}
        fontWeight={fontWeight}
        fontFamily={fontFamily}
        fill={fill}
      >
        {text}
      </text>
    </svg>
  );
};

export default SvgTextLogo;
